import MainPageBooksBenefits from '../MainPageBooksBenefits/MainPageBooksBenefits'
import MainPageBooksHeader from '../MainPageBooksHeader/MainPageBooksHeader'
import MainPageDemoChapter from '../MainPageDemoChapter/MainPageDemoChapter'

export default function BooksMainPage() {
	return (
		<main className='main-page'>
			<MainPageBooksHeader />
			<MainPageDemoChapter />
			<MainPageBooksBenefits />
		</main>
	)
}
