import InlineMarkdownOrChildren from '@/shared/ui/content/InlineMarkdownOrChildren/InlineMarkdownOrChildren'
import './ContentFormula.scss'

export type ContentFormulaProps = { parts: { text: string; caption: string }[]; translation: string }

export default function ContentFormula({ parts, translation }: ContentFormulaProps) {
	return (
		<div className='content-formula'>
			<div className='content-formula__parts'>
				{parts.map(({ text, caption }, index) => (
					<div key={index}>
						<div className='content-formula__text'>
							<InlineMarkdownOrChildren>{text}</InlineMarkdownOrChildren>
						</div>
						<InlineMarkdownOrChildren>{caption}</InlineMarkdownOrChildren>
					</div>
				))}
			</div>
			<InlineMarkdownOrChildren>{translation}</InlineMarkdownOrChildren>
		</div>
	)
}
