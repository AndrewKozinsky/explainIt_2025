import { type Language, languages } from 'utils/languages'
import { buildExamplesPrompt, buildPhraseTranslationPrompt } from './buildPhraseTranslationPrompt'
import {
	phraseWords,
	isCompletePartition,
	parseExamples,
	parsePhraseTranslationResult,
} from './parsePhraseTranslationResult'

const tests: [Language, string, string, string, string][] = [
	['en', 'Good luck with that.', '1,2|Удачи\n3|с\n4|этим', 'Good luck', 'Удачи'],
	[
		'es',
		'Elena ha metido la pata otra vez.',
		'1|Елена\n2,3,4,5|снова ошиблась\n6,7|снова',
		'ha metido la pata',
		'ошиблась',
	],
	['fr', 'Elle a enfin compris.', '1|она\n2,4|наконец поняла\n3|наконец', 'a compris', 'поняла'],
	['de', 'Ich rufe dich an.', '1|я\n2,4|звоню\n3|тебе', 'rufe an', 'звоню'],
	['it', 'Si è alzata presto.', '1,2,3|встала\n4|рано', 'Si è alzata', 'встала'],
	['ru', 'Мы будем часто встречаться.', '1|we\n2,4|will often meet\n3|often', 'будем встречаться', 'will meet'],
	['tr', 'Dün yardım etti.', '1|вчера\n2,3|помог вчера', 'yardım etti', 'помог'],
]
it.each(tests)(
	'partitions %s and keeps modifiers independent',
	(sourceLanguageCode, text, content, phrase, translate) => {
		const targetLanguageCode = sourceLanguageCode === 'ru' ? 'en' : 'ru'
		const ctx = { text, sourceLanguageCode, targetLanguageCode } as const
		const words = phraseWords(text, sourceLanguageCode)
		expect(buildPhraseTranslationPrompt(ctx, words)).toContain(languages[sourceLanguageCode].nameEng + ' sentence')
		expect(buildExamplesPrompt(ctx)).toContain('idiomatic ' + languages[targetLanguageCode].nameEng)
		const units = parsePhraseTranslationResult(content, ctx, words)!
		expect(units).toContainEqual(expect.objectContaining({ phrase, translate }))
		expect(isCompletePartition(text, words, units)).toBe(true)
		expect(isCompletePartition(text, words, units.slice(1))).toBe(false)
		expect(isCompletePartition(text, words, [...units, units[0]])).toBe(false)
	},
)

const context = { text: '🙂 I read and read.', sourceLanguageCode: 'en', targetLanguageCode: 'ru' } as const
const words = phraseWords(context.text, 'en')
it('binds identical words to distinct UTF-16 ranges, even in unordered rows', () => {
	const rows = parsePhraseTranslationResult('4|читаю\n2|читаю\n1|я\n3|и', context, words)!
	expect(rows.map((p) => p.phraseRanges[0].start)).toEqual([3, 5, 10, 14])
})
it.each([
	'1|я\n2|читаю',
	'1|я\n1,2|я читаю\n3,4|и читаю',
	'0|нет\n1,2,3,4|всё',
	'1,2,3,4,5|нет',
	'4,3,2,1|нет',
	'1,2,3,4|  ',
	'1,2,3,4|a|b',
])('rejects invalid partitions %s', (content) => {
	expect(parsePhraseTranslationResult(content, context, words)).toBeNull()
})
it('keeps the intervening object separate and does not remove a partial match', () => {
	const text = 'They have often joked.'
	const rows = parsePhraseTranslationResult(
		'1|они\n2,4|шутили в частности\n3|часто',
		{ ...context, text },
		phraseWords(text, 'en'),
	)!
	expect(rows[1]).toEqual({
		phrase: 'have joked',
		translate: 'шутили в частности',
		phraseRanges: [
			{ start: 5, end: 9 },
			{ start: 16, end: 21 },
		],
	})
})
it('requires exactly two complete example pairs', () => {
	expect(parseExamples('one|один\ntwo|два')).toHaveLength(2)
	expect(parseExamples('one|один\ntwo|')).toBeNull()
	expect(parseExamples('one|один')).toBeNull()
})

it('keeps neighbouring article and noun meanings separate', () => {
	const text = 'La cena.'
	const rows = parsePhraseTranslationResult(
		'1|ужин\n2|ужин',
		{ ...context, text, sourceLanguageCode: 'it' },
		phraseWords(text, 'it'),
	)!
	expect(rows[0].translate).toContain('артикль')
	expect(
		parsePhraseTranslationResult(
			'1|—\n2|ужин',
			{ ...context, text, sourceLanguageCode: 'it' },
			phraseWords(text, 'it'),
		)?.[0].translate,
	).toContain('артикль')
	expect(rows[1].translate).toBe('ужин')
})
it.each(['ещё раз', 'раз', 'снова', 'в очередной раз'])('avoids a second adverb when the gloss is %s', (gloss) => {
	const text = 'Ha venido otra vez.'
	const rows = parsePhraseTranslationResult(
		'1,2|снова пришёл\n3,4|' + gloss,
		{ ...context, text, sourceLanguageCode: 'es' },
		phraseWords(text, 'es'),
	)!
	expect(rows[0].translate).toBe('пришёл')
	expect(rows[1].translate).not.toBe('раз')
})
it('can label an untranslated article, but rejects a missing noun gloss', () => {
	const text = 'The ball.'
	const words = phraseWords(text, 'en')
	expect(parsePhraseTranslationResult('1|—\n2|мяч', { ...context, text }, words)?.[0].translate).toContain('артикль')
	expect(parsePhraseTranslationResult('1|артикль\n2|—', { ...context, text }, words)).toBeNull()
})
