import { useTranslations } from 'next-intl'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import { useGetOnReadButtonClick, useIsReadButtonDisabled } from './fn/buttonLogic'

type ReadChapterButtonProps = {
	bookId: number
	chapterId: number
	hasContent: boolean
}

function ReadChapterButton(props: ReadChapterButtonProps) {
	const tMedia = useTranslations('mediaUi')
	const { bookId, chapterId, hasContent } = props

	const isButtonDisabled = useIsReadButtonDisabled(hasContent)
	const onButtonClick = useGetOnReadButtonClick(bookId, chapterId)

	return (
		<Button onClick={onButtonClick} disabled={isButtonDisabled}>
			{tMedia('read')}
		</Button>
	)
}

export default ReadChapterButton
