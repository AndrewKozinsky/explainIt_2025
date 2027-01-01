import { isUsablePhrase, resolvePhraseSpan } from './phraseSpan'

const sentence =
	'En resumen, se sumergió tanto en su lectura que pasaba las noches leyendo sin parar, y los días también.'

describe('resolvePhraseSpan', () => {
	it.each([
		[sentence, 'sumergió', 'se sumergió'],
		[sentence, 'lectura', 'lectura'],
		['De tanto leer perdió el juicio.', 'juicio', 'perdió el juicio'],
		['He read and read.', 'read', 'read'],
		['He gave up and gave up again.', 'up', 'gave up'],
	])('anchors the phrase to the clicked occurrence in %s', (text, word, phrase) => {
		const start = text.lastIndexOf(word)
		expect(resolvePhraseSpan(text, start, start + word.length, phrase)).toEqual({
			phrase,
			phraseStartOffset: text.lastIndexOf(phrase),
			phraseEndOffset: text.lastIndexOf(phrase) + phrase.length,
		})
	})

	it.each([sentence, sentence.slice(0, -1), 'su lectura', 'se sumergió en', 'e sumergió', 'sumergió ta'])(
		'rejects a misplaced, oversized or non-contiguous phrase: %s',
		(phrase) => {
			const start = sentence.indexOf('sumergió')
			expect(resolvePhraseSpan(sentence, start, start + 'sumergió'.length, phrase)).toBeNull()
		},
	)
})

describe('cached phrase spans', () => {
	it.each([
		[sentence, sentence.length, false],
		['Ella vino ayer.', 15, false],
		['se sumergió en', 'se sumergió tanto en'.length, false],
		['se sumergió', 'se sumergió'.length, true],
	])('checks saved phrase "%s"', (phrase, length, expected) => {
		expect(isUsablePhrase({ phrase, phrase_start_offset: 2, phrase_end_offset: 2 + length })).toBe(expected)
	})
})
