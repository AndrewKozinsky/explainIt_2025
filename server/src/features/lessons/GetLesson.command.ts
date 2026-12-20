import { NotFoundException } from '@nestjs/common'
import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { LessonLibraryRepository } from 'repo/lessonLibrary.repository'

export class GetLessonCommand implements ICommand {
	constructor(
		readonly userId: number,
		readonly lessonId: number,
	) {}
}

@CommandHandler(GetLessonCommand)
export class GetLessonHandler implements ICommandHandler<GetLessonCommand> {
	constructor(private readonly lessons: LessonLibraryRepository) {}

	async execute({ userId, lessonId }: GetLessonCommand) {
		if (lessonId < 1 || lessonId > 2147483647) throw new NotFoundException()

		const lesson = await this.lessons.getLesson(userId, lessonId)
		if (!lesson) {
			throw new NotFoundException()
		}

		return lesson
	}
}
