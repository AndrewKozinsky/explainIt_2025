import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'

type FailedSubtitlesProps = {
	errorCode: null | string
}

export function FailedSubtitles(props: FailedSubtitlesProps) {
	const { errorCode = 'Ошибка при генерации субтитров' } = props

	return <StatusMessage type='error' text={errorCode} />
}
