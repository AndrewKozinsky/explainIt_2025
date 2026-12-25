import { applyDecorators } from '@nestjs/common'
import { ApiCookieAuth, ApiOperation, ApiResponse } from '@nestjs/swagger'
import { ExerciseStats, ReviewSentence } from 'models/lessons/exercise.out.model'
import { LessonTranslation } from 'models/lessons/lesson.out.model'

export function ApiReview() {
	return applyDecorators(
		ApiCookieAuth(),
		ApiOperation({ summary: 'Получить до 50 предложений для повторения' }),
		ApiResponse({ status: 200, type: [ReviewSentence] }),
	)
}

export function ApiExerciseStats() {
	return applyDecorators(
		ApiCookieAuth(),
		ApiOperation({ summary: 'Статистика упражнений по языкам' }),
		ApiResponse({ status: 200, type: [ExerciseStats] }),
	)
}

export function ApiCheckTranslation() {
	return applyDecorators(
		ApiCookieAuth(),
		ApiOperation({ summary: 'Проверить перевод предложения' }),
		ApiResponse({ status: 200, type: LessonTranslation }),
		ApiResponse({ status: 402, description: 'Баланс исчерпан' }),
	)
}

export function ApiReveal() {
	return applyDecorators(
		ApiCookieAuth(),
		ApiOperation({ summary: 'Учесть раскрытие ответа до первой попытки' }),
		ApiResponse({ status: 204 }),
	)
}
