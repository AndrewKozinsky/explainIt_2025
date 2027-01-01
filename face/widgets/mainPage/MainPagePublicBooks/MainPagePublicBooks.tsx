'use client'

import { useQuery } from '@tanstack/react-query'
import { useLocale, useTranslations } from 'next-intl'
import { booksQueries } from '@/entities/book/BooksQueryFacade'
import { Link } from '@/i18n/routing'
import { languageKeys } from '@/shared/utils/languages'
import { pageUrls } from '@/shared/utils/pageUrls'
import './MainPagePublicBooks.scss'

export default function MainPagePublicBooks() {
	const t = useTranslations('mainPagePublicBooks')
	const locale = useLocale()

	const { data } = useQuery(booksQueries.getBooks(locale))

	const publicBooks = data?.public ?? []
	const books = languageKeys
		.filter((code) => code !== locale)
		.flatMap((code) => publicBooks.filter((book) => book.languageCode === code))

	if (!books.length) {
		return null
	}

	return (
		<section className='main-page-public-books'>
			<h2 className='main-page-public-books__header'>{t('header')}</h2>
			<ul className='main-page-public-books__grid'>
				{books.map((book) => {
					const urls = pageUrls.books.book(book.id)
					const firstChapter = book.chapters[0]
					const href = firstChapter ? urls.chapter(firstChapter.id).path : urls.path

					return (
						<li key={book.id}>
							<Link className='main-page-public-books__link' href={href} prefetch={false}>
								<div className='main-page-public-books__cover'>
									{book.coverUrl && (
										<img
											className='main-page-public-books__image'
											src={book.coverUrl}
											loading='lazy'
											alt=''
										/>
									)}
								</div>
								<p className='main-page-public-books__author'>
									{book.author}
									<span className='main-page-public-books__language'>{book.languageCode}</span>
								</p>
								{book.name?.trim() && <h3 className='main-page-public-books__title'>{book.name}</h3>}
							</Link>
						</li>
					)
				})}
			</ul>
		</section>
	)
}
