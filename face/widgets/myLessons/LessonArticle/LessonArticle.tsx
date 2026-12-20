'use client'

import { useTranslations } from 'next-intl'
import { useAuthModal } from '@/shared/api/auth/AuthModalContext'
import { useUser } from '@/shared/api/auth/UserProvider'
import {
	getLessonsControllerGetLessonQueryKey,
	useLessonsControllerGetLesson,
} from '@/shared/api/generated/lessons/lessons'
import { ApiError } from '@/shared/api/mutator'
import ContentWrapper from '@/shared/ui/content/ContentWrapper/ContentWrapper'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import Header from '@/shared/ui/Header/Header'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import { pageUrls } from '@/shared/utils/pageUrls'
import LessonExercise from '../LessonExercise/LessonExercise'
import './LessonArticle.scss'

export default function LessonArticle({ lessonId }: { lessonId: number }) {
	const user = useUser()
	const { openAuthModal } = useAuthModal()
	const t = useTranslations('myLessons')
	const tPageUrls = useTranslations('pageUrls')
	const tAuth = useTranslations('auth')

	const query = useLessonsControllerGetLesson(lessonId, {
		query: {
			queryKey: [...getLessonsControllerGetLessonQueryKey(lessonId), user?.id],
			enabled: !!user,
			retry: false,
			gcTime: 0,
		},
	})

	const error: unknown = query.error
	const status = error instanceof ApiError ? error.status : null
	const lesson = user && query.isSuccess ? query.data.data : null

	function renderArticle() {
		if (!user || status === 401) {
			return (
				<>
					<StatusMessage type='info' text={t('lessonLogin')} />
					<Button onClick={() => openAuthModal('login')}>{tAuth('login.submit')}</Button>
				</>
			)
		}

		if (status === 404) {
			return <StatusMessage type='error' text={t('lessonUnavailable')} />
		}

		if (query.isError) {
			return (
				<>
					<StatusMessage type='error' text={t('lessonLoadError')} />
					<Button onClick={() => void query.refetch()}>{t('retry')}</Button>
				</>
			)
		}

		if (!lesson) {
			return <p role='status'>{t('lessonLoading')}</p>
		}

		return (
			<ContentWrapper
				config={lesson.blocks}
				renderExercise={(key) => {
					const exercise = lesson.exercises.find((item) => item.key === key)
					return (
						exercise && (
							<LessonExercise
								key={exercise.id}
								sentences={exercise.sentences}
								language={lesson.learningLanguageCode}
							/>
						)
					)
				}}
			/>
		)
	}

	return (
		<div className='lesson-article'>
			<PageContentWrapper>
				<BreadCrumbs items={[{ name: tPageUrls(pageUrls.myLessons.nameKey), path: pageUrls.myLessons.path }]} />
				<Header>{lesson?.title ?? t('lesson')}</Header>
				<div>{renderArticle()}</div>
			</PageContentWrapper>
		</div>
	)
}
