import Link from 'next/link'
import { getLocale } from 'next-intl/server'
import { localizePath, pageUrls } from '@/shared/utils/pageUrls'

export default async function NotFound() {
	const locale = await getLocale()

	return (
		<div>
			<h1>Page not found</h1>
			<Link href={localizePath(locale, pageUrls.main.path)}>To the main page</Link>
		</div>
	)
}
