import { useTranslations } from 'next-intl'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import { PageHeader } from '@/shared/ui/pageRelated/PageHeader/PageHeader'
import { PageWrapper } from '@/shared/ui/pageRelated/PageWrapper/PageWrapper'
import { pageUrls } from '@/shared/utils/pageUrls'
import LessonLibrary from '@/widgets/myLessons/LessonLibrary/LessonLibrary'

export default function MyLessonsPage() {
	const tPageUrls = useTranslations('pageUrls')

	return (
		<PageWrapper withTop withBottom>
			<PageContentWrapper>
				<BreadCrumbs />
				<PageHeader header={tPageUrls(pageUrls.myLessons.nameKey)} />
				<LessonLibrary />
			</PageContentWrapper>
		</PageWrapper>
	)
}
