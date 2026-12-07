/** Сценарий внутри диалога: не зависит от каталога групп и сгенерированных DTO. */
export type AiDialogueScenarioModel = {
	id: number
	slug: null | string
	title: string
	description: string
	conversationGoals: string[]
}

export type AiDialogueScenarioArticleModel = {
	scenarioName: string
	articleData: string
}
