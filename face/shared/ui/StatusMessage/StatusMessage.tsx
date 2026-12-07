import type { ReactNode } from 'react'
import CheckButtonIcon from '@/shared/ui/icons/buttonIcons/standard/CheckButtonIcon'
import { ErrorButtonIcon } from '@/shared/ui/icons/buttonIcons/standard/ErrorButtonIcon'
import { InfoButtonIcon } from '@/shared/ui/icons/buttonIcons/standard/InfoButtonIcon'
import { WarningButtonIcon } from '@/shared/ui/icons/buttonIcons/standard/WarningButtonIcon'
import './StatusMessage.scss'

type StatusMessageProps = {
	type: 'error' | 'warning' | 'info' | 'success'
	text: ReactNode
}

const icons = {
	error: ErrorButtonIcon,
	warning: WarningButtonIcon,
	info: InfoButtonIcon,
	success: CheckButtonIcon,
}

function StatusMessage({ type, text }: StatusMessageProps) {
	if (!text) {
		return null
	}

	const Icon = icons[type]

	return (
		<div className={`status-message status-message--${type}`}>
			<Icon extraClass='status-message__icon' />
			{text}
		</div>
	)
}

export default StatusMessage
