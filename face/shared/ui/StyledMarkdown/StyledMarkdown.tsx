import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import './StyledMarkdown.scss'

type StyledMarkdownProps = {
	content: string
	inline?: boolean
	/** Дополнительный класс для настройки стилей текста, например выделения жирных слов */
	className?: string
}

function StyledMarkdown(props: StyledMarkdownProps) {
	const { content, className, inline } = props
	const Tag = inline ? 'span' : 'div'

	return (
		<Tag className={className ? `styled-markdown ${className}` : 'styled-markdown'}>
			<ReactMarkdown
				remarkPlugins={[remarkGfm]}
				allowedElements={inline ? ['strong', 'em', 'del', 'code', 'a', 'br'] : undefined}
				unwrapDisallowed={inline}
			>
				{content}
			</ReactMarkdown>
		</Tag>
	)
}

export default StyledMarkdown
