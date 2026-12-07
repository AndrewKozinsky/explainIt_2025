import { useQuery } from '@tanstack/react-query'
import { useLocale } from 'next-intl'
import { aiDialogueScenarioQueries } from '@/entities/aiDialogueScenario/AiDialogueScenarioQueryFacade'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import type { LanguageCode } from '@/shared/utils/languages'
import AiDialogueScenarioArticleContent from '@/widgets/aiDialogue/aiDialogueScenario/AiDialogueScenarioArticleContent/AiDialogueScenarioArticleContent'
import './AiDialoguePracticeArticle.scss'

type Props = {
	scenarioSlug: string | null
	sourceLanguageCode: LanguageCode
	targetLanguageCode: LanguageCode
}

export default function AiDialoguePracticeArticle({ scenarioSlug, sourceLanguageCode, targetLanguageCode }: Props) {
	const locale = useLocale()

	const { data: article, error } = useQuery(
		aiDialogueScenarioQueries.getPublicScenarioArticle({
			scenarioSlug,
			learningLanguage: sourceLanguageCode,
			locale: locale === sourceLanguageCode ? targetLanguageCode : locale,
		}),
	)

	if (!article) return <StatusMessage type='error' text={error?.message} />

	return <AiDialogueScenarioArticleContent content={article.articleData} className='ai-dialogue-practice-article' />
}
