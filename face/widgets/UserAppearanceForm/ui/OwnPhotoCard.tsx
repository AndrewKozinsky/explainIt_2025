import cn from 'classnames'
import { useTranslations } from 'next-intl'
import type { useUserAvatarField } from '@/entities/user/ui/UserAvatarField/fn/useUserAvatarField'
import UserAvatarField from '@/entities/user/ui/UserAvatarField/UserAvatarField'
import BaseButton from '@/shared/ui/formRelated/buttons/BaseButton/BaseButton'
import { TrashButtonIcon } from '@/shared/ui/icons/buttonIcons/standard/TrashButtonIcon'
import './OwnPhotoCard.scss'

type OwnPhotoCardProps = ReturnType<typeof useUserAvatarField>

function OwnPhotoCard(props: OwnPhotoCardProps) {
	const { photoUrl, selected, isDisabled, deleting, selectPhoto, deletePhoto, uploadPhoto } = props
	const t = useTranslations('mePage.avatar')

	const avatar = (
		<UserAvatarField
			photoUrl={photoUrl}
			photoAlt=''
			disabled={isDisabled}
			extraClass='own-photo-card__media'
			onUploadFile={uploadPhoto}
		/>
	)

	const caption = <span className='own-photo-card__caption'>{t('ownPhoto')}</span>

	return (
		<div className={cn('own-photo-card', !photoUrl && 'own-photo-card--empty')}>
			{photoUrl ? (
				<>
					<BaseButton
						type='button'
						theme='outline'
						extraClass='own-photo-card__select'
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
						extraClass='own-photo-card__delete'
						aria-label={t('deleteOwnPhoto')}
						title={t('deleteOwnPhoto')}
						disabled={isDisabled}
						onClick={deletePhoto}
					>
						<TrashButtonIcon />
					</BaseButton>
					<span className='own-photo-card__announcement' role='status'>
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

export default OwnPhotoCard
