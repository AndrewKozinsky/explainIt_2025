import { Injectable } from '@nestjs/common'
import { PrismaService } from 'db/prisma.service'
import { masteryThreshold, nextReview } from 'features/exercises/review'
import type { ExerciseStats, ReviewSentence } from 'models/lessons/exercise.out.model'
import type { LessonTranslation } from 'models/lessons/lesson.out.model'
import { Prisma } from 'prisma/generated/client'
import type { LanguageCode, TranslationVerdict } from 'prisma/generated/enums'
import { translationSelect } from './lessonSelect'

function library(userId: number) {
	return Prisma.sql`FROM "UserLesson" ul
		JOIN "Lesson" l ON l.id=ul.lesson_id AND l.author_id=ul.user_id
		JOIN "LessonExercise" e ON e.lesson_id=l.id
		JOIN "ExerciseSentence" s ON s.exercise_id=e.id
		LEFT JOIN "ExerciseSentenceProgress" p ON p.sentence_id=s.id AND p.user_id=ul.user_id
		WHERE ul.user_id=${userId} AND l.visibility='private' AND l.status='ready'`
}

const due = Prisma.sql`(p.sentence_id IS NULL OR (p.correct_streak < ${masteryThreshold} AND p.next_review_at <= CURRENT_TIMESTAMP AT TIME ZONE 'UTC'))`

@Injectable()
export class ExerciseRepository {
	constructor(private readonly prisma: PrismaService) {}

	stats(userId: number) {
		return this.prisma.$queryRaw<ExerciseStats[]>`
			SELECT l.learning_language_code AS language, COUNT(*)::int AS total,
				COUNT(*) FILTER (WHERE ${due})::int AS due,
				COUNT(*) FILTER (WHERE p.correct_streak >= ${masteryThreshold})::int AS mastered,
				COUNT(*) FILTER (WHERE p.correct_streak < ${masteryThreshold})::int AS "inProgress",
				MIN(p.next_review_at) FILTER (WHERE NOT ${due} AND p.correct_streak < ${masteryThreshold}) AS "nextReviewAt"
			${library(userId)}
			GROUP BY l.learning_language_code ORDER BY l.learning_language_code`
	}

	async review(userId: number, language: LanguageCode): Promise<ReviewSentence[]> {
		const rows = await this.prisma.$queryRaw<Omit<ReviewSentence, 'translations'>[]>`
			SELECT s.id,s.text,s.guidance,l.id AS "lessonId",l.title AS "lessonTitle", COALESCE(p.revision,0) AS revision
			${library(userId)}
			AND l.learning_language_code=${language}::"LanguageCode" AND ${due}
			ORDER BY CASE WHEN p.correct_streak=0 THEN 0 WHEN p.sentence_id IS NULL THEN 2 ELSE 1 END,
				p.next_review_at,ul.added_at,l.id,e.order_index,s.order_index,s.id
			LIMIT 50`
		if (!rows.length) return []

		const translations = await this.prisma.exerciseSentenceTranslation.findMany({
			where: { sentence_id: { in: rows.map((row) => row.id) } },
			orderBy: { id: 'asc' },
			select: { sentence_id: true, ...translationSelect },
		})
		const bySentence = new Map<number, LessonTranslation[]>()
		for (const { sentence_id, ...translation } of translations) {
			const variants = bySentence.get(sentence_id) ?? []
			variants.push(translation)
			bySentence.set(sentence_id, variants)
		}
		return rows.map((row) => ({ ...row, translations: bySentence.get(row.id) ?? [] }))
	}

	async sentence(userId: number, id: number) {
		if (id < 1 || id > 2147483647) return null
		const sentence = await this.prisma.exerciseSentence.findFirst({
			where: {
				id,
				exercise: {
					lesson: {
						author_id: userId,
						status: 'ready',
						visibility: 'private',
						UserLesson: { some: { user_id: userId } },
					},
				},
			},
			select: {
				text: true,
				guidance: true,
				exercise: {
					select: {
						lesson: { select: { title: true, native_language_code: true, learning_language_code: true } },
					},
				},
			},
		})
		if (!sentence) return null

		const { lesson } = sentence.exercise
		return {
			text: sentence.text,
			guidance: sentence.guidance,
			lessonTitle: lesson.title,
			nativeLanguageCode: lesson.native_language_code,
			learningLanguageCode: lesson.learning_language_code,
		}
	}

	translation(id: number, text: string) {
		return this.prisma.exerciseSentenceTranslation.findUnique({
			where: { sentence_id_text: { sentence_id: id, text } },
			select: translationSelect,
		})
	}

	async references(id: number) {
		const rows = await this.prisma.exerciseSentenceTranslation.findMany({
			where: { sentence_id: id, verdict: 'correct' },
			select: { text: true },
			orderBy: { id: 'asc' },
			take: 4,
		})
		return rows.map((row) => row.text)
	}

	save(id: number, translation: LessonTranslation) {
		const { text, verdict, explanation } = translation
		return this.prisma.exerciseSentenceTranslation.upsert({
			where: { sentence_id_text: { sentence_id: id, text } },
			create: { sentence_id: id, text, verdict, explanation },
			update: {},
			select: translationSelect,
		})
	}

	async record(userId: number, id: number, revision: number, verdict: TranslationVerdict) {
		const key = { user_id: userId, sentence_id: id }
		const previous = await this.prisma.exerciseSentenceProgress.findUnique({ where: { user_id_sentence_id: key } })
		const now = new Date()
		if (!previous) {
			if (revision !== 0) return
			await this.prisma.exerciseSentenceProgress.createMany({
				data: [{ ...key, revision: 1, next_review_at: now, ...nextReview(0, verdict, now) }],
				skipDuplicates: true,
			})
			return
		}
		if (previous.revision !== revision || previous.correct_streak >= masteryThreshold) return
		// После ошибки дата остаётся в прошлом. Только одна вкладка может изменить текущую версию.
		await this.prisma.exerciseSentenceProgress.updateMany({
			where: { ...key, revision, correct_streak: { lt: masteryThreshold }, next_review_at: { lte: now } },
			data: { revision: { increment: 1 }, ...nextReview(previous.correct_streak, verdict, now) },
		})
	}
}
