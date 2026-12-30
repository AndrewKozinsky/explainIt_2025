import { useCallback, useState } from 'react'
import { LanguageCode } from '@/shared/utils/languages'
import { localStorageManager } from '@/shared/utils/localStorageManager'

export function useLanguageChange(languages: LanguageCode[]) {
	const [selectedLang, setSelectedLang] = useState(() => localStorageManager.lastLanguage.get())
	const currentLang = selectedLang && languages.includes(selectedLang) ? selectedLang : languages[0]

	const onLanguageChange = useCallback((lang: LanguageCode) => {
		setSelectedLang(lang)
		localStorageManager.lastLanguage.set(lang)
	}, [])

	return { currentLang, onLanguageChange }
}
