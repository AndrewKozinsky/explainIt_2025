'use client'

import type { ReactNode } from 'react'
import { useTranslations } from 'next-intl'
import { useUserAvatarField } from '@/entities/user/ui/UserAvatarField/fn/useUserAvatarField'
import UserAvatarField from '@/entities/user/ui/UserAvatarField/UserAvatarField'
import type { UserModel } from '@/entities/user/UserService'
import { useUser } from '@/shared/api/auth/UserProvider'
import { getProfileErrorText } from './fn/profileFormState'
import { useUserProfileForm } from './fn/useUserProfileForm'
import AvatarPresetPicker from './ui/AvatarPresetPicker'
import ProfileAvatarField from './ui/ProfileAvatarField'
import UserGenderField from './ui/UserGenderField'
import './UserAppearanceForm.scss'

type PhotoFieldState = Pick<
	ReturnType<typeof useUserAvatarField>,
	'photoUrl' | 'isDisabled' | 'deleting' | 'deletePhoto'
>

type UserAppearanceFormProps = {
	variant: 'profile' | 'photo-only'
	genderLabel: string
	ariaLabel?: string
	disabled?: boolean
	renderPhotoField?: (field: ReactNode, state: PhotoFieldState) => ReactNode
}

function UserAppearanceForm(props: UserAppearanceFormProps) {
	const user = useUser()
	if (!user) return null

	return <AppearanceFields key={user.id} user={user} {...props} />
}

function AppearanceFields({
	user,
	variant,
	genderLabel,
	ariaLabel,
	disabled,
	renderPhotoField,
}: UserAppearanceFormProps & { user: UserModel }) {
	const t = useTranslations('mePage.profile')
	const showPresets = variant === 'profile'
	const { state, isSaving, presets, changeGender, selectPreset } = useUserProfileForm(user, showPresets)
	const selectedId = state.pendingPresetId ?? user.avatarPresetId
	const isDisabled = disabled || isSaving
	const avatar = useUserAvatarField(user, { selected: selectedId === null, disabled: isDisabled })
	const photoField = (
		<UserAvatarField photoUrl={avatar.photoUrl} disabled={avatar.isDisabled} onUploadFile={avatar.uploadPhoto} />
	)

	return (
		<section
			className={`user-appearance-form user-appearance-form--${variant}`}
			aria-label={ariaLabel}
			aria-busy={isSaving}
		>
			<UserGenderField
				label={genderLabel}
				gender={state.pendingGender ?? user.gender}
				disabled={isDisabled}
				onChange={changeGender}
			/>
			{showPresets ? (
				<>
					<AvatarPresetPicker
						user={user}
						selectedId={selectedId}
						presets={presets.data ?? []}
						disabled={isDisabled}
						loading={presets.isPending}
						error={presets.isError}
						refreshing={presets.isFetching}
						onRetry={() => void presets.refetch()}
						onSelect={selectPreset}
					>
						<ProfileAvatarField {...avatar} />
					</AvatarPresetPicker>
					<p
						className={`user-appearance-form__status${state.status === 'error' ? ' user-appearance-form__status--error' : ''}`}
						role='status'
						aria-live='polite'
					>
						{isSaving ? t('status.saving') : (getProfileErrorText(state) ?? t(`status.${state.status}`))}
					</p>
				</>
			) : (
				(renderPhotoField?.(photoField, avatar) ?? photoField)
			)}
		</section>
	)
}

export default UserAppearanceForm
