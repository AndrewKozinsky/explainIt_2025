import ContentInlineMarkdown from '../ContentInlineMarkdown/ContentInlineMarkdown'
import './ContentExamples.scss'

export type ContentExamplesProps = { items: { original: string; translation: string }[] }

export default function ContentExamples({ items }: ContentExamplesProps) {
	return (
		<ul className='content-examples'>
			{items.map(({ original, translation }, index) => (
				<li key={index}>
					<ContentInlineMarkdown>{original}</ContentInlineMarkdown>
					<span aria-hidden='true' className='content-examples__arrow'>
						→
					</span>
					<ContentInlineMarkdown>{translation}</ContentInlineMarkdown>
				</li>
			))}
		</ul>
	)
}
