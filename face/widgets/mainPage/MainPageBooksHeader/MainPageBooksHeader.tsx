'use client'

import { useTranslations } from 'next-intl'
import BaseButton from '@/shared/ui/formRelated/buttons/BaseButton/BaseButton'
import { useAddBookButton } from '@/widgets/book/lib/useAddBookButton'
import './MainPageBooksHeader.scss'

export default function MainPageBooksHeader() {
	const t = useTranslations('mainPageBooksHeader')
	const addBookButton = useAddBookButton()

	return (
		<section className='main-page-books-header'>
			<svg
				className='main-page-books-header__icon'
				viewBox='0 0 73 62'
				fill='none'
				stroke='currentColor'
				strokeWidth='2.55'
				strokeLinejoin='round'
				aria-hidden='true'
			>
				<path d='M36.5 9C28 1.7 11 1.7 2.5 9V58.5Q19.5 50.25 36.5 58.5Q53.5 50.25 70.5 58.5V9C62 1.7 45 1.7 36.5 9V58.5' />
			</svg>
			<h1 className='main-page-books-header__title'>
				<span>{t('intro')}</span>
				{t('title')}
			</h1>
			<p className='main-page-books-header__text'>{t('text')}</p>
			<BaseButton theme='accent' {...addBookButton} extraClass='main-page-books-header__button'>
				{t('button')}
			</BaseButton>
			<p>{t('note')}</p>
		</section>
	)
}
