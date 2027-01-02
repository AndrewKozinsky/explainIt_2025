import { useEffect } from 'react'
import { useLocale } from 'next-intl'
import { fetchPhrase, fetchPhraseExamples } from './fetchPhrase'
import { makePhraseId, offsetsFromWordIds, phraseForWord } from './prepareData'
import type { MediaTranslationContext } from './mediaTranslationContext'

export function useFetchPhraseTranslation(input: MediaTranslationContext) {
	const locale = useLocale()
	const { mediaStore, selectedSentenceId, selectedWordId, languageCode } = input
	const selected = mediaStore((state) => {
		const entry = state.sentences.find((s) => s.sentenceId === selectedSentenceId)
		return entry?.data.phrases.find((p) => p.randomGeneratedPhraseId === entry.selectedPhraseId)
	})
	useEffect(() => {
		if (selectedSentenceId === null || selectedWordId === null) return
		const state = mediaStore.getState()
		const entry = state.sentences.find((item) => item.sentenceId === selectedSentenceId)
		if (!entry) return

		const existing = phraseForWord(entry.data.phrases, selectedWordId)
		if (existing) {
			state.setSelectedPhraseId({ sentenceId: selectedSentenceId, phraseId: existing.randomGeneratedPhraseId })
			return
		}

		const offsets = offsetsFromWordIds({
			sentenceText: entry.sentenceText,
			locale: state.languageCode,
			wordIds: [selectedWordId],
		})
		if (!offsets) return

		// A second click while waiting only moves the placeholder, it never starts a second partition.
		const pending = entry.data.phrases.find((p) => !p.sentencePhraseId)
		const phraseId = pending?.randomGeneratedPhraseId ?? makePhraseId()
		if (pending) {
			state.patchPhraseTranslation({
				sentenceId: selectedSentenceId,
				phraseId,
				patch: { wordIds: [selectedWordId], phrase: offsets.text },
			})
			if (pending.error) state.retryPhraseTranslation(selectedSentenceId, phraseId)
			return
		}
		state.upsertPhraseTranslation({
			sentenceId: selectedSentenceId,
			phrase: {
				randomGeneratedPhraseId: phraseId,
				sentencePhraseId: null,
				wordIds: [selectedWordId],
				phrase: offsets.text,
				loading: true,
				error: null,
				translation: null,
				examples: [],
			},
		})
		state.setSelectedPhraseId({ sentenceId: selectedSentenceId, phraseId })
		void fetchPhrase({
			mediaStore,
			languageCode,
			sentenceId: selectedSentenceId,
			sentenceText: entry.sentenceText,
			phraseId,
			targetLanguageCode: locale,
		})
	}, [mediaStore, selectedSentenceId, selectedWordId, languageCode, locale])

	useEffect(() => {
		if (
			selectedSentenceId === null ||
			selectedWordId === null ||
			!selected?.sentencePhraseId ||
			!selected.wordIds.includes(selectedWordId)
		)
			return
		const entry = mediaStore.getState().sentences.find((s) => s.sentenceId === selectedSentenceId)
		if (!entry) return
		void fetchPhraseExamples({
			mediaStore,
			languageCode,
			sentenceId: selectedSentenceId,
			sentenceText: entry.sentenceText,
			phraseId: selected.randomGeneratedPhraseId,
			targetLanguageCode: locale,
		})
	}, [mediaStore, selectedSentenceId, selectedWordId, selected, languageCode, locale])
}
