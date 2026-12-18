import { useSyncExternalStore } from 'react'
import { localStorageManager } from '@/shared/utils/localStorageManager'
import { useLanguagesToLearn } from '@/shared/utils/useLanguagesToLearn'

const { lastLanguage } = localStorageManager

export function useLearningLanguage() {
	const languages = useLanguagesToLearn()
	const savedLanguage = useSyncExternalStore(lastLanguage.subscribe, lastLanguage.get, () => null)
	const language = languages.find((code) => code === savedLanguage) ?? languages[0]

	return { languages, language, changeLanguage: lastLanguage.set }
}
