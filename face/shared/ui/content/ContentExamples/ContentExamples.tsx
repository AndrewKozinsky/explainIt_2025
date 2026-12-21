import ContentInline from '../ContentInline/ContentInline'
import './ContentExamples.scss'

export type ContentExamplesProps = { items: { original: string; translation: string }[] }

export default function ContentExamples({ items }: ContentExamplesProps) {
	return (
		<ul className='content-examples'>
			{items.map(({ original, translation }, index) => (
				<li key={index}>
					<ContentInline>{original}</ContentInline>
					<span aria-hidden='true' className='content-examples__arrow'>
						→
					</span>
					<ContentInline>{translation}</ContentInline>
				</li>
			))}
		</ul>
	)
}
