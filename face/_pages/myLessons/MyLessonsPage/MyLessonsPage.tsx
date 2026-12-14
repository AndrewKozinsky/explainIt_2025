import { useTranslations } from 'next-intl'
import Header from '@/shared/ui/Header/Header'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import { PageWrapper } from '@/shared/ui/pageRelated/PageWrapper/PageWrapper'
import { pageUrls } from '@/shared/utils/pageUrls'
import MyLessonsLegend from '@/widgets/myLessons/MyLessonsLegend/MyLessonsLegend'

export default function MyLessonsPage() {
	const tPageUrls = useTranslations('pageUrls')

	return (
		<PageWrapper withTop withBottom>
			<PageContentWrapper>
				<BreadCrumbs />
				<Header>{tPageUrls(pageUrls.myLessons.nameKey)}</Header>
				<MyLessonsLegend />
			</PageContentWrapper>
		</PageWrapper>
	)
}
