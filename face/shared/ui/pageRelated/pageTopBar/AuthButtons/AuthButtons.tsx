'use client'

import { useTranslations } from 'next-intl'
import { useAuthModal } from '@/shared/api/auth/AuthModalContext'
import { useUser } from '@/shared/api/auth/UserProvider'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import { pageUrls } from '@/shared/utils/pageUrls'
import { MainMenuLink } from '../../MainMenuLink'
import './AuthButtons.scss'

function AuthButtons() {
	const user = useUser()
	const { openAuthModal } = useAuthModal()
	const t = useTranslations('pageUrls')

	return (
		<div className='auth-buttons'>
			{user ? (
				<MainMenuLink linkData={pageUrls.me} />
			) : (
				<Button size='small' theme='outline' onClick={() => openAuthModal('login')}>
					{t('authLogin')}
				</Button>
			)}
		</div>
	)
}

export default AuthButtons
