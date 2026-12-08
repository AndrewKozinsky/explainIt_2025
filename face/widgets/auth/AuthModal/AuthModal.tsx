import { useTranslations } from 'next-intl'
import { AuthFormParent } from '@/entities/auth/ui/AuthFormParent/AuthFormParent'
import type { AuthModalMode } from '@/shared/api/auth/AuthModalContext'
import Modal from '@/shared/ui/Modal/Modal'
import AuthLoginForm from '../AuthLoginForm/AuthLoginForm'
import AuthRegisterForm from '../AuthRegisterForm/AuthRegisterForm'
import './AuthModal.scss'

type AuthModalProps = {
	mode: AuthModalMode
	onModeChange: (mode: AuthModalMode) => void
	onClose: () => void
	onLogin: () => void
}

export default function AuthModal({ mode, onModeChange, onClose, onLogin }: AuthModalProps) {
	const t = useTranslations('pageUrls')
	const tAuth = useTranslations('auth')
	const title = t(mode === 'login' ? 'authLogin' : 'authRegister')

	return (
		<Modal isOpen close={onClose} extraClass='auth-modal' aria-label={title} closeButtonLabel={tAuth('close')}>
			<AuthFormParent
				mode={mode}
				onModeChange={onModeChange}
				title={title}
				form={mode === 'login' ? <AuthLoginForm onSuccess={onLogin} /> : <AuthRegisterForm />}
			/>
		</Modal>
	)
}
