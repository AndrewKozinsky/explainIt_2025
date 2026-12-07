import { useTranslations } from 'next-intl'
import DeleteEntityButtonAndModal from '@/shared/ui/DeleteEntityButtonAndModal/DeleteEntityButtonAndModal'
import { TrashButtonIcon } from '@/shared/ui/icons/buttonIcons/standard/TrashButtonIcon'
import { useGetDeleteChapter } from './fn/getDeleteBook'

type DeleteChapterButtonProps = {
	chapterId: number
	onChapterDeleted: () => void
}

function DeleteChapterButton(props: DeleteChapterButtonProps) {
	const tMedia = useTranslations('mediaUi')
	const { chapterId, onChapterDeleted } = props

	const { onDeleteChapterClick, status } = useGetDeleteChapter(chapterId, onChapterDeleted)

	return (
		<DeleteEntityButtonAndModal
			deleteButtonText={tMedia('deletingChapter')}
			deleteButtonIcon={<TrashButtonIcon />}
			onDeleteButtonClick={onDeleteChapterClick}
			isDeleteButtonLoading={status === 'loading'}
			modal={{
				header: tMedia('deleteChapterTitle'),
				content: tMedia('deleteChapterConfirm'),
				confirmButtonText: tMedia('deleteChapter'),
			}}
		/>
	)
}

export default DeleteChapterButton
