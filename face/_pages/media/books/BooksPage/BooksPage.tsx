'use client'

import { useQuery } from '@tanstack/react-query'
import { useLocale, useTranslations } from 'next-intl'
import { booksQueries } from '@/entities/book/BooksQueryFacade'
import MediaPageContentTabs from '@/shared/ui/media/MediaPageContentTabs/MediaPageContentTabs'
import MediaPageContentWrapper from '@/shared/ui/media/MediaPageContentWrapper/MediaPageContentWrapper'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { pageUrls } from '@/shared/utils/pageUrls'
import { PrivateBooksListWithAdd } from '@/widgets/book/ui/PrivateBooksListWithAdd/PrivateBooksListWithAdd'
import PublicBooksList from '@/widgets/book/ui/PublicBooksList/PublicBooksList'
import { useBooksPageTabs } from './fn/useBooksPageTabs'

export default function BooksPage() {
	const tMedia = useTranslations('mediaUi')
	const t = useTranslations('pageUrls')
	const locale = useLocale()

	const { data: allBooks } = useQuery(booksQueries.getBooks(locale))

	const { defaultTab, onTabChange } = useBooksPageTabs()

	return (
		<MediaPageContentWrapper breadCrumbs={<BreadCrumbs items={[]} />} header={t(pageUrls.books.nameKey)}>
			<MediaPageContentTabs
				tabs={[
					{
						key: 'library',
						label: tMedia('library'),
						content: <PublicBooksList books={allBooks?.public ?? []} />,
					},
					{
						key: 'private',
						label: tMedia('myBooks'),
						content: <PrivateBooksListWithAdd books={allBooks?.private ?? []} />,
					},
				]}
				defaultTab={defaultTab}
				onTabChange={onTabChange}
			/>
		</MediaPageContentWrapper>
	)
}
