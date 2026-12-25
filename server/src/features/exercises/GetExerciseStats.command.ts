import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { ExerciseRepository } from 'repo/exercise.repository'

export class GetExerciseStatsCommand implements ICommand {
	constructor(readonly userId: number) {}
}

@CommandHandler(GetExerciseStatsCommand)
export class GetExerciseStatsHandler implements ICommandHandler<GetExerciseStatsCommand> {
	constructor(private readonly exercises: ExerciseRepository) {}

	async execute({ userId }: GetExerciseStatsCommand) {
		return this.exercises.stats(userId)
	}
}
