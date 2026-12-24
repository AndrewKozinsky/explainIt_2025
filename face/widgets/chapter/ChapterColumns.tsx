'use client'

import type { ReactNode } from 'react'
import { useTranslations } from 'next-intl'
import DetailsBlock from '@/entities/detailsBlock/ui/base/DetailsBlock/DetailsBlock'
import MediaDictionaryContent from '@/entities/detailsBlock/ui/mediaSpecific/MediaDictionaryContent/MediaDictionaryContent'
import MediaPhrasesContent from '@/entities/detailsBlock/ui/mediaSpecific/MediaPhrasesContent/MediaPhrasesContent'
import type { SentenceModel } from '@/entities/media/repository/SentenceTypes'
import { useMediaStoreContext } from '@/entities/media/store/MediaStoreContext'
import Sentences from '@/entities/sentencesAndSubtitles/ui/Sentences/Sentences'
import { PageColumns } from '@/shared/ui/pageRelated/PageColumns/PageColumns'
import ViewportSyncedHeight from '@/shared/ui/ViewportSyncedHeight/ViewportSyncedHeight'
import type { LanguageCode } from '@/shared/utils/languages'

type ChapterColumnsProps = {
	languageCode: LanguageCode
	sentences: SentenceModel[]
	footer?: ReactNode
}

export default function ChapterColumns({ languageCode, sentences, footer }: ChapterColumnsProps) {
	const tMedia = useTranslations('mediaUi')
	const useMediaStore = useMediaStoreContext()
	const selectedSentenceId = useMediaStore((state) => state.selectedSentenceId)
	const selectedWordId = useMediaStore((state) => state.selectedWordId)
	const selectWord = useMediaStore((state) => state.selectWord)

	return (
		<PageColumns
			leftBlock={
				<Sentences
					languageCode={languageCode}
					sentences={sentences}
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
			footer={footer}
		/>
	)
}
