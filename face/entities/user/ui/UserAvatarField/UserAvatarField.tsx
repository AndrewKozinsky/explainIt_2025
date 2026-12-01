'use client'

import cn from 'classnames'
import { useTranslations } from 'next-intl'
import type { UploadProgressCallbacks } from '@/shared/api/uploadWithProgress'
import FileDropzone from '@/shared/ui/formRelated/FileDropzone/FileDropzone'
import AvatarImage from '../AvatarImage'
import { avatarUploadOptions } from './fn/useUserAvatarField'
import './UserAvatarField.scss'

type UserAvatarFieldProps = {
	photoUrl: string | null
	photoAlt?: string
	disabled: boolean
	extraClass?: string
	onUploadFile: (file: File, uploadProgress: UploadProgressCallbacks) => Promise<void>
}

function UserAvatarField({ photoUrl, photoAlt, disabled, extraClass, onUploadFile }: UserAvatarFieldProps) {
	const t = useTranslations('mePage.avatar')

	if (photoUrl) {
		return (
			<span className={cn('user-avatar-field__preview', extraClass)}>
				<AvatarImage url={photoUrl} alt={photoAlt ?? t('ownPhoto')} />
			</span>
		)
	}

	return (
		<FileDropzone
			{...avatarUploadOptions}
			extraClass={extraClass}
			visible
			disabled={disabled}
			tracksUploadProgress
			processingMessage={t('processingPhoto')}
			onUploadFile={onUploadFile}
		/>
	)
}

export default UserAvatarField
