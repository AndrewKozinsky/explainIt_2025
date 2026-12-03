'use client'

import React from 'react'
import { redirect } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import Spinner from '@/shared/ui/Spinner/Spinner'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import { localizePath, pageUrls } from '@/shared/utils/pageUrls'
import { ConfirmationStatus, useConfirmEmail } from './fn/confirmEmail'

function AuthConfirmEmailPage() {
	const tStatus = useTranslations('statusMessages')
	const confirmationStatus = useConfirmEmail()
	const locale = useLocale()

	const contentMapper: Record<Exclude<ConfirmationStatus, 'success'>, React.ReactNode> = {
		loading: <Spinner size='small' />,
		error: <StatusMessage type='error' text={tStatus('confirmationCodeInvalid')} />,
	}

	if (confirmationStatus === 'success') {
		redirect(localizePath(locale, pageUrls.auth.login.path))
	}

	return contentMapper[confirmationStatus]
}

export default AuthConfirmEmailPage
