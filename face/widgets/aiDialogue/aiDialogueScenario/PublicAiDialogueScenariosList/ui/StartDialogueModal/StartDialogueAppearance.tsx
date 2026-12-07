import { useId, useState } from 'react'
import { useTranslations } from 'next-intl'
import { useUser } from '@/shared/api/auth/UserProvider'
import UserAppearanceForm from '@/widgets/UserAppearanceForm/UserAppearanceForm'

type Props = { disabled: boolean }

export default function StartDialogueAppearance({ disabled }: Props) {
	const user = useUser()
	if (!user) return null

	return <AppearanceForUser key={user.id} disabled={disabled} hasUploadedPhoto={user.uploadedAvatarUrl !== null} />
}

function AppearanceForUser({ disabled, hasUploadedPhoto }: Props & { hasUploadedPhoto: boolean }) {
	const t = useTranslations('aiDialogueScenariosList.startModal.appearance')
	const titleId = useId()

	// Reevaluate on the next opening so a successful upload stays visible in the current modal.
	const [showAppearance] = useState(() => !hasUploadedPhoto)
	if (!showAppearance) return null

	return (
		<section className='start-dialogue-modal__appearance' aria-labelledby={titleId}>
			<h3 id={titleId} className='start-dialogue-modal__appearance-title'>
				{t('title')}
			</h3>
			<UserAppearanceForm genderLabel={t('genderLabel')} avatarLabel={t('photoHint')} disabled={disabled} />
		</section>
	)
}
