import { NotFoundException } from '@nestjs/common'
import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { LessonLibraryRepository } from 'repo/lessonLibrary.repository'

export class DeleteLessonCommand implements ICommand {
	constructor(
		readonly userId: number,
		readonly lessonId: number,
	) {}
}

@CommandHandler(DeleteLessonCommand)
export class DeleteLessonHandler implements ICommandHandler<DeleteLessonCommand> {
	constructor(private readonly lessons: LessonLibraryRepository) {}

	async execute({ userId, lessonId }: DeleteLessonCommand) {
		if (lessonId < 1 || lessonId > 2147483647) throw new NotFoundException()

		const removed = await this.lessons.remove(userId, lessonId)
		if (!removed) throw new NotFoundException()
	}
}
