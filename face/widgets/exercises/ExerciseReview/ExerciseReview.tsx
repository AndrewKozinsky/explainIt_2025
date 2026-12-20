'use client'

import { useState, useSyncExternalStore } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useAuthModal } from '@/shared/api/auth/AuthModalContext'
import { useUser } from '@/shared/api/auth/UserProvider'
import {
	getExercisesControllerReviewQueryKey,
	getExercisesControllerStatsQueryKey,
	useExercisesControllerReview,
	useExercisesControllerStats,
} from '@/shared/api/generated/exercises/exercises'
import type { ExerciseStats } from '@/shared/api/generated/models'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import LanguageSwitch from '@/shared/ui/LanguageSwitch/LanguageSwitch'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import { localStorageManager } from '@/shared/utils/localStorageManager'
import { pageUrls } from '@/shared/utils/pageUrls'
import ExerciseTrainer from '../ExerciseTrainer/ExerciseTrainer'
import './ExerciseReview.scss'

const { lastLanguage } = localStorageManager

export default function ExerciseReview() {
	const user = useUser()
	const { openAuthModal } = useAuthModal()
	const t = useTranslations('exercises')
	const tAuth = useTranslations('auth')
	const preferred = useSyncExternalStore(lastLanguage.subscribe, lastLanguage.get, () => null)

	const stats = useExercisesControllerStats({
		query: {
			enabled: !!user,
			queryKey: [...getExercisesControllerStatsQueryKey(), user?.id],
			gcTime: 0,
		},
	})

	if (!user)
		return (
			<div>
				<p>{t('login')}</p>
				<Button onClick={() => openAuthModal('login')}>{tAuth('login.submit')}</Button>
			</div>
		)

	if (!stats.data && stats.isError) {
		return <LoadError retry={stats.refetch} />
	}

	if (stats.isPending) {
		return <p role='status'>{t('loading')}</p>
	}

	const languages = stats.data.data
	const current = languages.find((item) => item.language === preferred) ?? languages[0]
	if (!current) {
		return <EmptyReview />
	}

	return (
		<div className='exercise-review'>
			{languages.length > 1 && (
				<LanguageSwitch
					languages={languages.map((item) => item.language)}
					currentLang={current.language}
					onChange={lastLanguage.set}
					wrap
				/>
			)}
			<ReviewBatch
				key={user.id + '-' + current.language}
				userId={user.id}
				stats={current}
				refreshStats={stats.refetch}
			/>
		</div>
	)
}

function ReviewBatch({
	userId,
	stats,
	refreshStats,
}: {
	userId: number
	stats: ExerciseStats
	refreshStats: () => void
}) {
	const [batch, setBatch] = useState(0)
	const t = useTranslations('exercises')
	const params = { language: stats.language }
	const review = useExercisesControllerReview(params, {
		query: {
			queryKey: [...getExercisesControllerReviewQueryKey(params), userId, batch],
			// Не заменяем текущую подборку при возврате на вкладку.
			staleTime: (query) => (query.state.data?.data.length ? Infinity : 0),
			gcTime: 0,
		},
	})

	if (review.isError) {
		return <LoadError retry={review.refetch} />
	}

	if (review.isPending) {
		return <p role='status'>{t('loading')}</p>
	}

	if (!review.data.data.length) {
		return <EmptyReview stats={stats} />
	}

	return (
		<ExerciseTrainer
			key={batch}
			mode='review'
			language={stats.language}
			sentences={review.data.data}
			onComplete={() => {
				setBatch((value) => value + 1)
				refreshStats()
			}}
		/>
	)
}

function EmptyReview({ stats }: { stats?: ExerciseStats }) {
	const t = useTranslations('exercises')
	const tPage = useTranslations('pageUrls')
	const locale = useLocale()
	const date =
		stats?.nextReviewAt &&
		new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(
			new Date(stats.nextReviewAt),
		)

	return (
		<div className='exercise-review__empty'>
			<p>{!stats ? t('empty') : stats.mastered === stats.total ? t('mastered') : t('complete')}</p>
			{date && <p>{t('nextDate', { date })}</p>}
			<Button href={pageUrls.myLessons.path}>{tPage('myLessons')}</Button>
		</div>
	)
}

function LoadError({ retry }: { retry: () => void }) {
	const t = useTranslations('exercises')

	return (
		<div>
			<StatusMessage type='error' text={t('loadError')} />
			<Button onClick={() => retry()}>{t('retry')}</Button>
		</div>
	)
}
