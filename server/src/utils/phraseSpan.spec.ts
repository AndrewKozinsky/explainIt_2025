import { phraseGloss, isUsablePhrase, usablePhrases, resolvePhraseSpan } from './phraseSpan'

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
			phraseRanges: [{ start: text.lastIndexOf(phrase), end: text.lastIndexOf(phrase) + phrase.length }],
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
		expect(isUsablePhrase({ phrase, phrase_ranges: [{ start: 2, end: 2 + length }] })).toBe(expected)
	})
})

describe('separated phrase parts', () => {
	const text = 'She looked the word up.'
	const phraseRanges = [
		{ start: 4, end: 10 },
		{ start: 20, end: 22 },
	]
	it.each(['looked | up', 'looked … up', 'looked...up'])('stores a clean dictionary key for %s', (answer) => {
		for (const { start, end } of phraseRanges) {
			expect(resolvePhraseSpan(text, start, end, answer)).toEqual({ phrase: 'looked up', phraseRanges })
		}
		expect(resolvePhraseSpan(text, 15, 19, answer)).toBeNull()
		expect(isUsablePhrase({ phrase: 'looked up', phrase_ranges: phraseRanges })).toBe(true)
	})

	it('uses the same dictionary key for adjacent words', () => {
		expect(resolvePhraseSpan('She looked up the word.', 4, 10, 'looked up')).toEqual({
			phrase: 'looked up',
			phraseRanges: [{ start: 4, end: 13 }],
		})
	})

	it('resolves repeated expressions at the clicked occurrence', () => {
		const repeated = 'She looked it up and looked them up.'
		const last = repeated.lastIndexOf('up')
		const second = repeated.lastIndexOf('looked')
		expect(resolvePhraseSpan(repeated, last, last + 2, 'looked | up')?.phraseRanges).toEqual([
			{ start: second, end: second + 6 },
			{ start: last, end: last + 2 },
		])
	})

	it('anchors three parts on a middle word and preserves UTF-16 offsets', () => {
		const source = '🙂 a gap b gap c'
		expect(resolvePhraseSpan(source, 9, 10, 'a | b | c')).toEqual({
			phrase: 'a b c',
			phraseRanges: [
				{ start: 3, end: 4 },
				{ start: 9, end: 10 },
				{ start: 15, end: 16 },
			],
		})
	})

	it.each(['up | looked', 'looked | missing', 'looked || up', 'looked | u', 'looked |'])(
		'rejects invalid parts %s',
		(answer) => {
			expect(resolvePhraseSpan(text, 4, 10, answer)).toBeNull()
		},
	)
})

it('keeps the split verb and its independent object when earlier answers overlap', () => {
	const split = {
		phrase: 'set down',
		phrase_ranges: [
			{ start: 4, end: 7 },
			{ start: 12, end: 16 },
		],
	}
	const pronoun = { phrase: 'him', phrase_ranges: [{ start: 8, end: 11 }] }
	expect(
		usablePhrases([
			{ phrase: 'set', phrase_ranges: [{ start: 4, end: 7 }] },
			{ phrase: 'set him down', phrase_ranges: [{ start: 4, end: 16 }] },
			split,
			pronoun,
		]),
	).toEqual([split, pronoun])
})

it('merges redundant separators between adjacent words and ignores conflicts with real gaps', () => {
	const full = resolvePhraseSpan('She set him down.', 8, 11, 'set | him | down')
	expect(full).toEqual({ phrase: 'set him down', phraseRanges: [{ start: 4, end: 16 }] })
	const verb = {
		phrase: 'set down',
		phrase_ranges: [
			{ start: 4, end: 7 },
			{ start: 12, end: 16 },
		],
	}
	expect(
		usablePhrases([
			verb,
			{
				phrase: 'set him down',
				phrase_ranges: [
					{ start: 4, end: 7 },
					{ start: 8, end: 11 },
					{ start: 12, end: 16 },
				],
			},
		]),
	).toEqual([verb])
})

it('skips both clipped and overextended cache rows, preserving independent words', () => {
	const row = (phrase: string, start: number) => ({ phrase, phrase_ranges: [{ start, end: start + phrase.length }] })
	const units = [[{ start: 0, end: 9 }], [{ start: 10, end: 14 }]]
	const goodLuck = row('Good luck', 0),
		withWord = row('with', 10),
		that = row('that', 15)
	expect(
		usablePhrases([row('Good', 0), row('luck', 5), row('Good luck with that', 0), goodLuck, withWord, that], units),
	).toEqual([goodLuck, withWord, that])
})

it('explains a standalone article for Russian readers without changing expressions', () => {
	expect(phraseGloss('en', 'ru', 'the', 'тот')).toContain('артикль')
	expect(phraseGloss('en', 'ru', 'the sooner', 'чем скорее')).toBe('чем скорее')
	expect(phraseGloss('en', 'de', 'the', 'der')).toBe('der')
})
