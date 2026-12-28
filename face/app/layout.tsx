import React from 'react'
import { Google_Sans } from 'next/font/google'
import { getLocale, getTranslations } from 'next-intl/server'
import { getRuntimeRegion } from '@/shared/utils/getRuntimeRegion'
import type { Metadata } from 'next'

const googleSans = Google_Sans({
	subsets: ['latin', 'latin-ext', 'cyrillic'],
	style: ['normal', 'italic'],
	weight: 'variable',
	display: 'swap',
	adjustFontFallback: false,
	fallback: ['sans-serif'],
})

/** Заголовок вкладки, описание и ключевые слова сайта на языке интерфейса. Страницы могут задать свои */
export async function generateMetadata(): Promise<Metadata> {
	const locale = await getLocale()
	const t = await getTranslations({ locale, namespace: 'siteMeta' })
	const isRu = getRuntimeRegion() === 'ru'
	const siteName = isRu ? 'Explain it' : 'Immersia'
	const title = `${t('title')} | ${siteName}`
	const description = t('description')
	const images = [{ url: '/images/common/logo.png', width: 512, height: 512, alt: siteName }]

	return {
		metadataBase: new URL(isRu ? 'https://explainit.ru' : 'https://immersia.site'),
		title,
		description,
		openGraph: {
			type: 'website',
			url: './',
			siteName,
			title,
			description,
			images,
		},
		twitter: { card: 'summary', title, description, images },
		verification: {
			yandex: '1611c5fab3b46857',
		},
		keywords: t.raw('keywords') as string[],
		icons: {
			icon: '/favicon.svg',
		},
	}
}

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	const locale = await getLocale()

	return (
		<html lang={locale}>
			<head>
				<meta name='google-site-verification' content='5OljJ97EI98yn2tlM7Vziu_9l0c5ujOn8F3VxahktD4' />
				<meta name='yandex-verification' content='b8b37674c9ce501f' />
			</head>
			<body className={googleSans.className}>{children}</body>
		</html>
	)
}
