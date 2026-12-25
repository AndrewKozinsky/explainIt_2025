import { useQueryClient } from '@tanstack/react-query'
import { useLocale } from 'next-intl'
import { useLessonsControllerRemove } from '@/shared/api/generated/lessons/lessons'
import { useCreateLesson } from '../../fn/useCreateLesson'
import { lessonListKey, useLessonList } from '../../fn/useLessonList'

export function useLessonLibrary(userId?: number) {
	const nativeLanguageCode = useLocale()
	const client = useQueryClient()
	const list = useLessonList(userId)
	const { create, submit } = useCreateLesson(userId, nativeLanguageCode)

	const remove = useLessonsControllerRemove({
		mutation: { onSuccess: () => client.invalidateQueries({ queryKey: lessonListKey(userId) }) },
	})

	return { list, create, remove, submit }
}
