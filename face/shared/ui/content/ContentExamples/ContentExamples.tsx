import StyledMarkdown from '@/shared/ui/StyledMarkdown/StyledMarkdown'
import './ContentExamples.scss'

export type ContentExamplesProps = { items: { original: string; translation: string }[] }

export default function ContentExamples({ items }: ContentExamplesProps) {
	return (
		<ul className='content-examples'>
			{items.map(({ original, translation }, index) => (
				<li key={index}>
					<span>
						<StyledMarkdown inline content={original} />
					</span>{' '}
					<span aria-hidden='true' className='content-examples__arrow' />
					<span>
						<StyledMarkdown inline content={translation} />
					</span>
				</li>
			))}
		</ul>
	)
}
