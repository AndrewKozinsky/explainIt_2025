import { useTranslations } from 'next-intl'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'

type FailedSubtitlesProps = {
	errorCode: null | string
}

export function FailedSubtitles(props: FailedSubtitlesProps) {
	const tStatus = useTranslations('statusMessages')
	const { errorCode = tStatus('subtitlesError') } = props

	return <StatusMessage type='error' text={errorCode} />
}
