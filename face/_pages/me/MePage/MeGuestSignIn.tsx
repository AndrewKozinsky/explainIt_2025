'use client'

import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { useAuthModal } from '@/shared/api/auth/AuthModalContext'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'

export default function MeGuestSignIn() {
	const { openAuthModal } = useAuthModal()
	const t = useTranslations('auth.login')

	useEffect(() => {
		openAuthModal('login')
	}, [openAuthModal])

	return <Button onClick={() => openAuthModal('login')}>{t('submit')}</Button>
}
