import { bookConfig } from '@/entities/book/lib/bookConfig'
import { BookModel } from '@/entities/book/repository/BooksRepository'
import MediaCardButton from '@/entities/mediaCard/MediaCard/MediaCardButton'
import MediaCardWrapper from '@/entities/mediaCard/MediaCardWrapper/MediaCardWrapper'
import { InfoIcon } from '@/shared/ui/icons/common/InfoIcon'
import LanguageSwitch from '@/shared/ui/LanguageSwitch/LanguageSwitch'
import ItemsGrid from '@/shared/ui/media/ItemsGrid/ItemsGrid'
import { useLanguagesToLearn } from '@/shared/utils/useLanguagesToLearn'
import { getBookCardsConfig } from './fn/getBookCardsConfig'
import { useLanguageChange } from './fn/useLanguageChange'
import './PublicBooksList.scss'

type PublicBooksList = {
	books: BookModel[]
}

function PublicBooksList(props: PublicBooksList) {
	const { books } = props

	const languagesToLearn = useLanguagesToLearn()
	const languages = Array.from(new Set(books.map((book) => book.languageCode))).filter((code) =>
		languagesToLearn.includes(code),
	)
	const { currentLang, onLanguageChange } = useLanguageChange(languages)

	if (!currentLang) return null

	const bookCardsConfig = getBookCardsConfig(books, currentLang)

	return (
		<div className='public-books-list'>
			<LanguageSwitch languages={languages} currentLang={currentLang} onChange={onLanguageChange} />
			<ItemsGrid>
				{bookCardsConfig.map((book) => {
					return (
						<MediaCardWrapper key={book.id} actionUrl={book.actionUrl} actionIcon={<InfoIcon />}>
							<MediaCardButton
								title={book.name}
								subTitle={book.subName}
								url={book.url}
								coverUrl={book.coverUrl}
								defaultMediaName={bookConfig.emptyBookName}
							/>
						</MediaCardWrapper>
					)
				})}
			</ItemsGrid>
		</div>
	)
}

export default PublicBooksList
