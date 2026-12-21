import ContentInlineMarkdown from '../ContentInlineMarkdown/ContentInlineMarkdown'
import './ContentFormula.scss'

export type ContentFormulaProps = { parts: { text: string; caption: string }[]; translation: string }

export default function ContentFormula({ parts, translation }: ContentFormulaProps) {
	return (
		<div className='content-formula'>
			<div className='content-formula__parts'>
				{parts.map(({ text, caption }, index) => (
					<div key={index}>
						<div className='content-formula__text'>
							<ContentInlineMarkdown>{text}</ContentInlineMarkdown>
						</div>
						<ContentInlineMarkdown>{caption}</ContentInlineMarkdown>
					</div>
				))}
			</div>
			<ContentInlineMarkdown>{translation}</ContentInlineMarkdown>
		</div>
	)
}
