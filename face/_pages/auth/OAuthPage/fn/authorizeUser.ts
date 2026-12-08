import { useEffect, useRef, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useSearchParams } from 'next/navigation'
import { useLocale } from 'next-intl'
import { authQueries } from '@/entities/auth/AuthQueryFacade'
import { useSetUser } from '@/shared/api/auth/UserProvider'
import { translateServerError } from '@/shared/utils/fetchData/serverErrorTexts'

export function useAuthorizeUser(providerType: string) {
	const code = useSearchParams().get('code')
	const locale = useLocale()

	const setUser = useSetUser()

	const { mutateAsync: authorizeWithOAuth } = useMutation(authQueries.loginWithOAuth())

	const [authorizationStatus, setAuthorizationStatus] = useState<'loading' | 'error' | 'success'>('loading')
	const [error, setError] = useState<null | string>(null)
	const attempt = useRef<{ providerType: string; code: string } | null>(null)

	useEffect(
		function () {
			const showError = (text?: string | null) => {
				setError(text ?? translateServerError('UNKNOWN_ERROR', {}, locale))
				setAuthorizationStatus('error')
			}

			if (!code) {
				attempt.current = null
				showError()
				return
			}

			if (attempt.current?.code === code && attempt.current.providerType === providerType) {
				return
			}

			// OAuth authorization codes are single-use, including during effect replays.
			const input = { providerType, code }
			attempt.current = input

			setAuthorizationStatus('loading')

			authorizeWithOAuth(input)
				.then((result) => {
					if (attempt.current !== input) return
					if (!result.data) {
						showError(result.error)
						return
					}

					setUser(result.data)
					setAuthorizationStatus('success')
				})
				.catch(() => {
					if (attempt.current === input) showError()
				})
		},
		[authorizeWithOAuth, code, locale, providerType, setUser],
	)

	return { authorizationStatus, error }
}
