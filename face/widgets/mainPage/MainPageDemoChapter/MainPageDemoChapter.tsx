'use client'

import { useId, useMemo } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import Select from '@/shared/ui/formRelated/Select/Select'
import { getLocalizedLanguageName } from '@/shared/utils/languages'
import { useLanguagesToLearn } from '@/shared/utils/useLanguagesToLearn'
import { useLearningLanguage } from '@/shared/utils/useLearningLanguage'
import PreparedChapter from '@/widgets/chapter/PreparedChapter'
import { getDemoChapter } from './getDemoChapter'
import './MainPageDemoChapter.scss'

export default function MainPageDemoChapter() {
	const locale = useLocale()
	const t = useTranslations('mainPageDemoChapter')
	const selectId = useId()
	const languages = useLanguagesToLearn()
	const { language, changeLanguage } = useLearningLanguage()
	const chapter = useMemo(() => getDemoChapter(locale, language), [locale, language])

	return (
		<section className='main-page-demo-chapter'>
			<div className='main-page-demo-chapter__top'>
				<h2>{t('header')}</h2>
				<div className='main-page-demo-chapter__language'>
					<label htmlFor={selectId}>{t('language')}:</label>
					<Select
						size='small'
						options={languages.map((value) => ({ value, label: getLocalizedLanguageName(value, locale) }))}
						selectProps={{
							id: selectId,
							value: language,
							onChange: (event) => {
								const next = languages.find((code) => code === event.target.value)
								if (next) changeLanguage(next)
							},
						}}
					/>
				</div>
			</div>
			<PreparedChapter key={locale + language} chapter={chapter} />
		</section>
	)
}
