import { Region } from 'types/region'

/** Public assets use a separate origin and never require a signed URL. */
export function getPublicFileUrl(key: string, region: Region | undefined): string {
	const origin = region === Region.Ru ? 'https://explain-files.s3.cloud.ru' : 'https://files.immersia.site'

	return `${origin}/${key.split('/').map(encodeURIComponent).join('/')}`
}
