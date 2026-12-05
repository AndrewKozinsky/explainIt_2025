import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { aiDialogueScenarioService } from '@/entities/aiDialogueScenario/AiDialogueScenarioService'
import { routing } from '@/i18n/routing'
import { unwrapApiResult } from '@/shared/utils/fetchData/unwrapApiResult'
import AiDialogueScenarioArticlePage from '_pages/aiDialogueScenarioArticle/AiDialogueScenarioArticlePage/AiDialogueScenarioArticlePage'

type Props = {
	params: Promise<{ locale: string; learningLanguage: string; scenarioSlug: string }>
}

export default async function Page({ params }: Props) {
	const { locale, learningLanguage, scenarioSlug } = await params

	if (!hasLocale(routing.locales, locale) || !hasLocale(routing.locales, learningLanguage)) {
		notFound()
	}

	const article = await unwrapApiResult(
		aiDialogueScenarioService.getPublicScenarioArticle({ scenarioSlug, learningLanguage, locale }),
	)

	if (article === null) {
		notFound()
	}

	return <AiDialogueScenarioArticlePage scenarioName={article.scenarioName} articleData={article.articleData} />
}
