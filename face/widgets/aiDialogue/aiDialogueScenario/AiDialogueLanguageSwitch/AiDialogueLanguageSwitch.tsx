'use client'

import { useTranslations } from 'next-intl'
import { useAiDialogueLearningLanguage } from '@/entities/aiDialogueScenario/lib/useAiDialogueLearningLanguage'
import LanguageSwitch from '@/shared/ui/LanguageSwitch/LanguageSwitch'
import './AiDialogueLanguageSwitch.scss'

export default function AiDialogueLanguageSwitch() {
	const t = useTranslations('aiDialogueScenariosList')
	const { languages, language, changeLanguage } = useAiDialogueLearningLanguage()

	return (
		<div className="ai-dialogue-language-switch">
			<p>{t('learningLanguage')}</p>
			<LanguageSwitch languages={languages} currentLang={language} onChange={changeLanguage} wrap />
		</div>
	)
}
