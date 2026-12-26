import { Fragment } from 'react'
import { useLocale } from 'next-intl'
import { filesUrls } from '@/shared/utils/filesUrls'
import { getLocalizedLanguageName } from '@/shared/utils/languages'
import { useLanguagesToLearn } from '@/shared/utils/useLanguagesToLearn'
import './MainPageBooksLanguages.scss'

export default function MainPageBooksLanguages() {
	const locale = useLocale()
	const languagesToLearn = useLanguagesToLearn()

	return (
		<ul className='main-page-books-languages'>
			{languagesToLearn.map((code) => (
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
