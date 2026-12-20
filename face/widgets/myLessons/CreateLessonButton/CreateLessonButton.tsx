'use client'

import { type MutationState, useMutationState } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import { useUser } from '@/shared/api/auth/UserProvider'
import {
	getLessonsControllerCreateMutationKey,
	type lessonsControllerCreateResponse,
} from '@/shared/api/generated/lessons/lessons'
import { ApiError } from '@/shared/api/mutator'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import type { LanguageCode } from '@/shared/utils/languages'
import { pageUrls } from '@/shared/utils/pageUrls'
import { useCreateLesson } from '../fn/useCreateLesson'
import { useLessonList } from '../fn/useLessonList'
import './CreateLessonButton.scss'

type Props = {
	topic: string
	learningLanguageCode: LanguageCode
	nativeLanguageCode: LanguageCode
}

export default function CreateLessonButton({ topic, learningLanguageCode, nativeLanguageCode }: Props) {
	const user = useUser()
	const t = useTranslations('myLessons')
	const tPage = useTranslations('pageUrls')
	const prompt = topic.trim().slice(0, 2000)

	const mutationKey = [
		...getLessonsControllerCreateMutationKey(),
		user?.id,
		nativeLanguageCode,
		learningLanguageCode,
		prompt,
	]

	const { submit } = useCreateLesson(user?.id, nativeLanguageCode, mutationKey)

	// При переключении между сообщениями панель разбора размонтируется.
	const request = useMutationState<MutationState<lessonsControllerCreateResponse>>({
		filters: { mutationKey, exact: true },
	}).at(-1)

	const id = request?.data?.status === 202 ? request.data.data.id : undefined
	const list = useLessonList(id ? user?.id : undefined)
	const lesson = list.data?.data.find((item) => item.id === id)

	if (id && lesson?.status === 'ready') {
		return (
			<Link className='link create-lesson-button__link' href={pageUrls.myLessons.lesson(id).path}>
				{t('openLesson')}
			</Link>
		)
	}

	if (
		id &&
		(lesson?.status === 'pending' ||
			lesson?.status === 'generating' ||
			(!lesson && (list.isFetching || list.isError)))
	) {
		return (
			<span className='create-lesson-button__status' role='status'>
				{list.isError ? t('loadError') : t('generating')}
				<Link className='link' href={pageUrls.myLessons.path}>
					{tPage('myLessons')}
				</Link>
			</span>
		)
	}

	const exhausted = request?.error instanceof ApiError && request.error.status === 402

	return (
		<>
			<Button
				size='small'
				theme='outline'
				loading={request?.status === 'pending'}
				disabled={!prompt}
				onClick={() => submit(prompt, learningLanguageCode)}
			>
				{t('create')}
			</Button>
			{request?.status === 'error' && (
				<span role='alert' className='create-lesson-button__error'>
					{t(exhausted ? 'balance' : 'createError')}
				</span>
			)}
			{lesson?.status === 'failed' && (
				<span role='alert' className='create-lesson-button__error'>
					{t('failed')}
				</span>
			)}
		</>
	)
}
