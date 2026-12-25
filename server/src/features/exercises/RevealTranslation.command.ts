import { NotFoundException } from '@nestjs/common'
import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { ExerciseRepository } from 'repo/exercise.repository'

export class RevealTranslationCommand implements ICommand {
	constructor(
		readonly userId: number,
		readonly sentenceId: number,
		readonly revision: number,
	) {}
}

@CommandHandler(RevealTranslationCommand)
export class RevealTranslationHandler implements ICommandHandler<RevealTranslationCommand> {
	constructor(private readonly exercises: ExerciseRepository) {}

	async execute({ userId, sentenceId, revision }: RevealTranslationCommand) {
		const sentence = await this.exercises.sentence(userId, sentenceId)
		if (!sentence) {
			throw new NotFoundException()
		}

		await this.exercises.record(userId, sentenceId, revision, 'incorrect')
	}
}
