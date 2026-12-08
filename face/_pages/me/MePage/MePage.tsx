import { useTranslations } from 'next-intl'
import Header from '@/shared/ui/Header/Header'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import { PageWrapper } from '@/shared/ui/pageRelated/PageWrapper/PageWrapper'
import { pageUrls } from '@/shared/utils/pageUrls'
import MePageContent from '_pages/me/MePageContent/MePageContent'
import MeGuestSignIn from './MeGuestSignIn'

function MePage({ isGuest = false }: { isGuest?: boolean }) {
	const t = useTranslations('pageUrls')

	return (
		<PageWrapper withTop withBottom>
			<PageContentWrapper>
				<BreadCrumbs />
				<Header>{t(pageUrls.me.nameKey)}</Header>
				{isGuest ? <MeGuestSignIn /> : <MePageContent />}
			</PageContentWrapper>
		</PageWrapper>
	)
}

export default MePage
