'use client'

import { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import Select from '@/shared/ui/formRelated/Select/Select'
import { getLocalizedLanguageName, languageKeys } from '@/shared/utils/languages'
import { useLearningLanguage } from '@/shared/utils/useLearningLanguage'
import { books } from './books'
import './BookRecommendations.scss'

export default function BookRecommendations() {
	const t = useTranslations('mainPageFaq.recommendations')
	const locale = useLocale()
	const { language } = useLearningLanguage()
	const [selected, setSelected] = useState(language)

	return (
		<div className='book-recommendations'>
			<p>{t('intro')}</p>
			<Select
				options={languageKeys.map((value) => ({ value, label: getLocalizedLanguageName(value, locale) }))}
				selectProps={{
					'aria-label': t('language'),
					value: selected,
					onChange: (event) => {
						const code = languageKeys.find((key) => key === event.target.value)
						if (code) setSelected(code)
					},
				}}
			/>
			<ul className='book-recommendations__list' aria-live='polite'>
				{books[selected].map(({ id, title, author, level }) => (
					<li key={id}>
						<div className='book-recommendations__heading'>
							<span className='book-recommendations__title' lang={selected}>
								{title}
							</span>
							<span className='book-recommendations__level'>{level}</span>
						</div>
						<p className='book-recommendations__author' lang={selected}>
							{author}
						</p>
						<p>{t(`descriptions.${id}`)}</p>
					</li>
				))}
			</ul>
		</div>
	)
}
