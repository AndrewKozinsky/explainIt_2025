import InlineMarkdownOrChildren from '@/shared/ui/content/InlineMarkdownOrChildren/InlineMarkdownOrChildren'
import './ContentCorrection.scss'

export type ContentCorrectionProps = { incorrect: string; correct: string }

export default function ContentCorrection({ incorrect, correct }: ContentCorrectionProps) {
	return (
		<div className='content-correction'>
			<span>
				<span className='content-correction__mark'>✕</span>
				<InlineMarkdownOrChildren>{incorrect}</InlineMarkdownOrChildren>
			</span>
			<span>
				<span className='content-correction__mark'>✓</span>
				<InlineMarkdownOrChildren>{correct}</InlineMarkdownOrChildren>
			</span>
		</div>
	)
}
