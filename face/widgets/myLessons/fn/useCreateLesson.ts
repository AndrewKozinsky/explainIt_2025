import { type MutationKey, useQueryClient } from '@tanstack/react-query'
import { useAuthModal } from '@/shared/api/auth/AuthModalContext'
import {
	getLessonsControllerCreateMutationKey,
	useLessonsControllerCreate,
} from '@/shared/api/generated/lessons/lessons'
import type { LanguageCode } from '@/shared/utils/languages'
import { lessonListKey } from './useLessonList'

export function useCreateLesson(
	userId: number | undefined,
	nativeLanguageCode: LanguageCode,
	mutationKey?: MutationKey,
) {
	const { openAuthModal } = useAuthModal()
	const client = useQueryClient()

	const create = useLessonsControllerCreate<unknown>({
		mutation: {
			mutationKey: mutationKey ?? getLessonsControllerCreateMutationKey(),
			onSuccess: () => client.invalidateQueries({ queryKey: lessonListKey(userId) }),
		},
	})

	function submit(prompt: string, learningLanguageCode: LanguageCode, onCreated?: () => void) {
		if (!userId) {
			openAuthModal('login')
			return
		}

		if (!prompt.trim() || create.isPending) {
			return
		}

		if (mutationKey && client.isMutating({ mutationKey, exact: true })) {
			return
		}

		create.mutate(
			{ data: { prompt: prompt.trim(), learningLanguageCode, nativeLanguageCode } },
			{ onSuccess: onCreated },
		)
	}

	return { create, submit }
}
