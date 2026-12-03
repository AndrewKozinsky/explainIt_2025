import { useTranslations } from 'next-intl'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'

type YouWillLosePhrasesWarningProps = {
	hasOriginalContent: boolean
}

function YouWillLosePhrasesWarning(props: YouWillLosePhrasesWarningProps) {
	const tStatus = useTranslations('statusMessages')
	const { hasOriginalContent } = props

	if (!hasOriginalContent) return null

	return <StatusMessage type='warning' text={tStatus('chapterTranslationsLost')} />
}

export default YouWillLosePhrasesWarning
