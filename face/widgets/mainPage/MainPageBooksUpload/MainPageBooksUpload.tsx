import { useTranslations } from 'next-intl'
import BaseButton from '@/shared/ui/formRelated/buttons/BaseButton/BaseButton'
import FileDropzoneIcon from '@/shared/ui/formRelated/FileDropzone/FileDropzoneIcon'
import { pageUrls } from '@/shared/utils/pageUrls'
import './MainPageBooksUpload.scss'

export default function MainPageBooksUpload() {
	const t = useTranslations('mainPageBooksUpload')

	return (
		<BaseButton theme='outline' href={pageUrls.books.path} extraClass='main-page-books-upload'>
			<FileDropzoneIcon outline={false} error={false} />
			<span className='main-page-books-upload__text'>{t('button')}</span>
		</BaseButton>
	)
}
