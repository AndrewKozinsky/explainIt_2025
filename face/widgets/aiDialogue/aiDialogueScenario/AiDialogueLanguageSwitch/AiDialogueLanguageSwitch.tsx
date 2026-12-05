'use client'

import { useTranslations } from 'next-intl'
import { useAiDialogueLearningLanguage } from '@/entities/aiDialogueScenario/lib/useAiDialogueLearningLanguage'
import LabelWithField from '@/shared/ui/formRelated/LabelWithField/LabelWithField'
import LanguageSwitch from '@/shared/ui/LanguageSwitch/LanguageSwitch'

export default function AiDialogueLanguageSwitch() {
	const t = useTranslations('aiDialogueScenariosList')
	const { languages, language, changeLanguage } = useAiDialogueLearningLanguage()

	return (
		<LabelWithField label={t('learningLanguage')}>
			<LanguageSwitch languages={languages} currentLang={language} onChange={changeLanguage} wrap />
		</LabelWithField>
	)
}
