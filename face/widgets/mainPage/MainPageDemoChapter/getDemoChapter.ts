import type { LanguageCode } from '@/shared/utils/languages'
import type { PreparedChapterData } from '@/widgets/chapter/createPreparedChapterStore'
import { demoSentences } from './demoSentences'

export function getDemoChapter(targetLanguageCode: LanguageCode, languageCode: LanguageCode): PreparedChapterData {
	return {
		languageCode,
		targetLanguageCode,
		sentences: demoSentences.map(({ text, phrases }, index) => {
			const sentenceId = index + 1
			const sentence = text[languageCode]
			const translation = text[targetLanguageCode]

			return {
				id: sentenceId,
				sentence,
				sentenceTranslation: { id: sentenceId, sentenceId, translation },
				sentencePhraseTranslations: phrases
					.map(({ text, examples }, phraseIndex) => {
						const phrase = text[languageCode]
						const start = sentence.indexOf(phrase)
						if (start === -1) throw new Error(`Missing phrase "${phrase}" in "${sentence}"`)

						return {
							id: phraseIndex + 1,
							sentenceId,
							phrase,
							phraseStartOffset: start,
							phraseEndOffset: start + phrase.length,
							translate: text[targetLanguageCode],
							examples: examples.map((example) => ({
								text: example[languageCode],
								translate: example[targetLanguageCode],
							})),
							status: 'ready' as const,
							errorMessage: null,
						}
					})
					.sort((a, b) => a.phraseStartOffset - b.phraseStartOffset),
			}
		}),
	}
}
