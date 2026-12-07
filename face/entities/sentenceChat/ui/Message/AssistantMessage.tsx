import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import StyledMarkdown from '@/shared/ui/StyledMarkdown/StyledMarkdown'

type UserMessageProps = {
	content: string
	errorMessage: undefined | null | string
	isStreaming: boolean
}

export function AssistantMessage(props: UserMessageProps) {
	const { content, errorMessage, isStreaming } = props

	return (
		<div className='chat-message__assistance'>
			<StyledMarkdown content={content} />
			{errorMessage && <StatusMessage type='error' text={errorMessage} />}
			{isStreaming && <span className='chat-message__cursor' aria-hidden />}
		</div>
	)
}

export default AssistantMessage
