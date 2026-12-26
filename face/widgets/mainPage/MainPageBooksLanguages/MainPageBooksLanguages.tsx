import { Fragment } from 'react'
import { useLocale } from 'next-intl'
import { filesUrls } from '@/shared/utils/filesUrls'
import { getLocalizedLanguageName, type LanguageCode } from '@/shared/utils/languages'
import './MainPageBooksLanguages.scss'

const bookLanguages: LanguageCode[] = ['en', 'de', 'fr', 'it', 'tr', 'es', 'ru']

export default function MainPageBooksLanguages() {
	const locale = useLocale()

	return (
		<ul className='main-page-books-languages'>
			{bookLanguages.map((code) => (
				<Fragment key={code}>
					<li className='main-page-books-languages__name'>{getLocalizedLanguageName(code, locale)}</li>
					<li className='main-page-books-languages__flag' aria-hidden='true'>
						<img
							className='main-page-books-languages__image'
							src={filesUrls.images.rectangularFlags[code]}
							width={51}
							height={38}
							alt=''
						/>
					</li>
				</Fragment>
			))}
		</ul>
	)
}
