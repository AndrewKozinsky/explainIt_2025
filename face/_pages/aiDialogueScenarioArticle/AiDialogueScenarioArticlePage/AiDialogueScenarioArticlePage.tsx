import { useTranslations } from 'next-intl'
import Header from '@/shared/ui/Header/Header'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import { pageUrls } from '@/shared/utils/pageUrls'
import AiDialogueScenarioArticleContent from '@/widgets/aiDialogue/aiDialogueScenario/AiDialogueScenarioArticleContent/AiDialogueScenarioArticleContent'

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
			<AiDialogueScenarioArticleContent content={articleData} />
		</PageContentWrapper>
	)
}
