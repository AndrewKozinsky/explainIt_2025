import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { LessonLibraryRepository } from 'repo/lessonLibrary.repository'

export class GetUserLessonsCommand implements ICommand {
	constructor(readonly userId: number) {}
}

@CommandHandler(GetUserLessonsCommand)
export class GetUserLessonsHandler implements ICommandHandler<GetUserLessonsCommand> {
	constructor(private readonly lessons: LessonLibraryRepository) {}

	async execute({ userId }: GetUserLessonsCommand) {
		return this.lessons.list(userId)
	}
}
