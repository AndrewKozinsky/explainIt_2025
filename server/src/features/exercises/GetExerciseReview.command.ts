import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { ExerciseRepository } from 'repo/exercise.repository'
import type { LanguageCode } from 'prisma/generated/enums'

export class GetExerciseReviewCommand implements ICommand {
	constructor(
		readonly userId: number,
		readonly language: LanguageCode,
	) {}
}

@CommandHandler(GetExerciseReviewCommand)
export class GetExerciseReviewHandler implements ICommandHandler<GetExerciseReviewCommand> {
	constructor(private readonly exercises: ExerciseRepository) {}

	async execute({ userId, language }: GetExerciseReviewCommand) {
		return this.exercises.review(userId, language)
	}
}
