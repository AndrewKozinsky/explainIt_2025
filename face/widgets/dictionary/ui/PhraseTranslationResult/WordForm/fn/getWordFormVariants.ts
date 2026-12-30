import type { LanguageCode } from '@/shared/utils/languages'

const optionalPrefixes: Partial<Record<LanguageCode, RegExp>> = {
	de: /^(?:der|die|das|hat|ist|am) /,
	es: /^(?:el|la|los|las) /,
	fr: /^(?:(?:un|une|des|le|je) |j')/,
	it: /^(?:(?:il|lo|la|i|gli|le|ho|sono) |l')/,
}

export function normalizeWordFormText(text: string, languageCode: LanguageCode): string {
	const normalized = text
		.normalize('NFC')
		.toLocaleLowerCase(languageCode)
		.replace(/[‘’ʼ`´]/g, '\u0027')
		.replace(/^(?:(?!')[\p{P}\s])+|(?:(?!')[\p{P}\s])+$/gu, '')
		.replace(/\s+/g, ' ')

	return languageCode === 'tr' ? normalized.replace(/i\u0307/g, 'i') : normalized
}

export function getWordFormVariants(form: string, lookedUpForm: string, languageCode: LanguageCode) {
	const prefix = optionalPrefixes[languageCode]

	return form.split('/').map((variant) => {
		const normalizedVariant = normalizeWordFormText(variant, languageCode)
		const isCurrent =
			normalizedVariant === lookedUpForm ||
			(prefix && normalizedVariant.replace(prefix, '') === lookedUpForm) ||
			(languageCode === 'ru' && normalizedVariant.replace(/ё/g, 'е') === lookedUpForm) ||
			(languageCode === 'tr' && normalizedVariant.replace(/ı/g, 'i') === lookedUpForm.replace(/ı/g, 'i'))

		return { variant, isCurrent }
	})
}
