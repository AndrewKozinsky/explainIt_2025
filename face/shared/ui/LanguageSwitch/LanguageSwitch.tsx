import Switcher from '@/shared/ui/Switcher/Switcher'
import type { LanguageCode } from '@/shared/utils/languages'
import { useLanguagesToLearn } from '@/shared/utils/useLanguagesToLearn'

type LanguageSwitchProps = {
	label?: string
	languages?: LanguageCode[]
	currentLang: LanguageCode | undefined
	onChange: (lang: LanguageCode) => void
	disabled?: boolean
}

export default function LanguageSwitch(props: LanguageSwitchProps) {
	const defaultLanguages = useLanguagesToLearn()
	const { label, languages = defaultLanguages, currentLang, onChange, disabled } = props

	const items = languages.map((lang) => ({
		content: lang,
		isCurrent: lang === currentLang,
		onClick: () => onChange(lang),
	}))

	return (
		<Switcher
			label={label}
			type='fit'
			orientation='horizontal'
			items={items}
			className='language-switch'
			disabled={disabled}
		/>
	)
}
