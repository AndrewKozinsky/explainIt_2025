/** Public assets use a separate origin and never require a signed URL. */
export function getPublicFileUrl(key: string, region: 'intl' | 'ru' | undefined): string {
	const origin = region === 'ru' ? 'https://explain-files.s3.cloud.ru' : 'https://files.immersia.site'

	return `${origin}/${key.split('/').map(encodeURIComponent).join('/')}`
}
