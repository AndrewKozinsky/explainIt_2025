import { useQuery } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { languageQueries } from '@/entities/languages/LanguagesQueryFacade'
import LanguageSwitch from '@/shared/ui/LanguageSwitch/LanguageSwitch'
import { type LanguageCode, languageKeys } from '@/shared/utils/languages'

type MediaLanguageFieldProps = {
	value?: string | null
	onChange: (code: LanguageCode) => void
	disabled: boolean
}

export default function MediaLanguageField({ value, onChange, disabled }: MediaLanguageFieldProps) {
	const tMedia = useTranslations('mediaUi')
	const { data: languages } = useQuery(languageQueries.getLanguages())

	const codes = (languages ?? [])
		.map((lang) => lang.code)
		.filter((code): code is LanguageCode => code !== 'ru' && languageKeys.some((key) => key === code))

	const currentLang = codes.find((code) => code === value)

	return (
		<LanguageSwitch
			label={tMedia('language')}
			languages={codes}
			currentLang={currentLang}
			onChange={onChange}
			disabled={disabled}
		/>
	)
}
