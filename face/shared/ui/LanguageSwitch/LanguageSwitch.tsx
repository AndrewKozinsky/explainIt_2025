import React from 'react'
import cn from 'classnames'
import type { LanguageCode } from '@/shared/utils/languages'
import BaseButton from '../formRelated/buttons/BaseButton/BaseButton'
import './LanguageSwitch.scss'

type LanguageSwitchProps = {
	languages: LanguageCode[]
	currentLang: LanguageCode | undefined
	onChange: (lang: LanguageCode) => void
	className?: string
	disabled?: boolean
	wrap?: boolean
}

function LanguageSwitch(props: LanguageSwitchProps) {
	const { languages, currentLang, onChange, className, disabled, wrap } = props

	return (
		<div className={cn('language-switch', className, wrap && 'language-switch--wrap')}>
			{languages.map((lang) => {
				return (
					<BaseButton
						current={lang === currentLang}
						aria-pressed={lang === currentLang}
						disabled={disabled}
						extraClass={cn('language-switch__button')}
						onClick={() => onChange(lang)}
						key={lang}
					>
						{lang}
					</BaseButton>
				)
			})}
		</div>
	)
}

export default LanguageSwitch
