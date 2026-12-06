import { queryOptions, skipToken } from '@tanstack/react-query'
import { unwrapApiResult } from '@/shared/utils/fetchData/unwrapApiResult'
import { aiDialogueScenarioService, type AiDialogueScenarioService } from './AiDialogueScenarioService'
import type { GetAiDialogueScenarioArticleParams } from './repository/AiDialogueScenarioRepository'

type PublicScenarioArticleQueryParams = Omit<GetAiDialogueScenarioArticleParams, 'scenarioSlug'> & {
	scenarioSlug: string | null
}

export const aiDialogueScenarioQueryKeys = {
	all: ['ai-dialogue-scenario'] as const,
	publicArticle: (params: PublicScenarioArticleQueryParams) =>
		[...aiDialogueScenarioQueryKeys.all, 'public-article', params] as const,
	publicCount: () => [...aiDialogueScenarioQueryKeys.all, 'public-count'] as const,
}

export class AiDialogueScenarioQueryFacade {
	constructor(private readonly service: AiDialogueScenarioService) {}

	getPublicScenarioArticle({ scenarioSlug, ...languages }: PublicScenarioArticleQueryParams) {
		return queryOptions({
			queryKey: aiDialogueScenarioQueryKeys.publicArticle({ scenarioSlug, ...languages }),
			queryFn:
				scenarioSlug && languages.learningLanguage !== languages.locale
					? () => unwrapApiResult(this.service.getPublicScenarioArticle({ scenarioSlug, ...languages }))
					: skipToken,
		})
	}

	getPublicScenarioCount() {
		return queryOptions({
			queryKey: aiDialogueScenarioQueryKeys.publicCount(),
			queryFn: ({ signal }) => unwrapApiResult(this.service.getPublicScenarioCount(signal)),
			refetchInterval: false,
			refetchOnWindowFocus: false,
			refetchOnReconnect: false,
		})
	}
}

export const aiDialogueScenarioQueries = new AiDialogueScenarioQueryFacade(aiDialogueScenarioService)
