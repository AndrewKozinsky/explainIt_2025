import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { BookQueryRepository } from 'repo/book/book.queryRepository'
import { Language } from 'utils/languages'

export class GetPublicBooksCommand implements ICommand {
	constructor(public locale: Language) {}
}

@CommandHandler(GetPublicBooksCommand)
export class GetBooksPublicHandler implements ICommandHandler<GetPublicBooksCommand> {
	constructor(private bookQueryRepository: BookQueryRepository) {}

	async execute(command: GetPublicBooksCommand) {
		return await this.bookQueryRepository.getPublicBooks(command.locale)
	}
}
