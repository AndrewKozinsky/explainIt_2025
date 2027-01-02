import cn from 'classnames'
import { useTranslations } from 'next-intl'
import { useMediaStoreContext } from '@/entities/media/store/MediaStoreContext'
import type { SentencePhraseType } from '@/entities/media/store/translationTypes'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import Spinner from '@/shared/ui/Spinner/Spinner'
import SentencePhraseContent from '../SentencePhraseContent/SentencePhraseContent'
import SentencePhraseError from '../SentencePhraseError/SentencePhraseError'
import SentencePhraseLoading from '../SentencePhraseLoading/SentencePhraseLoading'
import './SentencePhrase.scss'

type SentencePhraseProps = {
	phraseAnalysis: SentencePhraseType
	sentenceId: number
	extraClass?: string
	languageCode: string
}

function SentencePhrase(props: SentencePhraseProps) {
	const { phraseAnalysis, sentenceId, extraClass, languageCode } = props

	const store = useMediaStoreContext()
	const t = useTranslations('mediaUi')

	function retryExamples() {
		store.getState().patchPhraseTranslation({
			sentenceId,
			phraseId: phraseAnalysis.randomGeneratedPhraseId,
			patch: { examplesError: false },
		})
	}

	return (
		<div className={cn('sentence-phrase', extraClass)}>
			<SentencePhraseLoading phraseAnalysis={phraseAnalysis} />
			<SentencePhraseError phraseAnalysis={phraseAnalysis} sentenceId={sentenceId} />
			<SentencePhraseContent phraseAnalysis={phraseAnalysis} languageCode={languageCode} />
			{phraseAnalysis.examplesLoading && <Spinner size='extra-small' />}
			{phraseAnalysis.examplesError && (
				<Button type='button' theme='outline' size='small' onClick={retryExamples}>
					{t('retryExamples')}
				</Button>
			)}
		</div>
	)
}

export default SentencePhrase
