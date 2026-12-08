'use client'

import { useEffect, useRef } from 'react'
import { useLocale } from 'next-intl'
import { takeOAuthReturnUrl } from '@/shared/api/auth/oauthReturnUrl'
import Spinner from '@/shared/ui/Spinner/Spinner'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import { localizePath, pageUrls } from '@/shared/utils/pageUrls'
import { useAuthorizeUser } from './fn/authorizeUser'

type OAuthPageProps = {
	providerType: string
}

function OAuthPage(props: OAuthPageProps) {
	const { providerType } = props

	const { authorizationStatus, error } = useAuthorizeUser(providerType)
	const locale = useLocale()
	const isReturning = useRef(false)

	useEffect(() => {
		if (authorizationStatus !== 'success' || isReturning.current) return

		isReturning.current = true
		const returnUrl = takeOAuthReturnUrl(providerType)
		window.location.replace(returnUrl ?? localizePath(locale, pageUrls.main.path))
	}, [authorizationStatus, locale, providerType])

	if (authorizationStatus === 'error') {
		return <StatusMessage type='error' text={error} />
	}

	return <Spinner size='small' />
}

export default OAuthPage
