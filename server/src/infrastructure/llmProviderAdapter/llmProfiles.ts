import { DeepSeekModels, OpenAIModels } from 'types/AIModels'
import { Region } from 'types/region'

/** Выбор моделей при запуске API и воркера. Формат ответа и сроки ожидания задаёт вызывающая задача. */
export function createLlmProfiles(region: Region | undefined) {
	const ru = region === Region.Ru

	return {
		translatePhrase: { model: DeepSeekModels.Flash },
		translateSentence: { model: DeepSeekModels.Flash },
		phraseTranscription: { model: DeepSeekModels.Flash },
		dictionaryRouter: { model: DeepSeekModels.Flash },
		dictionaryWriter: { model: ru ? DeepSeekModels.Pro : OpenAIModels.Mini, reasoningEffort: 'low' },
		dictionaryDeepSections: { model: ru ? DeepSeekModels.Pro : OpenAIModels.Mini, reasoningEffort: 'low' },

		// Для хода диалога важно соблюдение построчного формата.
		dialogueTurn: { model: DeepSeekModels.Flash },
		dialogueSummary: { model: DeepSeekModels.Flash },
		dialogueExam: { model: DeepSeekModels.Pro },
		// На 24 фразах Nano с low дал 0/168 ложных блокировок и 0/120 пропусков.
		// У DeepSeek Flash с low было 2,5 % пропусков. Pro для ru ещё предстоит оценить.
		dialogueMessageCheck: { model: ru ? DeepSeekModels.Pro : OpenAIModels.Nano, reasoningEffort: 'low' },

		lessonGeneration: { model: ru ? DeepSeekModels.Pro : OpenAIModels.Mini, reasoningEffort: 'low' },
		exerciseTranslationCheck: { model: ru ? DeepSeekModels.Pro : OpenAIModels.Mini, reasoningEffort: 'low' },
		videoMetadata: { model: DeepSeekModels.Flash },
		subtitleGrouping: { model: DeepSeekModels.Flash },
		sentenceChat: { model: DeepSeekModels.Flash, allowModelOverride: !ru },
	} as const
}

export type LlmProfiles = ReturnType<typeof createLlmProfiles>
