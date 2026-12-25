export function saveOAuthReturnUrl(provider: string) {
	try {
		sessionStorage.setItem('auth:return:' + provider, window.location.href)
	} catch {
		// OAuth can continue when browser storage is unavailable.
	}
}

export function takeOAuthReturnUrl(provider: string): string | null {
	try {
		const key = 'auth:return:' + provider
		const value = sessionStorage.getItem(key)
		sessionStorage.removeItem(key)

		if (!value) return null

		const url = new URL(value)
		if (url.origin === window.location.origin) {
			return url.href
		}
	} catch {
		// A missing or unreadable return URL falls back to the current locale.
	}

	return null
}
