import {
	Body,
	Controller,
	Get,
	Header,
	HttpCode,
	Param,
	ParseIntPipe,
	Post,
	Query,
	Req,
	UseGuards,
} from '@nestjs/common'
import { CommandBus } from '@nestjs/cqrs'
import { ApiTags } from '@nestjs/swagger'
import { Request } from 'express'
import { CheckTranslationCommand } from 'features/exercises/CheckTranslation.command'
import { GetExerciseReviewCommand } from 'features/exercises/GetExerciseReview.command'
import { GetExerciseStatsCommand } from 'features/exercises/GetExerciseStats.command'
import { RevealTranslationCommand } from 'features/exercises/RevealTranslation.command'
import { CheckSessionCookieGuard } from 'infrastructure/guards/checkSessionCookie.guard'
import type { ExerciseStats, ReviewSentence } from 'models/lessons/exercise.out.model'
import type { LessonTranslation } from 'models/lessons/lesson.out.model'
import { CheckTranslationInput, ReviewAttempt, ReviewInput } from './input/exercise.input'
import { ApiCheckTranslation, ApiExerciseStats, ApiReveal, ApiReview } from './openAPI.decorators'

@ApiTags('Exercises')
@Controller()
@UseGuards(CheckSessionCookieGuard)
export class ExercisesController {
	constructor(private readonly commands: CommandBus) {}

	@ApiExerciseStats()
	@Header('Cache-Control', 'private, no-store')
	@Get('exercises/stats')
	stats(@Req() req: Request): Promise<ExerciseStats[]> {
		return this.commands.execute(new GetExerciseStatsCommand(req.user!.id))
	}

	@ApiReview()
	@Header('Cache-Control', 'private, no-store')
	@Get('exercises/review')
	review(@Req() req: Request, @Query() input: ReviewInput): Promise<ReviewSentence[]> {
		return this.commands.execute(new GetExerciseReviewCommand(req.user!.id, input.language))
	}

	@ApiCheckTranslation()
	@HttpCode(200)
	@Post('exercise-sentences/:id/check')
	check(
		@Req() req: Request,
		@Param('id', ParseIntPipe) id: number,
		@Body() input: CheckTranslationInput,
	): Promise<LessonTranslation> {
		return this.commands.execute(new CheckTranslationCommand(req.user!.id, id, input))
	}

	@ApiReveal()
	@HttpCode(204)
	@Post('exercise-sentences/:id/reveal')
	reveal(@Req() req: Request, @Param('id', ParseIntPipe) id: number, @Body() input: ReviewAttempt): Promise<void> {
		return this.commands.execute(new RevealTranslationCommand(req.user!.id, id, input.revision))
	}
}
