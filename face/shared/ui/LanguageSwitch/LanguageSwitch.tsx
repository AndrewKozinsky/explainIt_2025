import cn from 'classnames'
import Switcher from '@/shared/ui/Switcher/Switcher'
import type { LanguageCode } from '@/shared/utils/languages'

type LanguageSwitchProps = {
	label?: string
	languages: LanguageCode[]
	currentLang: LanguageCode | undefined
	onChange: (lang: LanguageCode) => void
	className?: string
	disabled?: boolean
}

export default function LanguageSwitch(props: LanguageSwitchProps) {
	const { label, languages, currentLang, onChange, className, disabled } = props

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
			className={cn('language-switch', className)}
			disabled={disabled}
		/>
	)
}
