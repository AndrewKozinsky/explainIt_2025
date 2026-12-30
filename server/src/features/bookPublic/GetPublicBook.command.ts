import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { BookQueryRepository } from 'repo/book/book.queryRepository'
import { Language } from 'utils/languages'

export class GetPublicBookCommand implements ICommand {
	constructor(
		public bookId: number,
		public locale: Language,
	) {}
}

@CommandHandler(GetPublicBookCommand)
export class GetBookPublicHandler implements ICommandHandler<GetPublicBookCommand> {
	constructor(private bookQueryRepository: BookQueryRepository) {}

	async execute(command: GetPublicBookCommand) {
		const { bookId } = command

		return await this.bookQueryRepository.getPublicBookById(bookId, command.locale)
	}
}
