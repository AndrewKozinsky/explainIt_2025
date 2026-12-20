import type { Prisma } from 'prisma/generated/client'

export const translationSelect = {
	text: true,
	verdict: true,
	explanation: true,
} satisfies Prisma.ExerciseSentenceTranslationSelect

export const lessonSelect = {
	id: true,
	title: true,
	content: true,
	native_language_code: true,
	learning_language_code: true,
	LessonExercise: {
		orderBy: { order_index: 'asc' },
		select: {
			id: true,
			key: true,
			ExerciseSentence: {
				orderBy: { order_index: 'asc' },
				select: {
					id: true,
					text: true,
					guidance: true,
					ExerciseSentenceTranslation: {
						orderBy: { id: 'asc' },
						select: translationSelect,
					},
				},
			},
		},
	},
} satisfies Prisma.LessonSelect

export type DbLesson = Prisma.LessonGetPayload<{ select: typeof lessonSelect }>
