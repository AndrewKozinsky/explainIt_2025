'use client'

import { useTranslations } from 'next-intl'
import LanguageSwitch from '@/shared/ui/LanguageSwitch/LanguageSwitch'
import { useLearningLanguage } from '@/shared/utils/useLearningLanguage'

export default function AiDialogueLanguageSwitch() {
	const t = useTranslations('aiDialogueScenariosList')
	const { languages, language, changeLanguage } = useLearningLanguage()

	return (
		<LanguageSwitch
			label={t('learningLanguage')}
			languages={languages}
			currentLang={language}
			onChange={changeLanguage}
		/>
	)
}
