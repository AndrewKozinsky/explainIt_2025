'use client'

import cn from 'classnames'
import { useTranslations } from 'next-intl'
import { useUser } from '@/shared/api/auth/UserProvider'
import BaseButton from '@/shared/ui/formRelated/buttons/BaseButton/BaseButton'
import FileDropzone from '@/shared/ui/formRelated/FileDropzone/FileDropzone'
import { TrashButtonIcon } from '@/shared/ui/icons/buttonIcons/standard/TrashButtonIcon'
import AvatarImage from '../AvatarImage'
import { avatarUploadOptions, useUserAvatarField, type UserAvatarFieldOptions } from './fn/useUserAvatarField'
import type { UserModel } from '../../UserService'
import './UserAvatarField.scss'

type UserAvatarFieldProps = UserAvatarFieldOptions & { variant?: 'profile' | 'photo-only' }

function UserAvatarField(props: UserAvatarFieldProps) {
	const user = useUser()
	return user && <AvatarField key={user.id} user={user} {...props} />
}

function AvatarField({ user, variant = 'profile', ...options }: UserAvatarFieldProps & { user: UserModel }) {
	const t = useTranslations('mePage.avatar')
	const { photoUrl, selected, isDisabled, deleting, selectPhoto, deletePhoto, uploadPhoto } = useUserAvatarField(
		user,
		options,
	)
	const isProfile = variant === 'profile'
	const preview = photoUrl && (
		<span className='user-avatar-field__preview'>
			<AvatarImage url={photoUrl} alt={isProfile ? '' : t('ownPhoto')} />
		</span>
	)

	if (photoUrl && !isProfile) return <div className='user-avatar-field'>{preview}</div>

	return (
		<div className={cn('user-avatar-field', isProfile && !photoUrl && 'user-avatar-field--empty')}>
			{photoUrl ? (
				<>
					<BaseButton
						type='button'
						theme='outline'
						extraClass='user-avatar-field__select'
						aria-pressed={selected}
						disabled={isDisabled}
						onClick={selectPhoto}
					>
						{preview}
						<span className='user-avatar-field__caption'>{t('ownPhoto')}</span>
					</BaseButton>
					<BaseButton
						type='button'
						theme='regular'
						extraClass='user-avatar-field__delete'
						aria-label={t('deleteOwnPhoto')}
						title={t('deleteOwnPhoto')}
						disabled={isDisabled}
						onClick={deletePhoto}
					>
						<TrashButtonIcon />
					</BaseButton>
					<span className='user-avatar-field__announcement' role='status'>
						{deleting && t('deleting')}
					</span>
				</>
			) : (
				<>
					<FileDropzone
						{...avatarUploadOptions}
						extraClass={isProfile ? 'user-avatar-field__dropzone' : undefined}
						visible
						disabled={isDisabled}
						tracksUploadProgress
						processingMessage={t('processingPhoto')}
						onUploadFile={uploadPhoto}
					/>
					{isProfile && <span className='user-avatar-field__caption'>{t('ownPhoto')}</span>}
				</>
			)}
		</div>
	)
}

export default UserAvatarField
