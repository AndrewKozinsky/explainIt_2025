import { Controller, Get, Header, Param, ParseEnumPipe } from '@nestjs/common'
import { CommandBus } from '@nestjs/cqrs'
import { ApiTags } from '@nestjs/swagger'
import { Language } from 'utils/languages'
import { GetAiDialogueScenarioArticleCommand } from 'features/aiDialogueScenarioArticle/GetAiDialogueScenarioArticle.command'
import { RequestLocale } from 'infrastructure/requestLocale/requestLocale.decorator'
import { AiDialogueScenarioArticleOutModel } from 'models/aiDialogueScenarioArticle/aiDialogueScenarioArticle.out.model'
import { LanguageCode } from 'prisma/generated/enums'
import { ApiGetAiDialogueScenarioArticle } from './openAPI.decorators'

@ApiTags('AiDialogueScenarioArticle')
@Controller('ai-dialogue-scenario')
export class AiDialogueScenarioArticleController {
	constructor(private readonly commandBus: CommandBus) {}

	@ApiGetAiDialogueScenarioArticle()
	@Header('Vary', 'Accept-Language')
	@Get(':scenarioSlug/articles/:learningLanguage')
	async getArticle(
		@Param('scenarioSlug') scenarioSlug: string,
		@Param('learningLanguage', new ParseEnumPipe(LanguageCode)) learningLanguage: Language,
		@RequestLocale() locale: Language,
	): Promise<AiDialogueScenarioArticleOutModel> {
		return this.commandBus.execute(new GetAiDialogueScenarioArticleCommand(scenarioSlug, learningLanguage, locale))
	}
}
