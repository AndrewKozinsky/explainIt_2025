import { translateService } from '@/entities/translate/TranslateService'
import type { LanguageCode } from '@/shared/utils/languages'
import { mapPhrase, offsetsFromWordIds, segmentSentence } from './prepareData'
import type { MediaTranslationContext } from './mediaTranslationContext'

type Request = Pick<MediaTranslationContext, 'mediaStore' | 'languageCode'> & {
	sentenceId: number
	sentenceText: string
	phraseId: string
	targetLanguageCode: LanguageCode
}

export async function fetchPhrase(input: Request) {
	const { sentenceId, targetLanguageCode, sentenceText, mediaStore, phraseId } = input
	try {
		const result = await translateService.translatePhrases({ sentenceId, targetLanguageCode })
		if (result.error || !result.data?.length) throw new Error()
		const words = segmentSentence(sentenceText, input.languageCode)
		const phrases = result.data.map((p) => mapPhrase(p, sentenceText, input.languageCode ?? null, words))
		const ids = phrases.flatMap((p) => p.wordIds)
		if (phrases.some((p) => !p.wordIds.length) || ids.length !== words.length || new Set(ids).size !== words.length)
			throw new Error()
		mediaStore.getState().finalizePhraseTranslation({ sentenceId, placeholderPhraseId: phraseId, phrases })
	} catch {
		mediaStore.getState().patchPhraseTranslation({
			sentenceId,
			phraseId,
			patch: { loading: false, error: 'Не удалось получить перевод слова' },
		})
	}
}

export async function fetchPhraseExamples(input: Request) {
	const { mediaStore, sentenceId, phraseId, sentenceText, targetLanguageCode } = input
	const state = mediaStore.getState()
	const entry = state.sentences.find((s) => s.sentenceId === sentenceId)
	const phrase = entry?.data.phrases.find((p) => p.randomGeneratedPhraseId === phraseId)
	if (!phrase?.sentencePhraseId || phrase.examples.length || phrase.examplesLoading || phrase.examplesError) return

	// A single word anchors the phrase, even if the other words are separated by a gap.
	const word = offsetsFromWordIds({ sentenceText, locale: state.languageCode, wordIds: [phrase.wordIds[0]] })
	if (!word) return

	state.patchPhraseTranslation({ sentenceId, phraseId, patch: { examplesLoading: true } })

	try {
		const result = await translateService.phraseExamples({
			sentenceId,
			targetLanguageCode,
			selectedWordStartOffset: word.startOffset,
			selectedWordEndOffset: word.endOffset,
		})
		if (result.error || result.data?.id !== phrase.sentencePhraseId || !result.data.examples.length)
			throw new Error()
		state.patchPhraseTranslation({
			sentenceId,
			phraseId,
			patch: { examplesLoading: false, examples: result.data.examples },
		})
	} catch {
		state.patchPhraseTranslation({ sentenceId, phraseId, patch: { examplesLoading: false, examplesError: true } })
	}
}
