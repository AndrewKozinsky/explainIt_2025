import { AiDialogueScenarioGroupApi } from '@/entities/aiDialogueScenarioGroup/repository/AiDialogueScenarioGroupApi'
import type {
	AiDialogueScenarioGroupRepository,
	PublicAiDialogueScenarioModel,
} from '@/entities/aiDialogueScenarioGroup/repository/AiDialogueScenarioGroupRepository'
import { aiDialogueScenarioArticleControllerGetArticle } from '@/shared/api/generated/ai-dialogue-scenario-article/ai-dialogue-scenario-article'
import { ApiError } from '@/shared/api/mutator'
import { type ApiResult, executeApiCall } from '@/shared/utils/fetchData/executeApiCall'
import type { AiDialogueScenarioArticleModel } from '../AiDialogueScenarioModel'
import type { AiDialogueScenarioRepository, GetAiDialogueScenarioArticleParams } from './AiDialogueScenarioRepository'

/** Публичные сценарии доступны через существующий API групп. */
export class AiDialogueScenarioApi implements AiDialogueScenarioRepository {
	constructor(private readonly groups: AiDialogueScenarioGroupRepository = new AiDialogueScenarioGroupApi()) {}

	async getPublicScenarios(signal?: AbortSignal): Promise<ApiResult<PublicAiDialogueScenarioModel[]>> {
		const result = await this.groups.getAiDialogueScenarioGroups(signal)

		if (result.error || result.errors) {
			return {
				error: result.error,
				errors: result.errors,
				data: null as unknown as PublicAiDialogueScenarioModel[],
			}
		}

		return { error: null, errors: null, data: result.data.flatMap((group) => group.scenarios) }
	}

	getPublicScenarioArticle({
		scenarioSlug,
		learningLanguage,
		locale,
	}: GetAiDialogueScenarioArticleParams): Promise<ApiResult<AiDialogueScenarioArticleModel | null>> {
		return executeApiCall(async () => {
			try {
				const response = await aiDialogueScenarioArticleControllerGetArticle(
					encodeURIComponent(scenarioSlug),
					learningLanguage,
					{ headers: { 'Accept-Language': locale } },
				)

				return { data: response.data ?? null }
			} catch (error) {
				if (error instanceof ApiError && error.status === 404) return { data: null }
				throw error
			}
		})
	}
}
