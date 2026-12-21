import type { ReactNode } from 'react'
import cn from 'classnames'
import InlineMarkdownOrChildren from '@/shared/ui/content/InlineMarkdownOrChildren/InlineMarkdownOrChildren'
import './ContentHeader.scss'

export type ContentHeaderProps = {
	title: ReactNode
	hTag?: 3 | 4 | 5
}

export default function ContentHeader({ title, hTag = 3 }: ContentHeaderProps) {
	const Tag = `h${hTag}` as const

	return (
		<Tag className={cn('content-header', `content-header--h${hTag}`)}>
			<InlineMarkdownOrChildren>{title}</InlineMarkdownOrChildren>
		</Tag>
	)
}
