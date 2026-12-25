import { Injectable } from '@nestjs/common'
import { Language } from 'utils/languages'
import { PrismaService } from 'db/prisma.service'
import type { GeneratedLesson } from 'features/lessons/lessonContent'

export type LessonRequest = { prompt: string; nativeLanguageCode: Language; learningLanguageCode: Language }

@Injectable()
export class LessonRepository {
	constructor(private readonly prisma: PrismaService) {}

	create(userId: number, input: LessonRequest) {
		return this.prisma.lesson.create({
			data: {
				author_id: userId,
				prompt: input.prompt,
				native_language_code: input.nativeLanguageCode,
				learning_language_code: input.learningLanguageCode,
				UserLesson: { create: { user_id: userId } },
			},
			select: { id: true, status: true },
		})
	}

	async claim(id: number) {
		const [lesson] = await this.prisma.lesson.updateManyAndReturn({
			where: { id, status: 'pending' },
			data: { status: 'generating', updated_at: new Date() },
			select: { author_id: true, prompt: true, native_language_code: true, learning_language_code: true },
		})
		return lesson
	}

	async fail(id: number, status: 'pending' | 'generating') {
		const result = await this.prisma.lesson.updateMany({
			where: { id, status },
			data: { status: 'failed', updated_at: new Date() },
		})
		return result.count > 0
	}

	// Вложенная запись Prisma публикует весь урок одной транзакцией.
	async publish(id: number, lesson: GeneratedLesson) {
		await this.prisma.lesson.update({
			where: { id, status: 'generating' },
			data: {
				title: lesson.title,
				content: lesson.blocks,
				status: 'ready',
				updated_at: new Date(),
				LessonExercise: {
					create: lesson.exercises.map(({ key, sentences }, order_index) => ({
						key,
						order_index,
						ExerciseSentence: {
							create: sentences.map(({ text, guidance, translations }, order_index) => ({
								text,
								guidance,
								order_index,
								ExerciseSentenceTranslation: {
									create: translations.map((text) => ({ text, verdict: 'correct' as const })),
								},
							})),
						},
					})),
				},
			},
			select: { id: true },
		})
	}
}
