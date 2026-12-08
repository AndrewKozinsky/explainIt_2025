import { useEffect } from 'react'

let locks = 0
let previousOverflow = ''

export function useFixBodyScrolling(open: boolean) {
	useEffect(
		function () {
			if (!open) return

			const { body } = document

			if (locks === 0) {
				previousOverflow = body.style.overflow
				body.style.overflow = 'hidden'
			}

			locks++

			return () => {
				locks--
				if (locks === 0) {
					body.style.overflow = previousOverflow
				}
			}
		},
		[open],
	)
}
