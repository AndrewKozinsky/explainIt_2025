import ContentInlineMarkdown from '../ContentInlineMarkdown/ContentInlineMarkdown'
import './ContentCorrection.scss'

export type ContentCorrectionProps = { incorrect: string; correct: string }

export default function ContentCorrection({ incorrect, correct }: ContentCorrectionProps) {
	return (
		<div className='content-correction'>
			<span>
				<span className='content-correction__mark'>✕</span>
				<ContentInlineMarkdown>{incorrect}</ContentInlineMarkdown>
			</span>
			<span>
				<span className='content-correction__mark'>✓</span>
				<ContentInlineMarkdown>{correct}</ContentInlineMarkdown>
			</span>
		</div>
	)
}
