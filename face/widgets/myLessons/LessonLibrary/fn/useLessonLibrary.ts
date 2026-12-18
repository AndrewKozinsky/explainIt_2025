import { useQueryClient } from '@tanstack/react-query'
import { useLocale } from 'next-intl'
import { useAuthModal } from '@/shared/api/auth/AuthModalContext'
import {
	getLessonsControllerListQueryKey,
	useLessonsControllerCreate,
	useLessonsControllerList,
	useLessonsControllerRemove,
} from '@/shared/api/generated/lessons/lessons'
import type { LanguageCode } from '@/shared/utils/languages'

export function useLessonLibrary(userId?: number) {
	const nativeLanguageCode = useLocale()
	const { openAuthModal } = useAuthModal()
	const client = useQueryClient()
	const queryKey = [...getLessonsControllerListQueryKey(), userId]

	const list = useLessonsControllerList({
		query: {
			queryKey,
			enabled: !!userId,
			refetchInterval: (query) =>
				query.state.data?.data.some(({ status }) => status === 'pending' || status === 'generating')
					? 3000
					: false,
		},
	})

	const refresh = () => client.invalidateQueries({ queryKey })
	const create = useLessonsControllerCreate<unknown>({ mutation: { onSuccess: refresh } })
	const remove = useLessonsControllerRemove({ mutation: { onSuccess: refresh } })

	function submit(prompt: string, learningLanguageCode: LanguageCode, onCreated: () => void) {
		if (!userId) {
			openAuthModal('login')
			return
		}
		if (!prompt.trim() || create.isPending) return
		create.mutate(
			{ data: { prompt: prompt.trim(), learningLanguageCode, nativeLanguageCode } },
			{ onSuccess: onCreated },
		)
	}

	return { list, create, remove, submit }
}
