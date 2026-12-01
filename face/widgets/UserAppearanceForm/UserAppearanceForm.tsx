'use client'

import { useTranslations } from 'next-intl'
import { useUserAvatarField } from '@/entities/user/ui/UserAvatarField/fn/useUserAvatarField'
import type { UserModel } from '@/entities/user/UserService'
import { useUser } from '@/shared/api/auth/UserProvider'
import { getProfileErrorText } from './fn/profileFormState'
import { useUserProfileForm } from './fn/useUserProfileForm'
import AvatarPresetPicker from './ui/AvatarPresetPicker'
import OwnPhotoCard from './ui/OwnPhotoCard'
import UserGenderField from './ui/UserGenderField'
import './UserAppearanceForm.scss'

type UserAppearanceFormProps = {
	genderLabel: string
	avatarLabel: string
	ariaLabel?: string
	disabled?: boolean
}

function UserAppearanceForm(props: UserAppearanceFormProps) {
	const user = useUser()
	if (!user) {
		return null
	}

	return <AppearanceFields key={user.id} user={user} {...props} />
}

function AppearanceFields({
	user,
	genderLabel,
	avatarLabel,
	ariaLabel,
	disabled,
}: UserAppearanceFormProps & {
	user: UserModel
}) {
	const t = useTranslations('mePage.profile')
	const { state, isSaving, presets, changeGender, selectPreset } = useUserProfileForm(user)
	const selectedId = state.pendingPresetId ?? user.avatarPresetId
	const isDisabled = disabled || isSaving
	const avatar = useUserAvatarField(user, { selected: selectedId === null, disabled: isDisabled })

	return (
		<section className='user-appearance-form' aria-label={ariaLabel} aria-busy={isSaving}>
			<UserGenderField
				label={genderLabel}
				gender={state.pendingGender ?? user.gender}
				disabled={isDisabled}
				onChange={changeGender}
			/>
			<AvatarPresetPicker
				label={avatarLabel}
				selectedId={selectedId}
				presets={presets.data ?? []}
				disabled={isDisabled}
				loading={presets.isPending}
				error={presets.isError}
				refreshing={presets.isFetching}
				onRetry={() => void presets.refetch()}
				onSelect={selectPreset}
			>
				<OwnPhotoCard {...avatar} />
			</AvatarPresetPicker>
			<p
				className={`user-appearance-form__status${state.status === 'error' ? ' user-appearance-form__status--error' : ''}`}
				role='status'
				aria-live='polite'
			>
				{isSaving ? t('status.saving') : (getProfileErrorText(state) ?? t(`status.${state.status}`))}
			</p>
		</section>
	)
}

export default UserAppearanceForm
