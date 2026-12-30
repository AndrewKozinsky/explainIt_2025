import { queryOptions } from '@tanstack/react-query'
import { unwrapApiResult } from '@/shared/utils/fetchData/unwrapApiResult'
import type { LanguageCode } from '@/shared/utils/languages'
import { booksService } from './BooksService'
import type { BooksService } from './BooksService'

/**
 * Ключи кэша серверных данных книг.
 */
export const booksQueryKeys = {
	all: ['books'] as const,
	list: (locale: LanguageCode) => [...booksQueryKeys.all, 'list', locale] as const,
	detail: (id: number, locale: LanguageCode) => [...booksQueryKeys.all, 'detail', id, locale] as const,
}

/**
 * Адаптер между доменным сервисом и TanStack Query.
 *
 * В кэш попадают {@link BookModel}, а не DTO OpenAPI: все источники данных
 * продолжают соответствовать контракту {@link BooksRepository}.
 */
export class BooksQueryFacade {
	constructor(private readonly service: BooksService) {}

	getBooks(locale: LanguageCode) {
		return queryOptions({
			queryKey: booksQueryKeys.list(locale),
			queryFn: () => unwrapApiResult(this.service.getBooks()),
		})
	}

	getBook(id: number, locale: LanguageCode) {
		return queryOptions({
			queryKey: booksQueryKeys.detail(id, locale),
			queryFn: () => unwrapApiResult(this.service.getBook(id)),
		})
	}
}

export const booksQueries = new BooksQueryFacade(booksService)
