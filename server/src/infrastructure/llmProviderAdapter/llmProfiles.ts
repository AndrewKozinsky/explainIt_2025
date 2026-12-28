import { AiModel, DeepSeekModels, OpenAIModels } from 'types/AIModels'
import { Region } from 'types/region'
import type { LlmGenerateInput } from './LlmProvider.interface'

type LlmProfile = {
	model: AiModel
	reasoningEffort?: LlmGenerateInput['reasoningEffort']
	allowModelOverride?: boolean
}

/** Выбор моделей при запуске API и воркера. Формат ответа и сроки ожидания задаёт вызывающая задача. */
export function createLlmProfiles(region: Region | undefined) {
	const ru = region === Region.Ru

	return {
		translatePhrase: { model: DeepSeekModels.Flash },
		translateSentence: { model: DeepSeekModels.Flash },
		phraseTranscription: { model: DeepSeekModels.Flash },
		dictionaryRouter: { model: OpenAIModels.Nano },
		dictionaryWriter: { model: DeepSeekModels.Flash, reasoningEffort: 'medium' },
		dictionaryDeepSections: { model: DeepSeekModels.Flash, reasoningEffort: 'medium' },

		// Для хода диалога важно соблюдение построчного формата.
		dialogueTurn: { model: DeepSeekModels.Flash },
		dialogueSummary: { model: DeepSeekModels.Flash },
		dialogueExam: { model: DeepSeekModels.Flash },
		// На 24 фразах Nano с low дал 0/168 ложных блокировок и 0/120 пропусков.
		// У DeepSeek Flash с low было 2,5 % пропусков. Pro для ru ещё предстоит оценить.
		dialogueMessageCheck: { model: DeepSeekModels.Flash, reasoningEffort: 'low' },

		lessonGeneration: { model: ru ? DeepSeekModels.Flash : DeepSeekModels.Flash, reasoningEffort: 'low' },
		exerciseTranslationCheck: { model: ru ? DeepSeekModels.Pro : DeepSeekModels.Flash, reasoningEffort: 'low' },
		videoMetadata: { model: DeepSeekModels.Flash },
		subtitleGrouping: { model: DeepSeekModels.Flash },
		sentenceChat: { model: OpenAIModels.Nano, allowModelOverride: !ru },
	} as const satisfies Record<string, LlmProfile>
}

export type LlmProfiles = ReturnType<typeof createLlmProfiles>
