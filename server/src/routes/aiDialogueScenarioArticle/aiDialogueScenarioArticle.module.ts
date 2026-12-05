import { Module } from '@nestjs/common'
import { CqrsModule } from '@nestjs/cqrs'
import { GetAiDialogueScenarioArticleHandler } from 'features/aiDialogueScenarioArticle/GetAiDialogueScenarioArticle.command'
import { AiDialogueScenarioArticleController } from './aiDialogueScenarioArticle.controller'

@Module({
	imports: [CqrsModule],
	controllers: [AiDialogueScenarioArticleController],
	providers: [GetAiDialogueScenarioArticleHandler],
})
export class AiDialogueScenarioArticleModule {}
