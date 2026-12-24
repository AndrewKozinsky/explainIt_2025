import { useTranslations } from 'next-intl'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import { PageHeader } from '@/shared/ui/pageRelated/PageHeader/PageHeader'
import { PageWrapper } from '@/shared/ui/pageRelated/PageWrapper/PageWrapper'
import { pageUrls } from '@/shared/utils/pageUrls'
import ExerciseReview from '@/widgets/exercises/ExerciseReview/ExerciseReview'

export default function ExercisesPage() {
	const t = useTranslations('pageUrls')

	return (
		<PageWrapper withTop withBottom>
			<PageContentWrapper>
				<BreadCrumbs />
				<PageHeader header={t(pageUrls.exercises.nameKey)} />
				<ExerciseReview />
			</PageContentWrapper>
		</PageWrapper>
	)
}
