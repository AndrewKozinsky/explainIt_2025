import { Module } from '@nestjs/common'
import { CqrsModule } from '@nestjs/cqrs'
import { AiDialogueScenarioRepository } from 'repo/aiDialogueScenario/aiDialogueScenario.repository'
import { PrismaService } from 'db/prisma.service'
import { GetAiDialogueScenarioArticleHandler } from 'features/aiDialogueScenarioArticle/GetAiDialogueScenarioArticle.command'
import { AiDialogueScenarioArticleController } from './aiDialogueScenarioArticle.controller'

@Module({
	imports: [CqrsModule],
	controllers: [AiDialogueScenarioArticleController],
	providers: [PrismaService, AiDialogueScenarioRepository, GetAiDialogueScenarioArticleHandler],
})
export class AiDialogueScenarioArticleModule {}
