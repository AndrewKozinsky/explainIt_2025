import { languageKeys, type LanguageCode } from '@/shared/utils/languages'
import { getItem, setItem } from './storage'

const key = 'lastLanguage'
let temporaryLanguage: LanguageCode | null = null

export const lastLanguage = {
	get(): LanguageCode | null {
		try {
			const saved = temporaryLanguage ?? getItem(key)
			return languageKeys.find((code) => code === saved) ?? null
		} catch {
			return null
		}
	},
	set(language: LanguageCode) {
		try {
			setItem(key, language)
			temporaryLanguage = null
		} catch {
			temporaryLanguage = language
		}
		if (typeof window !== 'undefined') window.dispatchEvent(new Event(key))
	},
	subscribe(onChange: () => void) {
		window.addEventListener(key, onChange)
		window.addEventListener('storage', onChange)
		return () => {
			window.removeEventListener(key, onChange)
			window.removeEventListener('storage', onChange)
		}
	},
}
