import { PageWrapper } from '@/shared/ui/pageRelated/PageWrapper/PageWrapper'
import BooksMainPage from '@/widgets/mainPage/BooksMainPage/BooksMainPage'
import './MainPage.scss'

export default function MainPage() {
	return (
		<PageWrapper withTop withBottom>
			<BooksMainPage />
		</PageWrapper>
	)
}
