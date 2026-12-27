import MainPageBooksBenefits from '../MainPageBooksBenefits/MainPageBooksBenefits'
import MainPageBooksHeader from '../MainPageBooksHeader/MainPageBooksHeader'
import MainPageBooksLanguages from '../MainPageBooksLanguages/MainPageBooksLanguages'
import MainPageBooksUpload from '../MainPageBooksUpload/MainPageBooksUpload'
import MainPageDemoChapter from '../MainPageDemoChapter/MainPageDemoChapter'
import MainPageFaq from '../MainPageFaq/MainPageFaq'
import MainPagePublicBooks from '../MainPagePublicBooks/MainPagePublicBooks'

export default function BooksMainPage() {
	return (
		<main className='main-page'>
			<div />
			<MainPageBooksHeader />
			<MainPageDemoChapter />
			<MainPageBooksBenefits />
			<MainPageBooksLanguages />
			<MainPageBooksUpload />
			<MainPagePublicBooks />
			<MainPageFaq />
		</main>
	)
}
