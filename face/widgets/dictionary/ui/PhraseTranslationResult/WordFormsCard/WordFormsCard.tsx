import { ActionIcon } from '@/shared/ui/icons/buttonIcons/standard/ActionIcon'
import WordForm from '../WordForm/WordForm'
import { useWordFormsCard, type WordFormsCardProps } from './fn/useWordFormsCard'
import './WordFormsCard.scss'

/** Формы слова: подпись вида и формы через стрелки. */
function WordFormsCard(props: WordFormsCardProps) {
	const { kindLabel, forms, lookedUpForm } = useWordFormsCard(props)

	return (
		<div className='translation-word-forms'>
			<p className='translation-word-forms__label'>{kindLabel}</p>
			<p className='translation-word-forms__forms'>
				{forms.map(({ form, label }, formIndex) => (
					<span key={formIndex} className='translation-word-forms__part'>
						{formIndex > 0 && <ActionIcon extraClass='translation-word-forms__arrow' />}
						<span className='translation-word-forms__item'>
							<WordForm form={form} lookedUpForm={lookedUpForm} languageCode={props.languageCode} />
							{label && <span className='translation-word-forms__item-label'>{label}</span>}
						</span>
					</span>
				))}
			</p>
		</div>
	)
}

export default WordFormsCard
