import { useTranslations } from 'next-intl'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'

export function IdleSubtitles() {
	const tStatus = useTranslations('statusMessages')
	return <StatusMessage type='info' text={tStatus('subtitlesNotStarted')} />
}
