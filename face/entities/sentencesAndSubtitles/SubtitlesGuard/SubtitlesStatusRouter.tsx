import { useTranslations } from 'next-intl'
import { SubtitlesStatusModelType } from '@/entities/video/repository/VideosRepository'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import { FailedSubtitles } from './FailedSubtitles'
import { IdleSubtitles } from './IdleSubtitles'
import { ProcessedSubtitles } from './ProcessedSubtitles'
import './SubtitlesStatusRouter.scss'

type SubtitlesGuardProps = {
	children: React.ReactElement
	subtitlesStatus: SubtitlesStatusModelType
	subtitlesErrorCode: null | string
	durationSeconds: number
}

function SubtitlesStatusRouter(props: SubtitlesGuardProps) {
	const tStatus = useTranslations('statusMessages')
	const { children, subtitlesStatus, subtitlesErrorCode, durationSeconds } = props

	if (subtitlesStatus === 'idle') {
		return <IdleSubtitles />
	}

	if (subtitlesStatus === 'pending') {
		return <StatusMessage type='info' text={tStatus('subtitlesQueued')} />
	}

	if (subtitlesStatus === 'processing') {
		return <ProcessedSubtitles durationSeconds={durationSeconds} />
	}

	if (subtitlesStatus === 'failed') {
		return <FailedSubtitles errorCode={subtitlesErrorCode} />
	}

	return <div>{children}</div>
}

export default SubtitlesStatusRouter
