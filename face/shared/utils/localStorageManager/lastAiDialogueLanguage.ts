import type { LanguageCode } from '@/shared/utils/languages'
import { getItem, setItem } from './storage'

const LAST_AI_DIALOGUE_LANGUAGE_KEY = 'lastAiDialogueLanguage'
let temporaryLanguage: LanguageCode | null = null

/** Изучаемый язык для сценариев диалогов. */
export const lastAiDialogueLanguage = {
	get(): string | null {
		try {
			return temporaryLanguage ?? getItem(LAST_AI_DIALOGUE_LANGUAGE_KEY)
		} catch {
			return null
		}
	},
	set(language: LanguageCode) {
		try {
			setItem(LAST_AI_DIALOGUE_LANGUAGE_KEY, language)
			temporaryLanguage = null
		} catch {
			temporaryLanguage = language
		}
		window.dispatchEvent(new Event(LAST_AI_DIALOGUE_LANGUAGE_KEY))
	},
	subscribe(onChange: () => void) {
		window.addEventListener(LAST_AI_DIALOGUE_LANGUAGE_KEY, onChange)
		window.addEventListener('storage', onChange)
		return () => {
			window.removeEventListener(LAST_AI_DIALOGUE_LANGUAGE_KEY, onChange)
			window.removeEventListener('storage', onChange)
		}
	},
}
