import { applyDecorators } from '@nestjs/common'
import { ApiHeader, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger'
import { AiDialogueScenarioArticleOutModel } from 'models/aiDialogueScenarioArticle/aiDialogueScenarioArticle.out.model'
import { LanguageCode } from 'prisma/generated/enums'

export function ApiGetAiDialogueScenarioArticle() {
	return applyDecorators(
		ApiOperation({ summary: 'Get an article for a public AI dialogue scenario' }),
		ApiParam({ name: 'scenarioSlug', type: String }),
		ApiParam({ name: 'learningLanguage', enum: LanguageCode }),
		ApiHeader({ name: 'Accept-Language', description: 'Language of the explanations', required: false }),
		ApiOkResponse({ type: AiDialogueScenarioArticleOutModel }),
		ApiNotFoundResponse({ description: 'Article unavailable for this scenario and language pair' }),
	)
}
