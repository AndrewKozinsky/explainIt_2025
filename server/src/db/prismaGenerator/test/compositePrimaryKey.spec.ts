import { bdConfig } from '../../dbConfig/dbConfig'
import { createTable } from '../createTable'

describe('composite primary keys', () => {
	it('identifies a library entry by user and lesson', () => {
		const table = createTable('UserLesson', bdConfig.UserLesson)
		expect(table).toContain('@@id([user_id, lesson_id])')
	})

	it('keeps the review index alongside the user and sentence primary key', () => {
		const table = createTable('ExerciseSentenceProgress', bdConfig.ExerciseSentenceProgress)
		expect(table).toContain('@@id([user_id, sentence_id])')
		expect(table).toContain('@@index([user_id, next_review_at])')
	})
})
