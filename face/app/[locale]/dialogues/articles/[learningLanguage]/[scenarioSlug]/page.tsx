import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { routing } from '@/i18n/routing'
import { aiDialogueScenarioArticleControllerGetArticle } from '@/shared/api/generated/ai-dialogue-scenario-article/ai-dialogue-scenario-article'
import { ApiError } from '@/shared/api/mutator'
import AiDialogueScenarioArticlePage from '_pages/aiDialogueScenarioArticle/AiDialogueScenarioArticlePage/AiDialogueScenarioArticlePage'

type Props = {
	params: Promise<{ locale: string; learningLanguage: string; scenarioSlug: string }>
}

export default async function Page({ params }: Props) {
	const { locale, learningLanguage, scenarioSlug } = await params
	if (!hasLocale(routing.locales, locale) || !hasLocale(routing.locales, learningLanguage)) notFound()

	const article = await aiDialogueScenarioArticleControllerGetArticle(
		encodeURIComponent(scenarioSlug),
		learningLanguage,
		{
			headers: { 'Accept-Language': locale },
		},
	).catch((error: unknown) => {
		if (error instanceof ApiError && error.status === 404) notFound()
		throw error
	})

	if (article.status === 404) notFound()

	return <AiDialogueScenarioArticlePage text={article.data.text} />
}
