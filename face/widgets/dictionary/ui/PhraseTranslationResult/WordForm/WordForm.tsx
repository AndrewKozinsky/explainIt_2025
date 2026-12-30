import { Fragment } from 'react'
import type { LanguageCode } from '@/shared/utils/languages'
import { getWordFormVariants } from './fn/getWordFormVariants'
import './WordForm.scss'

type WordFormProps = {
	/** Форма из справочника; варианты разделены косой чертой: learned/learnt */
	form: string
	lookedUpForm: string
	languageCode: LanguageCode
}

/**
 * Одна форма слова. Искомый вариант выделяется акцентным цветом;
 * у brought это и вторая, и третья форма, потому что без контекста их не различить.
 */
function WordForm(props: WordFormProps) {
	const { form, lookedUpForm, languageCode } = props
	const variants = getWordFormVariants(form, lookedUpForm, languageCode)

	return (
		<span className='word-form'>
			{variants.map(({ variant, isCurrent }, variantIndex) => (
				<Fragment key={variant}>
					{variantIndex > 0 && ' / '}
					<span
						className={isCurrent ? 'word-form__variant word-form__variant--current' : 'word-form__variant'}
					>
						{variant}
					</span>
				</Fragment>
			))}
		</span>
	)
}

export default WordForm
