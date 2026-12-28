'use client'

import { useCallback, useContext } from 'react'
import { booksService, BooksService } from '@/entities/book/BooksService'
import type { BookModel } from '@/entities/book/repository/BooksRepository'
import { useRouter } from '@/i18n/routing'
import { useAuthModal } from '@/shared/api/auth/AuthModalContext'
import { useUser } from '@/shared/api/auth/UserProvider'
import { NotificationContext } from '@/shared/ui/Notification/fn/context'
import type { ApiResult } from '@/shared/utils/fetchData/executeApiCall'
import { pageUrls } from '@/shared/utils/pageUrls'

/**
 * Хук для создания новой приватной книги.
 *
 * Возвращает асинхронную функцию-обработчик, которая:
 * 1. Открывает окно входа для гостя и завершает обработчик
 * 2. Вызывает {@link BooksService.createBook}
 * 3. Показывает уведомление при ошибке
 * 4. Редиректит на страницу редактирования при успехе
 *
 * @returns Обработчик для {@link MediaGridAddButton}
 */
export function useGetAddBook(): () => Promise<ApiResult<BookModel> | undefined> {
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

			const result = await booksService.createBook({
				name: null,
				author: null,
				about: null,
				languageCode: 'en',
			})

			if (result.error) {
				notify({ type: 'error', message: result.error })
				return result
			}

			if (result.errors && result.errors.length > 0) {
				const text = result.errors.map((e) => `${e.field}: ${e.messages.join(', ')}`).join('; ')
				notify({ type: 'error', message: text })

				return result
			}

			if (result.data) {
				router.push(pageUrls.books.book(result.data.id).path)
			}

			return result
		},
		[user, openAuthModal, notify, router],
	)

	return handleAdd
}
