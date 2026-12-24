'use client'

import { useTranslations } from 'next-intl'
import { bookConfig } from '@/entities/book/lib/bookConfig'
import DetailsBlock from '@/entities/detailsBlock/ui/base/DetailsBlock/DetailsBlock'
import MediaDictionaryContent from '@/entities/detailsBlock/ui/mediaSpecific/MediaDictionaryContent/MediaDictionaryContent'
import MediaPhrasesContent from '@/entities/detailsBlock/ui/mediaSpecific/MediaPhrasesContent/MediaPhrasesContent'
import { useMediaTranslations } from '@/entities/media/model/useMediaTranslations'
import { MediaStoreProvider } from '@/entities/media/store/MediaStoreContext'
import MediaNavigation from '@/entities/media/ui/MediaNavigation/MediaNavigation'
import Sentences from '@/entities/sentencesAndSubtitles/ui/Sentences/Sentences'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageColumns } from '@/shared/ui/pageRelated/PageColumns/PageColumns'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import { PageHeader } from '@/shared/ui/pageRelated/PageHeader/PageHeader'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import ViewportSyncedHeight from '@/shared/ui/ViewportSyncedHeight/ViewportSyncedHeight'
import { pageUrls } from '@/shared/utils/pageUrls'
import { getChapterBreadCrumbsConfig } from './fn/getChapterBreadCrumbsItems'
import { getHeaderAndSubHeader } from './fn/getHeaderAndSubHeader'
import { getMediaNavigationData } from './fn/getMediaNavigationData'
import { setupDeps } from './fn/setupDeps'
import { useChapterData } from './fn/useChapterData'

const { useMediaStore } = setupDeps()

type ChapterRootProps = {
	chapterId: number | string
	bookId: number | string
}

function ChapterPage(props: ChapterRootProps) {
	const tMedia = useTranslations('mediaUi')
	const { chapterId, bookId } = props
	const t = useTranslations('pageUrls')
	const tStatus = useTranslations('statusMessages')

	const { book, chapter, loading, bookError, chapterError } = useChapterData(Number(bookId), Number(chapterId))

	const { selectedSentenceId, selectedWordId, selectWord } = useMediaStore()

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
				<PageColumns
					leftBlock={
						<Sentences
							languageCode={book.languageCode}
							sentences={chapter.sentences ?? []}
							selectedSentenceId={selectedSentenceId}
							selectedWordId={selectedWordId}
							selectWord={selectWord}
						/>
					}
					rightBlock={
						<ViewportSyncedHeight gapTop={10} gapBottom={10}>
							<DetailsBlock
								tabs={[
									{
										id: 'dictionary',
										label: tMedia('dictionary'),
										ariaLabel: tMedia('dictionary'),
										content: <MediaDictionaryContent />,
									},
									{
										id: 'words',
										label: tMedia('phrases'),
										ariaLabel: tMedia('phrases'),
										content: <MediaPhrasesContent />,
									},
								]}
							/>
						</ViewportSyncedHeight>
					}
					footer={<MediaNavigation {...getMediaNavigationData(book, chapter)} />}
				/>
			</PageContentWrapper>
		</MediaStoreProvider>
	)
}

export default ChapterPage
