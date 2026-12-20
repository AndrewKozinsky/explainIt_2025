import { applyDecorators } from '@nestjs/common'
import { ApiCookieAuth, ApiOperation, ApiResponse } from '@nestjs/swagger'
import { CreatedLesson } from 'routes/lessons/input/createLesson.input'
import { LessonListItem, LessonOutModel } from 'models/lessons/lesson.out.model'

export function ApiGetLessons() {
	return applyDecorators(
		ApiOperation({ summary: 'Получить уроки пользователя' }),
		ApiCookieAuth(),
		ApiResponse({ status: 200, type: [LessonListItem] }),
	)
}

export function ApiGetLesson() {
	return applyDecorators(
		ApiOperation({ summary: 'Получить урок с упражнениями' }),
		ApiCookieAuth(),
		ApiResponse({ status: 200, type: LessonOutModel }),
		ApiResponse({ status: 404, description: 'Урок не найден' }),
	)
}

export function ApiDeleteLesson() {
	return applyDecorators(
		ApiOperation({ summary: 'Удалить урок и его упражнения' }),
		ApiCookieAuth(),
		ApiResponse({ status: 204, description: 'Урок удалён' }),
		ApiResponse({ status: 404, description: 'Урок не найден' }),
	)
}

export function ApiCreateLesson() {
	return applyDecorators(
		ApiOperation({ summary: 'Запустить фоновую генерацию урока и упражнений' }),
		ApiCookieAuth(),
		ApiResponse({ status: 202, type: CreatedLesson }),
		ApiResponse({ status: 402, description: 'Баланс исчерпан' }),
	)
}
