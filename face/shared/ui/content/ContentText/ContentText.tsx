import type { ReactNode } from 'react'
import cn from 'classnames'
import './ContentText.scss'

export type ContentTextProps = {
	size?: 'middle' | 'small'
	children: ReactNode
}

export default function ContentText({ size = 'middle', children }: ContentTextProps) {
	return <p className={cn('content-text', `content-text--${size}`)}>{children}</p>
}
