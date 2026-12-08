'use client'

import { useCallback, useContext } from 'react'
import type { VideoLiteModel } from '@/entities/video/repository/VideosRepository'
import { videosService } from '@/entities/video/VideosService'
import { useRouter } from '@/i18n/routing'
import { useAuthModal } from '@/shared/api/auth/AuthModalContext'
import { useUser } from '@/shared/api/auth/UserProvider'
import { NotificationContext } from '@/shared/ui/Notification/fn/context'
import type { ApiResult } from '@/shared/utils/fetchData/executeApiCall'
import { pageUrls } from '@/shared/utils/pageUrls'

/**
 * Хук для создания нового приватного видео.
 *
 * Возвращает асинхронную функцию-обработчик, которая:
 * 1. Открывает окно входа для гостя и завершает обработчик
 * 2. Вызывает {@link videosService.createVideo}
 * 3. Показывает уведомление при ошибке
 * 4. Редиректит на страницу видео при успехе
 *
 * @returns Обработчик для {@link MediaGridAddButton}
 */
export function useGetAddVideo(): () => Promise<ApiResult<VideoLiteModel> | undefined> {
	const router = useRouter()
	const { notify } = useContext(NotificationContext)
	const user = useUser()
	const { openAuthModal } = useAuthModal()

	const handleAdd = useCallback(
		async function () {
			if (!user) {
				openAuthModal('login')
				return
			}

			const result = await videosService.createVideo({
				name: null,
				originalContent: null,
				fileSizeMb: null,
				durationSec: 0,
				languageCode: 'en',
			})

			if (result.error) {
				notify({ type: 'error', message: result.error })
				return result
			}

			if (result.errors && result.errors.length > 0) {
				const text = result.errors
					.map(function (e) {
						return e.field + ': ' + e.messages.join(', ')
					})
					.join('; ')

				notify({ type: 'error', message: text })
				return result
			}

			if (result.data) {
				router.push(pageUrls.videos.video(result.data.id).path)
			}

			return result
		},
		[user, openAuthModal, notify, router],
	)

	return handleAdd
}
