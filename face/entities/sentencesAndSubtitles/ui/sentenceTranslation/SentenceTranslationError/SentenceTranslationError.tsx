import { useMediaStoreContext } from '@/entities/media/store/MediaStoreContext'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import './SentenceTranslationError.scss'

type SentenceTranslationErrorProps = {
	sentenceId: number
	error: null | string
}

function SentenceTranslationError(props: SentenceTranslationErrorProps) {
	const { sentenceId, error } = props
	const mediaStore = useMediaStoreContext()

	if (!error) {
		return null
	}

	function handleRetry() {
		mediaStore.getState().retrySentenceTranslation(sentenceId)
	}

	return (
		<div className='sentence-translation-error'>
			<div className='sentence-translation-error__message'>
				<StatusMessage type='error' text={error} />
			</div>
			<Button onClick={handleRetry} type='button' size='small' theme='plain'>
				Retry
			</Button>
		</div>
	)
}

export default SentenceTranslationError
