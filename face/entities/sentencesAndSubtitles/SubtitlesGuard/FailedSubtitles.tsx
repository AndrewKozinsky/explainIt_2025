import StatusBlock from '@/shared/ui/StatusBlock/StatusBlock'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'

type FailedSubtitlesProps = {
	errorCode: null | string
}

export function FailedSubtitles(props: FailedSubtitlesProps) {
	const { errorCode = 'Ошибка при генерации субтитров' } = props

	return (
		<StatusBlock type='error'>
			<StatusMessage type='error' text={errorCode} />
		</StatusBlock>
	)
}
