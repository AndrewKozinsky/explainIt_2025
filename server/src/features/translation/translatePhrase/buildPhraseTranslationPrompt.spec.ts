import { type Language, languages } from 'utils/languages'
import { buildPhraseTranslationPrompt } from './buildPhraseTranslationPrompt'

const examples: Record<Language, string> = {
	en: '[Good luck]',
	es: '[Se ha levantado]',
	fr: "[s'est réveillée]",
	de: '[zu schlafen]',
	it: '[Si è svegliata]',
	ru: '[бы поехал]',
	tr: '[yardım etti]',
}

const selection = {
	sentenceText: 'Anna!',
	selectedWord: 'Anna',
	selectedWordStartOffset: 0,
	selectedWordEndOffset: 4,
}

it.each(Object.keys(examples) as Language[])('only includes boundary examples for source %s', (sourceLanguageCode) => {
	const targetLanguageCode = sourceLanguageCode === 'en' ? 'ru' : 'en'
	const prompt = buildPhraseTranslationPrompt({ ...selection, sourceLanguageCode, targetLanguageCode })
	expect(prompt).toContain(`Translate only the chosen unit into ${languages[targetLanguageCode].nameEng}`)
	for (const [language, example] of Object.entries(examples)) {
		expect(prompt.includes(example)).toBe(language === sourceLanguageCode)
	}
})

it('skips boundary examples when the parser already fixed the unit', () => {
	const prompt = buildPhraseTranslationPrompt({
		...selection,
		sourceLanguageCode: 'it',
		targetLanguageCode: 'ru',
		required: 'Anna',
	})
	expect(prompt).toContain('Copy this exact text on line 1: "Anna"')
	expect(prompt).not.toContain(examples.it)
})
