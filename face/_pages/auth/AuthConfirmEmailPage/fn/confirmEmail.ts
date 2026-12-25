import { useEffect, useRef, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useSearchParams } from 'next/navigation'
import { authQueries } from '@/entities/auth/AuthQueryFacade'

export type ConfirmationStatus = 'loading' | 'success' | 'error'

const confirmedEmailKey = 'auth:confirmed-email'

export function useConfirmEmail() {
	const { mutateAsync: confirmEmail } = useMutation(authQueries.confirmEmail())

	const [confirmationStatus, setConfirmationStatus] = useState<ConfirmationStatus>('loading')
	const attempt = useRef<{ code: string } | null>(null)

	const searchParams = useSearchParams()
	const confirmationCode = searchParams.get('code')

	useEffect(
		function () {
			if (!confirmationCode) {
				attempt.current = null
				setConfirmationStatus('error')
				return
			}

			if (attempt.current?.code === confirmationCode) {
				return
			}

			const input = { code: confirmationCode }
			attempt.current = input

			// A return from OAuth reloads this page after the server consumed the code.
			try {
				if (sessionStorage.getItem(confirmedEmailKey) === confirmationCode) {
					setConfirmationStatus('success')
					return
				}
			} catch {
				// Verify the code normally when browser storage is unavailable.
			}

			setConfirmationStatus('loading')
			confirmEmail(input)
				.then(function (result) {
					if (attempt.current !== input) return
					if (result.error || result.errors) {
						setConfirmationStatus('error')
						return
					}

					try {
						sessionStorage.setItem(confirmedEmailKey, confirmationCode)
					} catch {
						// Confirmation succeeds even without browser storage.
					}
					setConfirmationStatus('success')
				})
				.catch(() => {
					if (attempt.current === input) setConfirmationStatus('error')
				})
		},
		[confirmationCode, confirmEmail],
	)

	return confirmationStatus
}
