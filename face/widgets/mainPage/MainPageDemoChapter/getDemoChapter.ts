import type { LanguageCode } from '@/shared/utils/languages'
import type { PreparedChapterData } from '@/widgets/chapter/createPreparedChapterStore'
import { demoSentences } from './demoSentences'

/** На клиент передаём только текст для чтения и перевод на язык интерфейса. */
export function getDemoChapter(targetLanguageCode: LanguageCode): PreparedChapterData {
	const languageCode = targetLanguageCode === 'en' ? 'es' : 'en'

	return {
		languageCode,
		targetLanguageCode,
		sentences: demoSentences.map(({ text, phrases }, index) => {
			const sentenceId = index + 1
			const sentence = text[languageCode]
			let offset = 0

			return {
				id: sentenceId,
				sentence,
				sentenceTranslation: { id: sentenceId, sentenceId, translation: text[targetLanguageCode] },
				sentencePhraseTranslations: phrases.map(({ text, examples }, phraseIndex) => {
					const phrase = text[languageCode]
					const start = sentence.indexOf(phrase, offset)
					if (start === -1) throw new Error(`Missing phrase "${phrase}" in "${sentence}"`)
					offset = start + phrase.length

					return {
						id: phraseIndex + 1,
						sentenceId,
						phrase,
						phraseStartOffset: start,
						phraseEndOffset: offset,
						translate: text[targetLanguageCode],
						examples: examples.map((example) => ({
							text: example[languageCode],
							translate: example[targetLanguageCode],
						})),
						status: 'ready',
						errorMessage: null,
					}
				}),
			}
		}),
	}
}
