import type { ReactNode } from 'react'
import cn from 'classnames'
import ContentInline from '../ContentInline/ContentInline'
import './ContentText.scss'

export type ContentTextProps = {
	size?: 'middle' | 'small'
	children: ReactNode
}

export default function ContentText({ size = 'middle', children }: ContentTextProps) {
	return (
		<p className={cn('content-text', `content-text--${size}`)}>
			<ContentInline>{children}</ContentInline>
		</p>
	)
}
