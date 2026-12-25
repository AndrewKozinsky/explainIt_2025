import type { ReactNode } from 'react'
import StyledMarkdown from '../../StyledMarkdown/StyledMarkdown'

export default function InlineMarkdownOrChildren({ children }: { children: ReactNode }) {
	return typeof children === 'string' ? <StyledMarkdown inline content={children} /> : <>{children}</>
}
