import { getTranslations } from 'next-intl/server'
import { videosService } from '@/entities/video/VideosService'
import MediaPageContentWrapper from '@/shared/ui/media/MediaPageContentWrapper/MediaPageContentWrapper'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import { pageUrls } from '@/shared/utils/pageUrls'
import PrivateVideo from '@/widgets/privateVideo/PrivateVideo/PrivateVideo'
import { getHeaderAndSubHeader } from './fn/getHeaderAndSubHeader'

type VideoDetailsPageProps = {
	videoId: number | string
}

export default async function VideoDetailsPage({ videoId }: VideoDetailsPageProps) {
	const t = await getTranslations('pageUrls')
	const tStatus = await getTranslations('statusMessages')
	const { error, data: video } = await videosService.getVideo(videoId)

	if (error) {
		return <StatusMessage type='error' text={error} />
	}

	if (!video) {
		return <StatusMessage type='error' text={tStatus('videoNotFound')} />
	}

	const { header } = getHeaderAndSubHeader(video)

	return (
		<MediaPageContentWrapper
			breadCrumbs={<BreadCrumbs items={[{ name: t(pageUrls.videos.nameKey), path: pageUrls.videos.path }]} />}
			header={header}
		>
			<PrivateVideo video={video} />
		</MediaPageContentWrapper>
	)
}
