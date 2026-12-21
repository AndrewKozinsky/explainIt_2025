import { useTranslations } from 'next-intl'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import { useDialogueSceneImage } from './fn/useDialogueSceneImage'

type Props = { messageId?: number; reserveSpace: boolean }

function DialogueSceneImage({ messageId, reserveSpace }: Props) {
	const { slotRef, showSlot, loadedUrl, isError, handleDisplayError, retryDownload, failed } = useDialogueSceneImage(
		messageId,
		reserveSpace,
	)

	const t = useTranslations('aiDialogueMessages')

	if (!showSlot) return null

	return (
		<div className='ai-dialogue-message-scene-update__image' ref={slotRef}>
			{/* Пока изображение генерируется или скачивается — точки, по которым «проводят кистью» */}
			{!loadedUrl && !failed && <div className='ai-dialogue-message-scene-update__image-pending' aria-hidden />}
			{loadedUrl && (
				<img
					src={loadedUrl}
					onError={handleDisplayError}
					alt={t('sceneIllustration')}
					width={1152}
					height={576}
				/>
			)}
			{failed && (
				<div className='ai-dialogue-message-scene-update__image-error'>
					<span>{t('illustrationUnavailable')}</span>
					{isError && <Button onClick={retryDownload}>{t('retryLoading')}</Button>}
				</div>
			)}
		</div>
	)
}

export default DialogueSceneImage
