import { useCallback } from 'react'
import { saveOAuthReturnUrl } from '@/shared/api/auth/oauthReturnUrl'
import { env } from '@/shared/consts/env'
import { localStorageManager } from '@/shared/utils/localStorageManager'
import { pageUrls } from '@/shared/utils/pageUrls'
import { generateRandomString } from '@/shared/utils/strings'

type ButtonType = 'github' | 'google' | 'yandex'

export function useGetOnButtonClick(buttonType: ButtonType) {
	return useCallback(
		function () {
			const providerStateMapper: Record<ButtonType, string> = {
				github: generateRandomString(),
				google: generateRandomString(),
				yandex: generateRandomString(),
			}

			const providerPageUrlMapper: Record<ButtonType, string> = {
				github: pageUrls.auth.oauth.github.getPermissions({
					clientId: env.auth.github.clientId,
					origin: window.location.origin,
					state: providerStateMapper.github,
				}).path,
				google: pageUrls.auth.oauth.google.getPermissions({
					clientId: env.auth.google.clientId,
					origin: window.location.origin,
					state: providerStateMapper.google,
				}).path,
				yandex: pageUrls.auth.oauth.yandex.getPermissions({
					clientId: env.auth.yandex.clientId,
					state: providerStateMapper.yandex,
					redirectUri: env.auth.yandex.redirectUrl,
				}).path,
			}

			const providerPageUrl = providerPageUrlMapper[buttonType]
			const providerState = providerPageUrlMapper[buttonType]

			localStorageManager.oauth.setCSRFToken(providerState)
			saveOAuthReturnUrl(buttonType)

			window.location.assign(providerPageUrl)
		},
		[buttonType],
	)
}
