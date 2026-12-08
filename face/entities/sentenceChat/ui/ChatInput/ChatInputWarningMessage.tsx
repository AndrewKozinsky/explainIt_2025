import { useAuthModal } from '@/shared/api/auth/AuthModalContext'
import { useUser } from '@/shared/api/auth/UserProvider'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'

function ChatInputWarningMessage() {
	const user = useUser()
	const { openAuthModal } = useAuthModal()

	if (user) return null

	return (
		<p className='chat-input__warning-message'>
			Войдите{' '}
			<Button theme='plain' extraClass='link chat-input__sign-in' onClick={() => openAuthModal('login')}>
				в учётную запись
			</Button>{' '}
			чтобы задать вопрос.
		</p>
	)
}

export default ChatInputWarningMessage
