'use client'

import { useTranslations } from 'next-intl'
import BaseButton from '@/shared/ui/formRelated/buttons/BaseButton/BaseButton'
import FileDropzoneIcon from '@/shared/ui/formRelated/FileDropzone/FileDropzoneIcon'
import { useAddBookButton } from '@/widgets/book/lib/useAddBookButton'
import './MainPageBooksUpload.scss'

export default function MainPageBooksUpload() {
	const t = useTranslations('mainPageBooksUpload')
	const addBookButton = useAddBookButton()

	return (
		<BaseButton theme='outline' {...addBookButton} extraClass='main-page-books-upload'>
			<FileDropzoneIcon outline={false} error={false} />
			<span className='main-page-books-upload__text'>{t('button')}</span>
		</BaseButton>
	)
}
