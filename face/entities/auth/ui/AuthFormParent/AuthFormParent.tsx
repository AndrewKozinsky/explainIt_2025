import React from 'react'
import { useTranslations } from 'next-intl'
import type { AuthModalMode } from '@/shared/api/auth/AuthModalContext'
import Switcher from '@/shared/ui/Switcher/Switcher'

type AuthFormParentProps = {
	mode: AuthModalMode
	onModeChange: (mode: AuthModalMode) => void
	form: React.ReactNode
}

export function AuthFormParent({ mode, onModeChange, form }: AuthFormParentProps) {
	const t = useTranslations('pageUrls')

	return (
		<section className='auth-form'>
			<Switcher
				type='fit'
				orientation='horizontal'
				size='big'
				items={[
					{
						content: t('authLogin'),
						onClick: () => onModeChange('login'),
						isCurrent: mode === 'login',
					},
					{
						content: t('authRegister'),
						onClick: () => onModeChange('register'),
						isCurrent: mode === 'register',
					},
				]}
			/>
			{form}
		</section>
	)
}
