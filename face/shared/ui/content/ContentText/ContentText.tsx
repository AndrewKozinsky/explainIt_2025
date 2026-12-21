import type { ReactNode } from 'react'
import cn from 'classnames'
import ContentInlineMarkdown from '../ContentInlineMarkdown/ContentInlineMarkdown'
import './ContentText.scss'

export type ContentTextProps = {
	size?: 'middle' | 'small'
	children: ReactNode
}

export default function ContentText({ size = 'middle', children }: ContentTextProps) {
	return (
		<p className={cn('content-text', `content-text--${size}`)}>
			<ContentInlineMarkdown>{children}</ContentInlineMarkdown>
		</p>
	)
}
