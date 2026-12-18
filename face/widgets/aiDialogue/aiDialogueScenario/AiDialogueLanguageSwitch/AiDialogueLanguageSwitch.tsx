'use client'

import { useTranslations } from 'next-intl'
import LanguageSwitch from '@/shared/ui/LanguageSwitch/LanguageSwitch'
import { useLearningLanguage } from '@/shared/utils/useLearningLanguage'
import './AiDialogueLanguageSwitch.scss'

export default function AiDialogueLanguageSwitch() {
	const t = useTranslations('aiDialogueScenariosList')
	const { languages, language, changeLanguage } = useLearningLanguage()

	return (
		<div className='ai-dialogue-language-switch'>
			<p>{t('learningLanguage')}</p>
			<LanguageSwitch languages={languages} currentLang={language} onChange={changeLanguage} wrap />
		</div>
	)
}
