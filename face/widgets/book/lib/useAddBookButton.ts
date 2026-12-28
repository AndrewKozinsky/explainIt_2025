'use client'

import { useTransition } from 'react'
import { useGetAddBook } from './useGetAddBook'

export function useAddBookButton() {
	const addBook = useGetAddBook()
	const [isPending, startTransition] = useTransition()

	function handleClick() {
		startTransition(async () => {
			await addBook()
		})
	}

	return { onClick: handleClick, disabled: isPending }
}
