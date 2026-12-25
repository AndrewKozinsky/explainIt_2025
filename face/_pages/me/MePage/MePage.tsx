import { useTranslations } from 'next-intl'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import { PageHeader } from '@/shared/ui/pageRelated/PageHeader/PageHeader'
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
				<PageHeader header={t(pageUrls.me.nameKey)} />
				{isGuest ? <MeGuestSignIn /> : <MePageContent />}
			</PageContentWrapper>
		</PageWrapper>
	)
}

export default MePage
