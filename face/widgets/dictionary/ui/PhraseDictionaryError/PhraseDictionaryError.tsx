import { useTranslations } from 'next-intl'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import { usePhraseDictionaryStore } from '@/widgets/dictionary/ui/phraseDictionaryStore'
import './PhraseDictionaryError.scss'

function PhraseDictionaryError() {
	const t = useTranslations('dictionary')
	const status = usePhraseDictionaryStore((s) => s.status)
	const error = usePhraseDictionaryStore((s) => s.error)

	if (status !== 'error') {
		return null
	}

	function handleRetry() {
		usePhraseDictionaryStore.getState().triggerRetry()
	}

	return (
		<div className='phrase-dictionary-error'>
			<div className='phrase-dictionary-error__message'>
				<StatusMessage type='error' text={error ?? t('loadError')} />
			</div>
			<Button type='button' size='small' theme='outline' onClick={handleRetry}>
				{t('retry')}
			</Button>
		</div>
	)
}

export default PhraseDictionaryError
