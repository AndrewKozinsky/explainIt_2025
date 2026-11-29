import { useId } from 'react'
import { useTranslations } from 'next-intl'
import { useUser } from '@/shared/api/auth/UserProvider'
import BaseButton from '@/shared/ui/formRelated/buttons/BaseButton/BaseButton'
import { TrashButtonIcon } from '@/shared/ui/icons/buttonIcons/standard/TrashButtonIcon'
import UserAppearanceForm from '@/widgets/UserAppearanceForm/UserAppearanceForm'

export default function StartDialogueAppearance({ disabled }: { disabled: boolean }) {
	const t = useTranslations('aiDialogueScenariosList.startModal.appearance')
	const tAvatar = useTranslations('mePage.avatar')
	const user = useUser()
	const titleId = useId()

	if (!user) return null

	return (
		<section className='start-dialogue-modal__appearance' aria-labelledby={titleId}>
			<h3 id={titleId} className='start-dialogue-modal__appearance-title'>
				{t('title')}
			</h3>
			<UserAppearanceForm
				variant='photo-only'
				genderLabel={t('genderLabel')}
				disabled={disabled}
				renderPhotoField={(field, avatar) => (
					<div className='start-dialogue-modal__appearance-photo'>
						<p>{t('photoHint')}</p>
						{avatar.photoUrl ? (
							<div className='start-dialogue-modal__appearance-preview' aria-busy={avatar.deleting}>
								{field}
								<BaseButton
									type='button'
									theme='regular'
									extraClass='start-dialogue-modal__appearance-delete'
									aria-label={tAvatar('deleteOwnPhoto')}
									title={tAvatar(avatar.deleting ? 'deleting' : 'deleteOwnPhoto')}
									disabled={avatar.isDisabled}
									onClick={avatar.deletePhoto}
								>
									<TrashButtonIcon />
								</BaseButton>
							</div>
						) : (
							field
						)}
					</div>
				)}
			/>
		</section>
	)
}
