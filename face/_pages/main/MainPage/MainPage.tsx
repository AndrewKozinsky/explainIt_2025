import { PageWrapper } from '@/shared/ui/pageRelated/PageWrapper/PageWrapper'
import DialoguesMainPage from '@/widgets/mainPage/DialoguesMainPage/DialoguesMainPage'
import './MainPage.scss'

export default function MainPage() {
	return (
		<PageWrapper withTop withBottom>
			<DialoguesMainPage />
		</PageWrapper>
	)
}
