import type { ReactNode } from 'react'
import cn from 'classnames'
import './ContentHeader.scss'

type Props = {
	title: ReactNode
	hTag?: 3 | 4 | 5
}

export default function ContentHeader({ title, hTag = 3 }: Props) {
	const Tag = `h${hTag}` as const

	return <Tag className={cn('content-header', `content-header--h${hTag}`)}>{title}</Tag>
}
