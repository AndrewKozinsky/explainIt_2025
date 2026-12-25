import { getLessonsControllerListQueryKey, useLessonsControllerList } from '@/shared/api/generated/lessons/lessons'

export function lessonListKey(userId?: number) {
	return [...getLessonsControllerListQueryKey(), userId]
}

export function useLessonList(userId?: number) {
	return useLessonsControllerList({
		query: {
			queryKey: lessonListKey(userId),
			enabled: !!userId,
			refetchInterval: (query) =>
				query.state.data?.data.some(({ status }) => status === 'pending' || status === 'generating')
					? 3000
					: false,
		},
	})
}
