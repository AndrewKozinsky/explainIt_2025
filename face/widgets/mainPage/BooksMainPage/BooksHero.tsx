import { useTranslations } from 'next-intl'
import BaseButton from '@/shared/ui/formRelated/buttons/BaseButton/BaseButton'
import { pageUrls } from '@/shared/utils/pageUrls'
import './BooksHero.scss'

export default function BooksHero() {
	const t = useTranslations('mainPageBooksHero')

	return (
		<section className='books-hero'>
			<svg
				className='books-hero__icon'
				viewBox='0 0 73 62'
				fill='none'
				stroke='currentColor'
				strokeWidth='2.55'
				strokeLinejoin='round'
				aria-hidden='true'
			>
				<path d='M36.5 9C28 1.7 11 1.7 2.5 9V58.5Q19.5 50.25 36.5 58.5Q53.5 50.25 70.5 58.5V9C62 1.7 45 1.7 36.5 9V58.5' />
			</svg>
			<h1 className='books-hero__title'>
				<span>{t('intro')}</span>
				{t('title')}
			</h1>
			<p className='books-hero__text'>{t('text')}</p>
			<BaseButton theme='accent' href={pageUrls.books.path} extraClass='books-hero__button'>
				{t('button')}
			</BaseButton>
			<p>{t('note')}</p>
		</section>
	)
}
