import ContentInline from '../ContentInline/ContentInline'
import './ContentFormula.scss'

export type ContentFormulaProps = { parts: { text: string; caption: string }[]; translation: string }

export default function ContentFormula({ parts, translation }: ContentFormulaProps) {
	return (
		<div className='content-formula'>
			<div className='content-formula__parts'>
				{parts.map(({ text, caption }, index) => (
					<div key={index}>
						<div className='content-formula__text'>
							<ContentInline>{text}</ContentInline>
						</div>
						<ContentInline>{caption}</ContentInline>
					</div>
				))}
			</div>
			<ContentInline>{translation}</ContentInline>
		</div>
	)
}
