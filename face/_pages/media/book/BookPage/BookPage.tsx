import { getTranslations } from 'next-intl/server'
import { booksService } from '@/entities/book/BooksService'
import MediaPageContentWrapper from '@/shared/ui/media/MediaPageContentWrapper/MediaPageContentWrapper'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import { pageUrls } from '@/shared/utils/pageUrls'
import PrivateBook from '@/widgets/privateBook/ui/PrivateBook/PrivateBook'
import PublicBook from '@/widgets/PublicBook/PublicBook'
import { getHeaderAndSubHeader } from './fn/getHeaderAndSubHeader'
import '../../../../widgets/PublicBook/PublicBook.scss'

type Props = {
	bookId: string
}

export default async function BookPage({ bookId }: Props) {
	const t = await getTranslations('pageUrls')
	const tStatus = await getTranslations('statusMessages')
	const { error, data: book } = await booksService.getBook(Number(bookId))

	if (error) {
		return <StatusMessage type='error' text={error} />
	}

	if (!book) {
		return <StatusMessage type='error' text={tStatus('bookNotFound')} />
	}

	const { header, subHeader } = getHeaderAndSubHeader(book)

	return (
		<MediaPageContentWrapper
			breadCrumbs={<BreadCrumbs items={[{ name: t(pageUrls.books.nameKey), path: pageUrls.books.path }]} />}
			header={header}
			subHeader={subHeader}
		>
			<PublicBook book={book} />
			<PrivateBook book={book} />
		</MediaPageContentWrapper>
	)
}
