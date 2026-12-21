import type { ReactNode } from 'react'
import ContentInlineMarkdown from '../ContentInlineMarkdown/ContentInlineMarkdown'
import './ContentList.scss'

export type ContentListProps = {
	size?: 'middle' | 'small'
	type?: 'numbers' | 'dots' | 'checkMarks'
	items?: string[]
	children?: ReactNode
}

export default function ContentList({ size = 'middle', type = 'dots', children, items }: ContentListProps) {
	const Tag = type === 'numbers' ? 'ol' : 'ul'

	return (
		<Tag
			className={`content-list content-list--${type} content-list--${size}`}
			role={type === 'checkMarks' ? 'list' : undefined}
		>
			{items?.map((item, index) => (
				<li key={index}>
					<ContentInlineMarkdown>{item}</ContentInlineMarkdown>
				</li>
			)) ?? children}
		</Tag>
	)
}
