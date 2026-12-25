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
		translatePhrase: { model: OpenAIModels.Nano },
		translateSentence: { model: OpenAIModels.Nano },
		phraseTranscription: { model: OpenAIModels.Nano },
		dictionaryRouter: { model: OpenAIModels.Nano },
		dictionaryWriter: { model: ru ? DeepSeekModels.Pro : OpenAIModels.Mini, reasoningEffort: 'medium' },
		dictionaryDeepSections: { model: ru ? DeepSeekModels.Pro : OpenAIModels.Mini, reasoningEffort: 'medium' },

		// Для хода диалога важно соблюдение построчного формата.
		dialogueTurn: { model: OpenAIModels.Nano },
		dialogueSummary: { model: OpenAIModels.Nano },
		dialogueExam: { model: OpenAIModels.Mini },
		// На 24 фразах Nano с low дал 0/168 ложных блокировок и 0/120 пропусков.
		// У DeepSeek Flash с low было 2,5 % пропусков. Pro для ru ещё предстоит оценить.
		dialogueMessageCheck: { model: ru ? DeepSeekModels.Pro : OpenAIModels.Nano, reasoningEffort: 'low' },

		lessonGeneration: { model: ru ? DeepSeekModels.Pro : OpenAIModels.Mini, reasoningEffort: 'low' },
		exerciseTranslationCheck: { model: ru ? DeepSeekModels.Pro : OpenAIModels.Mini, reasoningEffort: 'low' },
		videoMetadata: { model: OpenAIModels.Nano },
		subtitleGrouping: { model: OpenAIModels.Nano },
		sentenceChat: { model: OpenAIModels.Nano, allowModelOverride: !ru },
	} as const satisfies Record<string, LlmProfile>
}

export type LlmProfiles = ReturnType<typeof createLlmProfiles>
