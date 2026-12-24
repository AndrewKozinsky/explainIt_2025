import { useTranslations } from 'next-intl'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import { PageHeader } from '@/shared/ui/pageRelated/PageHeader/PageHeader'
import { PageWrapper } from '@/shared/ui/pageRelated/PageWrapper/PageWrapper'
import { pageUrls } from '@/shared/utils/pageUrls'
import PricingContent from '@/widgets/pricing/PricingContent/PricingContent'

/**
 * Страница тарифов. Возможности тарифов одинаковые, отличается только дневной лимит на ИИ.
 * Оплата пока не подключена: тарифы показываются, чтобы оценить интерес к подписке.
 */
function PricingPage() {
	const tPageUrls = useTranslations('pageUrls')

	return (
		<PageWrapper withTop withBottom>
			<PageContentWrapper>
				<BreadCrumbs />
				<PageHeader header={tPageUrls(pageUrls.pricing.nameKey)} />
				<PricingContent />
			</PageContentWrapper>
		</PageWrapper>
	)
}

export default PricingPage
