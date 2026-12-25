import { produce } from 'immer'
import { mapPhrase } from '@/entities/media/model/prepareData'
import type {
	SentencePhraseTranslationModel,
	SentenceTranslationModel,
} from '@/entities/media/repository/SentenceTypes'
import { createBaseMediaStore, type BaseMediaStore } from '@/entities/media/store/createBaseMediaStore'
import type { LanguageCode } from '@/shared/utils/languages'

export type PreparedChapterData = {
	languageCode: LanguageCode
	targetLanguageCode: LanguageCode
	sentences: {
		id: number
		sentence: string
		sentenceTranslation: SentenceTranslationModel
		sentencePhraseTranslations: (SentencePhraseTranslationModel & { status: 'ready'; translate: string })[]
	}[]
}

/** Все переводы уже есть. Локальные идентификаторы главы никогда не отправляются в API переводов. */
export function createPreparedChapterStore(chapter: PreparedChapterData) {
	const store = createBaseMediaStore()
	store.getState().setTranslationContext(chapter)

	for (const sentence of chapter.sentences) {
		for (const phrase of sentence.sentencePhraseTranslations) {
			store.getState().upsertPhraseTranslation({
				sentenceId: sentence.id,
				phrase: mapPhrase(
					{ ...phrase, translation: phrase.translate },
					sentence.sentence,
					chapter.languageCode,
				),
			})
		}
	}

	store.setState({
		selectWord({ sentenceId, wordId }) {
			store.setState(
				produce((state: BaseMediaStore) => {
					const sentence = state.sentences.find((entry) => entry.sentenceId === sentenceId)
					if (!sentence) return

					const phrase = sentence.data.phrases.find((item) => item.wordIds.includes(wordId))
					state.selectedSentenceId = sentenceId
					state.selectedWordId = wordId
					sentence.data.translation.visible = true
					sentence.selectedPhraseId = phrase?.randomGeneratedPhraseId ?? null
				}),
			)
		},
	})

	return store
}
