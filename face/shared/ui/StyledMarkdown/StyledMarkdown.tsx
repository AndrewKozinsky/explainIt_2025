import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import './StyledMarkdown.scss'

type StyledMarkdownProps = {
	content: string
} & ({ inline: true; className?: never } | { inline?: false; className?: string })

const inlineComponents: Components = {
	a: ({ node: _node, ...props }) => <a {...props} className='styled-markdown__link' />,
	strong: ({ node: _node, ...props }) => <strong {...props} className='styled-markdown__strong' />,
	code: ({ node: _node, ...props }) => <code {...props} className='styled-markdown__code' />,
}

function StyledMarkdown(props: StyledMarkdownProps) {
	const { content, className, inline } = props

	const markdown = (
		<ReactMarkdown
			remarkPlugins={[remarkGfm]}
			allowedElements={inline ? ['strong', 'em', 'del', 'code', 'a', 'br'] : undefined}
			unwrapDisallowed={inline}
			components={inline ? inlineComponents : undefined}
		>
			{content}
		</ReactMarkdown>
	)

	if (inline) return markdown

	return <div className={className ? `styled-markdown ${className}` : 'styled-markdown'}>{markdown}</div>
}

export default StyledMarkdown
