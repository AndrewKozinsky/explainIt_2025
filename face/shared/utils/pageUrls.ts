import { ParamValue } from 'next/dist/server/request/params'
import pageNameMessages from '@/messages/en/pageUrls.json'
import type { LanguageCode } from '@/shared/utils/languages'

/** Ключ названия страницы в разделе переводов pageUrls (messages/{locale}/pageUrls.json) */
export type PageNameKey = keyof typeof pageNameMessages

// ── Адреса страниц (без языкового префикса — локаль добавляет next-intl) ───────
// nameKey — ключ названия страницы: useTranslations('pageUrls')(nameKey)

export const pageUrls = {
	main: {
		nameKey: 'main' as const satisfies PageNameKey,
		path: '/',
	},
	auth: {
		nameKey: 'auth' as const satisfies PageNameKey,
		path: '/auth',
		emailConfirmation: {
			nameKey: 'authEmailConfirmation' as const satisfies PageNameKey,
			path: '/auth/email-confirmation',
		},
		resendConfirmationLetter: {
			nameKey: 'authResendConfirmationLetter' as const satisfies PageNameKey,
			path: '/auth/resend-confirmation-letter',
		},
		oauth: {
			github: createOAuthProviderUrls({
				nameKey: 'oauthGithub',
				authorizationUrl: 'https://github.com/login/oauth/authorize',
				callbackPath: '/auth/oauth/github-verification-code',
				scope: 'user',
			}),
			google: createOAuthProviderUrls({
				nameKey: 'oauthGoogle',
				authorizationUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
				callbackPath: '/auth/oauth/google-verification-code',
				scope: 'email profile',
			}),
			yandex: {
				getPermissions(input: { clientId: string; redirectUri: string; state: string }) {
					return {
						nameKey: 'oauthYandex' as const satisfies PageNameKey,
						path: `https://oauth.yandex.ru/authorize?response_type=code&client_id=${input.clientId}&redirect_uri=${input.redirectUri}&scope=login:email login:info&state=fgg`,
					}
				},
			},
		},
	},
	books: {
		nameKey: 'books' as const satisfies PageNameKey,
		path: '/books',
		book(bookId: number | string) {
			return {
				nameKey: 'book' as const satisfies PageNameKey,
				path: '/books/' + bookId,
				chapter(chapterId: string | number) {
					return {
						nameKey: 'bookChapter' as const satisfies PageNameKey,
						path: '/books/' + bookId + '/' + chapterId,
					}
				},
			}
		},
	},
	videos: {
		nameKey: 'videos' as const satisfies PageNameKey,
		path: '/videos',
		video(videoId: string | number, withDetails?: boolean) {
			const detailsParam = withDetails ? '?details' : ''

			return {
				nameKey: 'video' as const satisfies PageNameKey,
				path: '/videos/' + videoId + detailsParam,
			}
		},
	},
	aiDialogues: {
		nameKey: 'aiDialogues' as const satisfies PageNameKey,
		path: '/dialogues',
		dialog(dialogId: number | string) {
			return {
				nameKey: 'aiDialogue' as const satisfies PageNameKey,
				path: '/dialogues/' + dialogId,
			}
		},
		article(learningLanguage: LanguageCode, scenarioSlug: string) {
			return {
				path: `/dialogues/articles/${learningLanguage}/${encodeURIComponent(scenarioSlug)}`,
			}
		},
	},
	exercises: {
		nameKey: 'exercises' as const satisfies PageNameKey,
		path: '/exercises',
	},
	myLessons: {
		nameKey: 'myLessons' as const satisfies PageNameKey,
		path: '/my-lessons',
		lesson(id: number) {
			return { path: `/my-lessons/${id}` }
		},
	},
	contacts: {
		nameKey: 'contacts' as const satisfies PageNameKey,
		path: '/contacts',
	},
	help: {
		nameKey: 'help' as const satisfies PageNameKey,
		path: '/help',
	},
	pricing: {
		nameKey: 'pricing' as const satisfies PageNameKey,
		path: '/pricing',
	},
	me: {
		nameKey: 'me' as const satisfies PageNameKey,
		path: '/me',
	},
	docs: {
		privacyPolicy: {
			nameKey: 'privacyPolicy' as const satisfies PageNameKey,
			path: '/docs/privacy-policy',
		},
		offer: {
			nameKey: 'offer' as const satisfies PageNameKey,
			path: '/docs/offer',
		},
		contentUsePolicy: {
			nameKey: 'contentUsePolicy' as const satisfies PageNameKey,
			path: '/docs/content-use-policy',
		},
	},
}

function createOAuthProviderUrls<NameKey extends PageNameKey>(config: {
	nameKey: NameKey
	authorizationUrl: string
	callbackPath: string
	scope: string
}) {
	return {
		getPermissions(input: { clientId: string; origin: string; state: string }) {
			const redirectUri = new URL(config.callbackPath, input.origin)
			const params = new URLSearchParams({
				client_id: input.clientId,
				response_type: 'code',
				scope: config.scope,
				redirect_uri: redirectUri.href,
				state: input.state,
			})

			return {
				nameKey: config.nameKey,
				path: `${config.authorizationUrl}?${params}`,
			}
		},
	}
}

/** Добавляет языковой префикс к пути: localizePath('en', '/books') → '/en/books' */
export function localizePath(locale: string, path: string): string {
	return `/${locale}${path === '/' ? '' : path}`
}

// ── Утилиты для работы с media ID ────────────────────────────────────────────

export function getMediaTypePrefixInUrl(mediaType: 'public' | 'private') {
	return mediaType === 'public' ? 'p' : 'u'
}

export function createMediaIdUrl(mediaId: string | number, mediaType: 'public' | 'private') {
	return getMediaTypePrefixInUrl(mediaType) + mediaId
}

export function getMediaTypeByUrlMediaId(
	urlMediaId: ParamValue | undefined | null | string,
): null | 'public' | 'private' {
	if (!urlMediaId || typeof urlMediaId !== 'string') return null

	return urlMediaId.startsWith('p') ? 'public' : 'private'
}

export function extractMediaIdFromUrlBookId(urlMediaId: ParamValue | undefined | null | string): null | number {
	if (!urlMediaId || typeof urlMediaId !== 'string') return null

	const mediaIdStr = urlMediaId.slice(1)
	return parseInt(mediaIdStr)
}
