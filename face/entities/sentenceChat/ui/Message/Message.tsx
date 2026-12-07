import { useTranslations } from 'next-intl'
import { ChatUiMessage } from '../types/sseTypes'
import AssistantMessage from './AssistantMessage'
import GenerationIsCancelled from './GenerationIsCancelled'
import UserMessage from './UserMessage'
import './Message.scss'

type MessageProps = {
	message: ChatUiMessage
}

function Message(props: MessageProps) {
	const tMedia = useTranslations('mediaUi')
	const { message } = props

	const isUser = message.role === 'user'

	if (isUser) {
		return <UserMessage message={message.content} />
	}

	// Assistant message

	const isStreaming = message.status === 'streaming'
	const isCanceled = message.status === 'canceled'

	if (isCanceled) {
		return <GenerationIsCancelled />
	}

	if (!message.content && isStreaming) {
		return <span className='chat-message__cursor' aria-label={tMedia('assistantTyping')} />
	}

	return <AssistantMessage content={message.content} errorMessage={message.errorMessage} isStreaming={isStreaming} />
}

export default Message
