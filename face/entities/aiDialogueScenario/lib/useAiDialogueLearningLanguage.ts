import { useSyncExternalStore } from 'react'
import { localStorageManager } from '@/shared/utils/localStorageManager'
import { useLanguagesToLearn } from '@/shared/utils/useLanguagesToLearn'

const languagePreference = localStorageManager.lastAiDialogueLanguage

export function useAiDialogueLearningLanguage() {
	const languages = useLanguagesToLearn()
	const savedLanguage = useSyncExternalStore(languagePreference.subscribe, languagePreference.get, () => null)
	const language = languages.find((code) => code === savedLanguage) ?? (languages.includes('en') ? 'en' : 'es')

	return { languages, language, changeLanguage: languagePreference.set }
}
