'use client'

import type { BookModel } from '@/entities/book/repository/BooksRepository'
import { useGetAddBook } from '@/widgets/book/lib/useGetAddBook'
import PrivateBooksList from '@/widgets/book/ui/PrivateBooksList/PrivateBooksList'

type PrivateBooksWithAddProps = {
	books: BookModel[]
}

/**
 * Клиентский wiring-компонент: берёт {@link useGetAddBook}
 * и явно передаёт обработчик в {@link PrivateBooksList}.
 */
export function PrivateBooksListWithAdd(props: PrivateBooksWithAddProps) {
	const { books } = props
	const addBook = useGetAddBook()

	return <PrivateBooksList books={books} addBook={addBook} />
}
