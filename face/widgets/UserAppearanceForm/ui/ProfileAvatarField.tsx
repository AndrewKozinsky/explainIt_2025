import cn from 'classnames'
import { useTranslations } from 'next-intl'
import type { useUserAvatarField } from '@/entities/user/ui/UserAvatarField/fn/useUserAvatarField'
import UserAvatarField from '@/entities/user/ui/UserAvatarField/UserAvatarField'
import BaseButton from '@/shared/ui/formRelated/buttons/BaseButton/BaseButton'
import { TrashButtonIcon } from '@/shared/ui/icons/buttonIcons/standard/TrashButtonIcon'
import './ProfileAvatarField.scss'

type ProfileAvatarFieldProps = ReturnType<typeof useUserAvatarField>

function ProfileAvatarField(props: ProfileAvatarFieldProps) {
	const { photoUrl, selected, isDisabled, deleting, selectPhoto, deletePhoto, uploadPhoto } = props
	const t = useTranslations('mePage.avatar')

	const avatar = (
		<UserAvatarField
			photoUrl={photoUrl}
			photoAlt=''
			disabled={isDisabled}
			extraClass='profile-avatar-field__media'
			onUploadFile={uploadPhoto}
		/>
	)

	const caption = <span className='profile-avatar-field__caption'>{t('ownPhoto')}</span>

	return (
		<div className={cn('profile-avatar-field', !photoUrl && 'profile-avatar-field--empty')}>
			{photoUrl ? (
				<>
					<BaseButton
						type='button'
						theme='outline'
						extraClass='profile-avatar-field__select'
						aria-pressed={selected}
						disabled={isDisabled}
						onClick={selectPhoto}
					>
						{avatar}
						{caption}
					</BaseButton>
					<BaseButton
						type='button'
						theme='regular'
						extraClass='profile-avatar-field__delete'
						aria-label={t('deleteOwnPhoto')}
						title={t('deleteOwnPhoto')}
						disabled={isDisabled}
						onClick={deletePhoto}
					>
						<TrashButtonIcon />
					</BaseButton>
					<span className='profile-avatar-field__announcement' role='status'>
						{deleting && t('deleting')}
					</span>
				</>
			) : (
				<>
					{avatar}
					{caption}
				</>
			)}
		</div>
	)
}

export default ProfileAvatarField
