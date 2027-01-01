import { MAX_PHRASE_WORDS } from 'utils/phraseSpan'
import { Language, languages } from 'utils/languages'

type BuildPhraseTranslationPromptInput = {
	sourceLanguageCode: Language
	targetLanguageCode: Language
	sentenceText: string
	selectedWord: string
	selectedWordStartOffset: number
	selectedWordEndOffset: number
	bookName?: string
	bookAuthor?: string
	videoName?: string
	videoYear?: string | number
}

export function buildPhraseTranslationPrompt(input: BuildPhraseTranslationPromptInput) {
	const targetLanguage = languages[input.targetLanguageCode].nameEng
	const sourceLanguage = languages[input.sourceLanguageCode].nameEng

	const mediaContext = buildMediaContext({
		bookName: input.bookName,
		bookAuthor: input.bookAuthor,
		videoName: input.videoName,
		videoYear: input.videoYear,
	})

	return `You are an assistant for learning the ${sourceLanguage} language.${mediaContext}

You are given a sentence:
"${input.sentenceText}"

The user selected a word:
- text: "${input.selectedWord}"
- startOffset: ${input.selectedWordStartOffset}
- endOffset: ${input.selectedWordEndOffset}

Find the SMALLEST translation unit containing this exact occurrence of the selected word.
- First check whether the word belongs to an idiom, phrasal verb, reflexive verb or fixed expression whose meaning would be distorted by separate translation. If so, include the whole expression, even when the user clicked a noun or particle in it.
- Otherwise return the selected word ALONE, translated in context. Never add modifiers, subjects, objects or clauses merely to explain the context.
- Copy a single continuous span verbatim, preserving spelling, case and inflection. No skipped words, surrounding punctuation or more than ${MAX_PHRASE_WORDS} words.
- Examples of selection only: "She read the book" + "read" -> "read"; "She gave up smoking" + "gave" -> "gave up"; "Se sentó junto a mí" + "sentó" -> "Se sentó"; "Ella metió la pata ayer" + "pata" -> "metió la pata".
- Translate ONLY the chosen unit into ${targetLanguage} as used here. Give two short new examples using the same sense.

Return the answer strictly as multi-line text without markdown and without explanations:
- Line 1: the phrase in the source language.
- Line 2: the translation of this phrase into ${targetLanguage}.
- Line 3: an example of the phrase used in the source language (optional).
- Line 4: the translation of the example (optional).
- Lines 5+ following the same pattern in pairs (example / translation of the example).

Rules:
- Do not add line numbering, headings, JSON, or field keys.
- If there are no examples, return only the first 2 lines.`
}

function buildMediaContext(input: {
	bookName?: string
	bookAuthor?: string
	videoName?: string
	videoYear?: string | number
}) {
	if (input.bookName || input.bookAuthor) {
		const details = [input.bookName ?? '', input.bookAuthor ? `author: ${input.bookAuthor}` : '']
			.filter(Boolean)
			.join(', ')

		return details ? ` Context: book (${details}).` : ''
	}

	if (input.videoName || input.videoYear) {
		const details = [input.videoName ?? '', input.videoYear ? `year: ${input.videoYear}` : '']
			.filter(Boolean)
			.join(', ')
		return details ? ` Context: movie (${details}).` : ''
	}

	return ''
}
