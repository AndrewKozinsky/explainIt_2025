import { Injectable } from '@nestjs/common'
import { PrismaService } from 'db/prisma.service'
import type { LessonListItem } from 'models/lessons/lesson.out.model'

const masteryThreshold = 6

@Injectable()
export class LessonLibraryRepository {
	constructor(private readonly prisma: PrismaService) {}

	list(userId: number) {
		// Считаем предложения без загрузки статьи, переводов или чужого прогресса.
		return this.prisma.$queryRaw<LessonListItem[]>`
			SELECT l.id, COALESCE(l.title, l.prompt) AS title,
			       l.learning_language_code AS "learningLanguageCode", l.status, ul.added_at AS "addedAt",
			       COUNT(s.id)::int AS "sentenceCount", COUNT(p.sentence_id)::int AS "masteredCount"
			FROM "UserLesson" ul
			JOIN "Lesson" l ON l.id = ul.lesson_id AND l.author_id = ul.user_id
			LEFT JOIN "LessonExercise" e ON e.lesson_id = l.id
			LEFT JOIN "ExerciseSentence" s ON s.exercise_id = e.id
			LEFT JOIN "ExerciseSentenceProgress" p ON p.sentence_id = s.id
				AND p.user_id = ul.user_id AND p.correct_streak >= ${masteryThreshold}
			WHERE ul.user_id = ${userId} AND l.visibility = 'private'
			GROUP BY l.id, ul.added_at
			ORDER BY (COUNT(s.id) > 0 AND COUNT(s.id) = COUNT(p.sentence_id)), ul.added_at DESC, l.id DESC
		`
	}

	async remove(userId: number, id: number) {
		const result = await this.prisma.lesson.deleteMany({
			where: { id, author_id: userId, visibility: 'private', UserLesson: { some: { user_id: userId } } },
		})
		return result.count === 1
	}
}
