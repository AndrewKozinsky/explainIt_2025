'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import DetailsBlock from '@/entities/detailsBlock/ui/base/DetailsBlock/DetailsBlock'
import MediaDialogContent from '@/entities/detailsBlock/ui/mediaSpecific/MediaDialogContent/MediaDialogContent'
import MediaDictionaryContent from '@/entities/detailsBlock/ui/mediaSpecific/MediaDictionaryContent/MediaDictionaryContent'
import MediaPhrasesContent from '@/entities/detailsBlock/ui/mediaSpecific/MediaPhrasesContent/MediaPhrasesContent'
import { useMediaTranslations } from '@/entities/media/model/useMediaTranslations'
import { MediaStoreProvider } from '@/entities/media/store/MediaStoreContext'
import VideoControls from '@/entities/videoControls/VideoControls/VideoControls'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageColumns } from '@/shared/ui/pageRelated/PageColumns/PageColumns'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import { PageHeader } from '@/shared/ui/pageRelated/PageHeader/PageHeader'
import SeparatedStack from '@/shared/ui/SeparatedStack/SeparatedStack'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import ViewportSyncedHeight from '@/shared/ui/ViewportSyncedHeight/ViewportSyncedHeight'
import { pageUrls } from '@/shared/utils/pageUrls'
import RecommendedVideos from '@/widgets/video/RecommendedVideos/RecommendedVideos'
import { getHeader } from './fn/getHeader'
import { setupDeps } from './fn/setupDeps'
import { usePollVideoSubtitlesStatus } from './fn/usePollVideoSubtitlesStatus'
import { useVideoControls } from './fn/useVideoControls'
import { useVideoData } from './fn/useVideoData'
import VideoClientWrapper from './VideoClientWrapper'

type VideoRootProps = {
	videoId: string
}

function VideoPage(props: VideoRootProps) {
	const [{ useMediaStore }] = useState(setupDeps)
	const tMedia = useTranslations('mediaUi')
	const { videoId } = props
	const t = useTranslations('pageUrls')

	const { video, refetch, error } = useVideoData(videoId)

	const { selectedSentenceId, selectedWordId } = useMediaStore()

	const polledSubtitlesStatus = usePollVideoSubtitlesStatus(video?.id, video?.subtitlesStatus, refetch)

	useMediaTranslations({
		videoName: video?.name,
		languageCode: video?.languageCode,
		sentences: video?.plainSentences,
		selectedSentenceId,
		selectedWordId,
		mediaStore: useMediaStore,
	})

	const videoControls = useVideoControls()

	if (error) {
		return <StatusMessage type='error' text={error} />
	}

	if (!video) {
		return null
	}

	const { header } = getHeader(video)

	return (
		<MediaStoreProvider store={useMediaStore}>
			<PageContentWrapper>
				<BreadCrumbs items={[{ name: t(pageUrls.videos.nameKey), path: pageUrls.videos.path }]} />
				<PageHeader header={header} />
				<PageColumns
					leftBlock={
						<VideoClientWrapper
							contentType={video.contentType}
							plainSentences={video.plainSentences}
							subtitles={video.subtitles}
							fileUrl={video.fileUrl ?? ''}
							youTubeVideoId={video.youtubeVideoId ?? ''}
							videoId={video.id}
							ratio={video.ratio}
							subtitlesStatus={polledSubtitlesStatus ?? video.subtitlesStatus}
							subtitlesErrorCode={video.subtitlesErrorCode}
							durationSeconds={video.durationSeconds}
						/>
					}
					rightBlock={
						<ViewportSyncedHeight gapTop={10} gapBottom={10}>
							<SeparatedStack>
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
										{
											id: 'ai_dialog',
											label: tMedia('dialogue'),
											ariaLabel: tMedia('dialogue'),
											content: <MediaDialogContent />,
										},
									]}
								/>
								<VideoControls {...videoControls} />
							</SeparatedStack>
						</ViewportSyncedHeight>
					}
					footer={video.youtubeVideoId && <RecommendedVideos videoId={videoId} />}
				/>
			</PageContentWrapper>
		</MediaStoreProvider>
	)
}

export default VideoPage
