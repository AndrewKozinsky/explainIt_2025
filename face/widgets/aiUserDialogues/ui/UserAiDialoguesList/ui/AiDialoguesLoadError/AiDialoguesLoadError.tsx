import { useTranslations } from 'next-intl'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import './AiDialoguesLoadError.scss'

type AiDialoguesLoadErrorProps = {
	onRetry: () => void
}

/** Ошибка начальной загрузки списка диалогов с кнопкой повтора. */
export default function AiDialoguesLoadError({ onRetry }: AiDialoguesLoadErrorProps) {
	const t = useTranslations('userAiDialogues')

	return (
		<div role='alert' className='ai-dialogues-load-error'>
			<StatusMessage type='error' text={t('loadError')} />
			<Button onClick={onRetry}>{t('retry')}</Button>
		</div>
	)
}
