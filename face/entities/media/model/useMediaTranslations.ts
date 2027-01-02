import { useEffect } from 'react'
import { useLocale } from 'next-intl'
import { fetchSentence } from '@/entities/media/model/fetchSentence'
import { useFetchPhraseTranslation } from '@/entities/media/model/useFetchPhrase'
import { useFetchSentenceTranslation } from '@/entities/media/model/useFetchSentence'
import { fetchPhrase } from './fetchPhrase'
import { MediaTranslationContext } from './mediaTranslationContext'

/** Координирует загрузку переводов для всех потребителей текущего media-контекста. */
export function useMediaTranslations(input: MediaTranslationContext): void {
	const { mediaStore, sentences, languageCode } = input

	const locale = useLocale()

	useEffect(() => {
		mediaStore.getState().setTranslationContext({
			languageCode: languageCode ?? null,
			targetLanguageCode: locale,
			sentences: sentences ?? [],
		})
	}, [mediaStore, languageCode, locale, sentences])

	useFetchSentenceTranslation(input)

	useEffect(() => () => mediaStore.getState().clearMediaData(), [mediaStore])

	useFetchPhraseTranslation(input)

	const sentenceRetries = mediaStore((state) => state.retryFetchSentenceTranslationQueue)

	useEffect(() => {
		if (!sentenceRetries.length) return
		mediaStore.setState({ retryFetchSentenceTranslationQueue: [] })

		for (const item of sentenceRetries)
			void fetchSentence({
				...input,
				sentenceId: item.sentenceId,
				sentenceText: item.sentenceText,
				targetLanguageCode: locale,
			})
	}, [mediaStore, sentenceRetries, locale])

	const phraseRetries = mediaStore((state) => state.retryFetchPhraseQueue)

	useEffect(() => {
		if (!phraseRetries.length) return

		mediaStore.setState({ retryFetchPhraseQueue: [] })
		for (const item of phraseRetries)
			void fetchPhrase({
				...input,
				sentenceId: item.sentenceId,
				sentenceText: item.sentenceText,
				phraseId: item.randomGeneratedPhraseId,
				targetLanguageCode: locale,
			})
	}, [mediaStore, phraseRetries, locale])
}
