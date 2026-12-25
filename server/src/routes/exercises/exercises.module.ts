import { Module } from '@nestjs/common'
import { CqrsModule } from '@nestjs/cqrs'
import { ExerciseRepository } from 'repo/exercise.repository'
import { UserRepository } from 'repo/user.repository'
import { PrismaService } from 'db/prisma.service'
import { CheckTranslationHandler } from 'features/exercises/CheckTranslation.command'
import { GetExerciseReviewHandler } from 'features/exercises/GetExerciseReview.command'
import { GetExerciseStatsHandler } from 'features/exercises/GetExerciseStats.command'
import { RevealTranslationHandler } from 'features/exercises/RevealTranslation.command'
import { CheckSessionCookieGuard } from 'infrastructure/guards/checkSessionCookie.guard'
import { LlmProviderModule } from 'infrastructure/llmProviderAdapter/llmProvider.module'
import { ExercisesController } from './exercises.controller'

@Module({
	imports: [CqrsModule, LlmProviderModule],
	controllers: [ExercisesController],
	providers: [
		PrismaService,
		UserRepository,
		CheckSessionCookieGuard,
		ExerciseRepository,
		GetExerciseStatsHandler,
		GetExerciseReviewHandler,
		CheckTranslationHandler,
		RevealTranslationHandler,
	],
})
export class ExercisesModule {}
