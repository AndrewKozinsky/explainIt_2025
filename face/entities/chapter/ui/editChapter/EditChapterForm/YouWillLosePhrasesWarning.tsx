import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'

type YouWillLosePhrasesWarningProps = {
	hasOriginalContent: boolean
}

function YouWillLosePhrasesWarning(props: YouWillLosePhrasesWarningProps) {
	const { hasOriginalContent } = props

	if (!hasOriginalContent) return null

	return <StatusMessage type='warning' text='При обновлении текста главы все переводы будут потеряны.' />
}

export default YouWillLosePhrasesWarning
