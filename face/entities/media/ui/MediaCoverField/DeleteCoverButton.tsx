import React from 'react'
import { useTranslations } from 'next-intl'
import DeleteEntityButtonAndModal from '@/shared/ui/DeleteEntityButtonAndModal/DeleteEntityButtonAndModal'
import { TrashButtonIcon } from '@/shared/ui/icons/buttonIcons/standard/TrashButtonIcon'

type DeleteCoverButtonProps = {
	isLoading: boolean
	onDelete: () => Promise<void>
}

function DeleteCoverButton(props: DeleteCoverButtonProps) {
	const tMedia = useTranslations('mediaUi')
	const { isLoading, onDelete } = props

	return (
		<DeleteEntityButtonAndModal
			deleteButtonIcon={<TrashButtonIcon />}
			onDeleteButtonClick={onDelete}
			isDeleteButtonLoading={isLoading}
			modal={{
				header: tMedia('deleteCoverTitle'),
				content: tMedia('deleteCoverConfirm'),
				confirmButtonText: tMedia('deleteCover'),
			}}
		/>
	)
}

export default DeleteCoverButton
