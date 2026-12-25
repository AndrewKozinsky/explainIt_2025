import { useTranslations } from 'next-intl'
import type { LessonTranslation } from '@/shared/api/generated/models'
import BaseButton from '@/shared/ui/formRelated/buttons/BaseButton/BaseButton'
import StyledMarkdown from '@/shared/ui/StyledMarkdown/StyledMarkdown'
import './ExerciseFeedback.scss'

type Props = {
	result?: LessonTranslation
	translations: LessonTranslation[]
	showAnswers?: boolean
	onSwitch: (value: boolean) => void
}

export default function ExerciseFeedback({ result, translations, showAnswers, onSwitch }: Props) {
	const t = useTranslations('exercises')

	const variants = translations.filter((item) => item.verdict === 'correct' && item.text !== result?.text)
	const explanation = result?.explanation

	return (
		<div className='exercise-feedback'>
			{result && (
				<p className={`exercise-feedback__grade exercise-feedback__grade--${result.verdict}`}>
					{t(result.verdict)}
				</p>
			)}
			{explanation ? (
				<div className='exercise-feedback__tabs'>
					{(['analysis', 'variants'] as const).map((tab) => {
						const answers = tab === 'variants'
						return (
							<BaseButton
								key={tab}
								theme='plain'
								extraClass='exercise-feedback__tab'
								aria-pressed={answers === !!showAnswers}
								onClick={() => onSwitch(answers)}
							>
								{t(tab)}
							</BaseButton>
						)
					})}
				</div>
			) : (
				variants.length > 0 && (
					<p className='exercise-feedback__label'>
						{t(result?.verdict === 'correct' ? 'other' : 'variants')}
					</p>
				)
			)}
			{explanation && !showAnswers ? (
				<StyledMarkdown content={explanation} />
			) : (
				<ul className='exercise-feedback__variants'>
					{variants.map((item) => (
						<li key={item.text}>{item.text}</li>
					))}
				</ul>
			)}
		</div>
	)
}
