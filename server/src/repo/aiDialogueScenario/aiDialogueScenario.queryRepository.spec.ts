jest.mock('@nestjs/common', () => ({ Injectable: () => (target: unknown) => target }))

import { AiDialogueScenarioQueryRepository } from './aiDialogueScenario.queryRepository'

describe('Scenario information inside a dialogue', () => {
	const repository = new AiDialogueScenarioQueryRepository()

	function scenario(conversationGoals: string | null) {
		return {
			id: 12,
			slug: 'hotel-check-in',
			title: '{"ru":"Заселение в отель","en":"Hotel check-in"}',
			description: '{"ru":"Описание","en":"Description"}',
			conversation_goals: conversationGoals,
		} as Parameters<typeof repository.mapDbToOutModel>[0]
	}

	it('returns the scenario title and conversation goals in the interface language', () => {
		const result = repository.mapDbToOutModel(
			scenario('{"ru":["Спросите про завтрак","Попросите номер с видом"],"en":["Ask about breakfast"]}'),
			'ru',
		)

		expect(result.title).toBe('Заселение в отель')
		expect(result.conversationGoals).toEqual(['Спросите про завтрак', 'Попросите номер с видом'])
	})

	it('falls back to English goals when the requested translation is missing', () => {
		expect(repository.mapDbToOutModel(scenario('{"en":["Ask about breakfast"]}'), 'ru').conversationGoals).toEqual([
			'Ask about breakfast',
		])
	})

	it('returns an empty list for scenarios without conversation goals', () => {
		expect(repository.mapDbToOutModel(scenario(null), 'ru').conversationGoals).toEqual([])
	})
})
