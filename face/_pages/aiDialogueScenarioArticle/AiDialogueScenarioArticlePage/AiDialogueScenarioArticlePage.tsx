import { useTranslations } from 'next-intl'
import Header from '@/shared/ui/Header/Header'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import StyledMarkdown from '@/shared/ui/StyledMarkdown/StyledMarkdown'
import { pageUrls } from '@/shared/utils/pageUrls'

type Props = {
	scenarioName: string
	articleData: string
}

export default function AiDialogueScenarioArticlePage({ scenarioName, articleData }: Props) {
	const t = useTranslations('pageUrls')

	return (
		<PageContentWrapper>
			<BreadCrumbs items={[{ name: t(pageUrls.aiDialogues.nameKey), path: pageUrls.aiDialogues.path }]} />
			<Header>{scenarioName}</Header>
			<StyledMarkdown content={articleData} />
		</PageContentWrapper>
	)
}
