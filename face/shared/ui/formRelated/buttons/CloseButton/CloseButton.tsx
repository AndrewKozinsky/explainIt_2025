import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import { CloseIcon } from '@/shared/ui/icons/common/CloseIcon'

type CloseButtonProps = {
	extraClass?: string
	onClick: () => void
	'aria-label'?: string
}

function CloseButton(props: CloseButtonProps) {
	const { extraClass, onClick, 'aria-label': ariaLabel } = props

	return (
		<Button
			size='medium'
			rounded
			icon={<CloseIcon />}
			extraClass={extraClass}
			onClick={onClick}
			aria-label={ariaLabel}
		/>
	)
}

export default CloseButton
