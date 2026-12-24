'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { bookConfig } from '@/entities/book/lib/bookConfig'
import { useMediaTranslations } from '@/entities/media/model/useMediaTranslations'
import { createBaseMediaStore } from '@/entities/media/store/createBaseMediaStore'
import { MediaStoreProvider } from '@/entities/media/store/MediaStoreContext'
import MediaNavigation from '@/entities/media/ui/MediaNavigation/MediaNavigation'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import { PageHeader } from '@/shared/ui/pageRelated/PageHeader/PageHeader'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import { pageUrls } from '@/shared/utils/pageUrls'
import ChapterColumns from '@/widgets/chapter/ChapterColumns'
import { getChapterBreadCrumbsConfig } from './fn/getChapterBreadCrumbsItems'
import { getHeaderAndSubHeader } from './fn/getHeaderAndSubHeader'
import { getMediaNavigationData } from './fn/getMediaNavigationData'
import { useChapterData } from './fn/useChapterData'

type ChapterRootProps = {
	chapterId: number | string
	bookId: number | string
}

function ChapterPage(props: ChapterRootProps) {
	const [useMediaStore] = useState(createBaseMediaStore)
	const { chapterId, bookId } = props
	const t = useTranslations('pageUrls')
	const tStatus = useTranslations('statusMessages')

	const { book, chapter, loading, bookError, chapterError } = useChapterData(Number(bookId), Number(chapterId))

	const selectedSentenceId = useMediaStore((state) => state.selectedSentenceId)
	const selectedWordId = useMediaStore((state) => state.selectedWordId)

	useMediaTranslations({
		bookName: book?.name,
		bookAuthor: book?.author,
		languageCode: book?.languageCode,
		sentences: chapter?.sentences,
		selectedSentenceId,
		selectedWordId,
		mediaStore: useMediaStore,
	})

	if (loading) {
		return null
	}

	if (bookError) {
		return <StatusMessage type='error' text={bookError} />
	}

	if (!book) {
		return <StatusMessage type='error' text={tStatus('bookNotFound')} />
	}

	if (chapterError) {
		return <StatusMessage type='error' text={chapterError} />
	}

	if (!chapter) {
		return <StatusMessage type='error' text={tStatus('chapterNotFound')} />
	}

	const { header, subHeader } = getHeaderAndSubHeader(chapter)

	const breadCrumbsConfig = getChapterBreadCrumbsConfig({
		bookId: bookId.toString(),
		bookName: book.name ?? bookConfig.emptyBookName,
		booksPageName: t(pageUrls.books.nameKey),
	})

	return (
		<MediaStoreProvider store={useMediaStore}>
			<PageContentWrapper>
				<BreadCrumbs items={breadCrumbsConfig} />
				<PageHeader header={header} subHeader={subHeader} />
				<ChapterColumns
					languageCode={book.languageCode}
					sentences={chapter.sentences ?? []}
					footer={<MediaNavigation {...getMediaNavigationData(book, chapter)} />}
				/>
			</PageContentWrapper>
		</MediaStoreProvider>
	)
}

export default ChapterPage
