import MainPageDemoChapter from '../MainPageDemoChapter/MainPageDemoChapter'
import BooksHero from './BooksHero'

export default function BooksMainPage() {
	return (
		<main className='main-page'>
			<BooksHero />
			<MainPageDemoChapter />
		</main>
	)
}
