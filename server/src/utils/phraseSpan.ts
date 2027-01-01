// Most lookups are one word. Leave room for idioms such as "let the cat out of the bag".
export const MAX_PHRASE_WORDS = 8

function isPhraseText(phrase: string) {
	return Boolean(phrase.trim()) && !/[.!?…]$/u.test(phrase) && phrase.split(/\s+/).length <= MAX_PHRASE_WORDS
}

export function isUsablePhrase(row: { phrase: string; phrase_start_offset: number; phrase_end_offset: number }) {
	return row.phrase_end_offset - row.phrase_start_offset === row.phrase.length && isPhraseText(row.phrase)
}

export function resolvePhraseSpan(text: string, start: number, end: number, phrase: string) {
	if (!isPhraseText(phrase)) return null

	// Anchor the match to the clicked occurrence, including when a word occurs twice.
	const first = Math.max(0, end - phrase.length)
	const isWordChar = (char: string) => /[\p{L}\p{M}\p{N}]/u.test(char)
	for (let i = text.indexOf(phrase, first); i >= 0 && i <= start; i = text.indexOf(phrase, i + 1)) {
		const j = i + phrase.length
		if (i > 0 && isWordChar(text[i - 1]) && isWordChar(text[i])) continue
		if (j < text.length && isWordChar(text[j - 1]) && isWordChar(text[j])) continue
		return { phrase, phraseStartOffset: i, phraseEndOffset: j }
	}
	return null
}
