import React from 'react'
import { useTranslations } from 'next-intl'
import type { AuthModalMode } from '@/shared/api/auth/AuthModalContext'
import mainConfig from '@/shared/consts/mainConfig'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import Header from '@/shared/ui/Header/Header'
import './AuthFormParent.scss'

type AuthFormParentProps = {
	mode: AuthModalMode
	onModeChange: (mode: AuthModalMode) => void
	title: string
	form: React.ReactNode
}

export function AuthFormParent({ mode, onModeChange, title, form }: AuthFormParentProps) {
	const t = useTranslations('pageUrls')
	const tAuth = useTranslations('auth')
	const isLogin = mode === 'login'

	return (
		<section className='auth-form'>
			<Header hTag={2} hStyle={3}>
				{title}
			</Header>
			{form}
			<p className='auth-form__switch'>
				<Button theme='outline' onClick={() => onModeChange(isLogin ? 'register' : 'login')}>
					{t(isLogin ? 'authRegister' : 'authLogin')}
				</Button>
			</p>
			<p className='auth-form__problems-info'>
				{tAuth.rich('problemsInfo', {
					email: mainConfig.supportEmail,
					link: (chunks) => (
						<a className='link' href={'mailto:' + mainConfig.supportEmail}>
							{chunks}
						</a>
					),
				})}
			</p>
		</section>
	)
}
