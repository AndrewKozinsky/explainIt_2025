import ContentInline from '../ContentInline/ContentInline'
import './ContentCorrection.scss'

export type ContentCorrectionProps = { incorrect: string; correct: string }

export default function ContentCorrection({ incorrect, correct }: ContentCorrectionProps) {
	return (
		<div className='content-correction'>
			<span>
				<span className='content-correction__mark'>✕</span>
				<ContentInline>{incorrect}</ContentInline>
			</span>
			<span>
				<span className='content-correction__mark'>✓</span>
				<ContentInline>{correct}</ContentInline>
			</span>
		</div>
	)
}
