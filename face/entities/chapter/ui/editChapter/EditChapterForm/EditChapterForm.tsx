import React, { useEffect, useState } from 'react'
import { yupResolver } from '@hookform/resolvers/yup'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { chaptersService } from '@/entities/chapter/ChaptersService'
import type { BookChapterLiteModel } from '@/entities/chapter/repository/ChaptersRepository'
import MediaFormSurface from '@/entities/media/ui/MediaFormSurface/MediaFormSurface'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import FormError from '@/shared/ui/formRelated/FormError/FormError'
import FormFieldsWrapper from '@/shared/ui/formRelated/FormFieldsWrapper/FormFieldsWrapper'
import TextInput from '@/shared/ui/formRelated/TextInput/TextInput'
import { FormStatus } from '@/shared/utils/forms'
import DeleteChapterButton from '../DeleteChapterButton/DeleteChapterButton'
import ReadChapterButton from '../ReadChapterButton/ReadChapterButton'
import { ChangeChapterFormData, changeChapterFormSchema } from './fn/form'
import { useGetOnUpdateChapterFormSubmit } from './fn/submit'
import YouWillLosePhrasesWarning from './YouWillLosePhrasesWarning'

type EditChapterFormProps = {
	chapterLite: BookChapterLiteModel
	bookId: number
	onChapterUpdated: () => void
	onChapterDeleted: (chapterId: number) => void
}

export default function EditChapterForm(props: EditChapterFormProps) {
	const tMedia = useTranslations('mediaUi')
	const tStatus = useTranslations('statusMessages')
	const { chapterLite, bookId, onChapterUpdated, onChapterDeleted } = props

	const [formStatus, setFormStatus] = useState<FormStatus>('idle')
	const [formError, setFormError] = useState<null | string>(null)
	const [loadError, setLoadError] = useState<string | null>(null)
	const [isLoadingChapter, setIsLoadingChapter] = useState(true)

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isDirty, defaultValues },
		setError,
		watch,
	} = useForm<ChangeChapterFormData>({
		resolver: yupResolver(changeChapterFormSchema as yup.AnyObjectSchema),
	})

	useEffect(
		function () {
			let cancelled = false

			async function fetchChapter() {
				setIsLoadingChapter(true)
				setLoadError(null)
				const result = await chaptersService.getChapter(chapterLite.id)

				if (cancelled) return

				if (result.data) {
					reset({
						name: result.data.name ?? '',
						header: result.data.header ?? '',
						content: result.data.originalContent ?? '',
					})
				} else {
					setLoadError(result.error || result.errors?.[0]?.messages[0] || '')
				}

				setIsLoadingChapter(false)
			}

			fetchChapter()

			return function () {
				cancelled = true
			}
		},
		[chapterLite.id, reset],
	)

	const onSubmit = useGetOnUpdateChapterFormSubmit(
		chapterLite.id,
		reset,
		onChapterUpdated,
		setError,
		setFormStatus,
		setFormError,
	)

	const originalContent = defaultValues?.content
	const contentText = watch('content')
	const isFormDisabled = ['success', 'submitting'].includes(formStatus)

	if (isLoadingChapter || loadError !== null) {
		return (
			<MediaFormSurface leftBottomButtons={[]} rightBottomButtons={[]}>
				<FormFieldsWrapper gap='big'>
					{isLoadingChapter ? (
						<div>{tMedia('loadingChapter')}</div>
					) : (
						<FormError text={loadError || tStatus('chapterNotFound')} />
					)}
				</FormFieldsWrapper>
			</MediaFormSurface>
		)
	}

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<MediaFormSurface
				leftBottomButtons={[
					<DeleteChapterButton
						key='delete'
						chapterId={chapterLite.id}
						onChapterDeleted={function () {
							onChapterDeleted(chapterLite.id)
						}}
					/>,
				]}
				rightBottomButtons={[
					<Button
						type='submit'
						disabled={isFormDisabled || !isDirty}
						loading={formStatus === 'submitting'}
						key='save'
					>
						{tMedia('save')}
					</Button>,
					<ReadChapterButton
						key='reading'
						bookId={bookId}
						chapterId={chapterLite.id}
						hasContent={!!originalContent && !isDirty}
					/>,
				]}
			>
				<FormFieldsWrapper gap='big'>
					<TextInput
						block
						label={tMedia('number')}
						error={errors.name?.message}
						inputProps={{
							...register('name'),
							disabled: isFormDisabled,
							placeholder: 'Chapter 1',
						}}
					/>
					<TextInput
						block
						label={tMedia('title')}
						error={errors.header?.message}
						inputProps={{
							...register('header'),
							disabled: isFormDisabled,
							placeholder: 'Down the rabbit-hole…',
						}}
					/>
					<TextInput
						block
						label={tMedia('text')}
						error={errors.content?.message}
						textareaProps={{
							...register('content'),
							disabled: isFormDisabled,
							placeholder: 'Alice was beginning to get very tired of sitting by her sister...',
							rows: 10,
						}}
						currentText={contentText}
					/>
					{!!originalContent && (
						<div style={{ width: '100%' }}>
							<YouWillLosePhrasesWarning hasOriginalContent={!!originalContent} />
						</div>
					)}
					<FormError text={formError} />
				</FormFieldsWrapper>
			</MediaFormSurface>
		</form>
	)
}
