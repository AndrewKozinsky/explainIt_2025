import type { PublicAiDialogueScenarioModel } from '@/entities/aiDialogueScenarioGroup/repository/AiDialogueScenarioGroupRepository'
import type { ApiResult } from '@/shared/utils/fetchData/executeApiCall'
import type { LanguageCode } from '@/shared/utils/languages'
import type { AiDialogueScenarioArticleModel } from '../AiDialogueScenarioModel'

export type GetAiDialogueScenarioArticleParams = {
	scenarioSlug: string
	learningLanguage: LanguageCode
	locale: LanguageCode
}

export type AiDialogueScenarioRepository = {
	getPublicScenarios(signal?: AbortSignal): Promise<ApiResult<PublicAiDialogueScenarioModel[]>>
	getPublicScenarioArticle(
		params: GetAiDialogueScenarioArticleParams,
	): Promise<ApiResult<AiDialogueScenarioArticleModel | null>>
}
