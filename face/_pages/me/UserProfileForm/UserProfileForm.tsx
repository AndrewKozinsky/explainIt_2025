'use client'

import { useTranslations } from 'next-intl'
import UserAppearanceForm from '@/widgets/UserAppearanceForm/UserAppearanceForm'

function UserProfileForm() {
	const t = useTranslations('mePage')

	return (
		<UserAppearanceForm
			genderLabel={t('gender.label')}
			avatarLabel={t('avatar.label')}
			ariaLabel={t('profile.ariaLabel')}
		/>
	)
}

export default UserProfileForm
