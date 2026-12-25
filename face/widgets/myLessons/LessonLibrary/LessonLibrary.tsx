'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useUser } from '@/shared/api/auth/UserProvider'
import { ApiError } from '@/shared/api/mutator'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import LessonForm from '../LessonForm/LessonForm'
import LessonList from '../LessonList/LessonList'
import MyLessonsLegend from '../MyLessonsLegend/MyLessonsLegend'
import { useLessonLibrary } from './fn/useLessonLibrary'
import './LessonLibrary.scss'

export default function LessonLibrary() {
	const user = useUser()
	const t = useTranslations('myLessons')
	const [topic, setTopic] = useState('')
	const { list, create, submit, remove } = useLessonLibrary(user?.id)
	const lessons = list.data?.data ?? []

	function selectTopic(value: string) {
		setTopic(value)
		document.getElementById('lesson-topic')?.focus()
	}

	const exhausted = create.error instanceof ApiError && create.error.status === 402

	return (
		<div className='lesson-library'>
			<div aria-live='polite'>
				{list.isError && (
					<div role='alert'>
						<StatusMessage type='error' text={t('loadError')} />
						<Button onClick={() => void list.refetch()}>{t('retry')}</Button>
					</div>
				)}
				{user && list.isPending && <p>{t('loading')}</p>}
				{lessons.length > 0 && (
					<LessonList
						lessons={lessons}
						removing={remove.isPending}
						onRemove={(id) => remove.mutateAsync({ id })}
					/>
				)}
				{!user || (list.isSuccess && !lessons.length) ? <MyLessonsLegend onSelect={selectTopic} /> : null}
			</div>
			<LessonForm
				topic={topic}
				changeTopic={setTopic}
				pending={create.isPending}
				error={create.isError ? t(exhausted ? 'balance' : 'createError') : undefined}
				onSubmit={(lang) => submit(topic, lang, () => setTopic(''))}
			/>
		</div>
	)
}
