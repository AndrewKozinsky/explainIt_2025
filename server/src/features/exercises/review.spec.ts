import { nextReview } from './review'
import { assessment } from './translation'

const now = new Date('2026-01-01T10:00:00Z')

describe('Расписание упражнений', () => {
	it.each([1, 3, 7, 14, 30].map((days, streak) => ({ days, streak })))(
		'серия $streak → повтор через $days дн.',
		({ days, streak }) => {
			expect(nextReview(streak, 'correct', now)).toEqual({
				correct_streak: streak + 1,
				next_review_at: new Date(Date.UTC(2026, 0, 1 + days, 10)),
			})
		},
	)
	it('после шестого ответа предложение освоено', () => {
		expect(nextReview(5, 'correct', now)).toEqual({ correct_streak: 6, next_review_at: null })
	})
	it('ошибка сбрасывает серию, ответ без конструкции сохраняет её. Срок не меняется', () => {
		expect(nextReview(3, 'incorrect', now)).toEqual({ correct_streak: 0 })
		expect(nextReview(3, 'off_target', now)).toEqual({ correct_streak: 3 })
	})
})

describe('Разбор перевода', () => {
	it.each(['incorrect', 'off_target'])('принимает короткий Markdown для %s', (verdict) => {
		const explanation = 'Проверьте **время** глагола.'
		expect(assessment.parse({ verdict, explanation })).toEqual({ verdict, explanation })
		for (const invalid of [null, '   ', 'x'.repeat(601), [{ type: 'text', config: { children: explanation } }]]) {
			expect(assessment.safeParse({ verdict, explanation: invalid }).success).toBe(false)
		}
	})

	it('для верного ответа разбор отсутствует', () => {
		expect(assessment.safeParse({ verdict: 'correct', explanation: null }).success).toBe(true)
		expect(assessment.safeParse({ verdict: 'correct', explanation: 'OK' }).success).toBe(false)
	})
})
