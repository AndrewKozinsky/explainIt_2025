import { useTranslations } from 'next-intl'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import { getSubtitlesGenerationTime } from './fn/getSubtitlesGenerationTime'

type ProcessedSubtitlesProps = {
	durationSeconds: number
}

export function ProcessedSubtitles(props: ProcessedSubtitlesProps) {
	const tStatus = useTranslations('statusMessages')
	const { durationSeconds } = props

	const subtitlesGenerationTime = getSubtitlesGenerationTime(durationSeconds)

	return (
		<StatusMessage
			type='info'
			text={
				<div className='subtitles-status-router'>
					<div className='subtitles-status-router__info-top'>
						<p className='subtitles-status-router__info-top-left'>{tStatus('subtitlesPreparing')}</p>
						<p>≈{subtitlesGenerationTime}</p>
					</div>
					<div className='subtitles-status-router__info-divider' />
					<p className='subtitles-status-router__info-bottom'>{tStatus('subtitlesAutomatically')}</p>
				</div>
			}
		/>
	)
}
