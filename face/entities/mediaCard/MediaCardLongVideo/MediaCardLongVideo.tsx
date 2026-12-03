import { useTranslations } from 'next-intl'
import { HideIcon } from '@/shared/ui/icons/common/HideIcon'
import './MediaCardLongVideo.scss'

type MediaCardProps = {
	title?: null | string
	duration?: null | string
}

function MediaCardLongVideo(props: MediaCardProps) {
	const tMedia = useTranslations('mediaUi')
	const { title, duration } = props

	return (
		<div className='media-card-button-long-video'>
			<div className='media-card-button-long-video__cover'>
				<HideIcon />
				<p>{tMedia('longVideo')}</p>
				<div className='media-card-button-long-video__cover-shelf'>
					<span className='media-card-button-long-video__brick'>{duration}</span>
				</div>
			</div>
			<div className='media-card-button-long-video__text-wrapper'>
				{<p className='media-card-button-long-video__title'>{title}</p>}
			</div>
		</div>
	)
}

export default MediaCardLongVideo
