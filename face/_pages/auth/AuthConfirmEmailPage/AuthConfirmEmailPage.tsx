'use client'

import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { useAuthModal } from '@/shared/api/auth/AuthModalContext'
import { useUser } from '@/shared/api/auth/UserProvider'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import Spinner from '@/shared/ui/Spinner/Spinner'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import { useConfirmEmail } from './fn/confirmEmail'

function AuthConfirmEmailPage() {
	const tStatus = useTranslations('statusMessages')
	const tAuth = useTranslations('auth')
	const confirmationStatus = useConfirmEmail()
	const { openAuthModal } = useAuthModal()
	const user = useUser()

	useEffect(() => {
		if (confirmationStatus === 'success') openAuthModal('login')
	}, [confirmationStatus, openAuthModal])

	if (confirmationStatus === 'loading') {
		return <Spinner size='small' />
	}

	if (confirmationStatus === 'error') {
		return <StatusMessage type='error' text={tStatus('confirmationCodeInvalid')} />
	}

	return (
		<>
			<StatusMessage type='success' text={tAuth('emailConfirmed')} />
			{!user && <Button onClick={() => openAuthModal('login')}>{tAuth('login.submit')}</Button>}
		</>
	)
}

export default AuthConfirmEmailPage
