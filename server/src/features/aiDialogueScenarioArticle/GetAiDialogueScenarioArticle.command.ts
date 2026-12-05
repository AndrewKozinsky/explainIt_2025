import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { NotFoundException } from '@nestjs/common'
import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { Language } from 'utils/languages'
import { AiDialogueScenarioArticleOutModel } from 'models/aiDialogueScenarioArticle/aiDialogueScenarioArticle.out.model'

export class GetAiDialogueScenarioArticleCommand implements ICommand {
	constructor(
		public readonly scenarioSlug: string,
		public readonly learningLanguage: Language,
		public readonly locale: Language,
	) {}
}

@CommandHandler(GetAiDialogueScenarioArticleCommand)
export class GetAiDialogueScenarioArticleHandler implements ICommandHandler<GetAiDialogueScenarioArticleCommand> {
	async execute(command: GetAiDialogueScenarioArticleCommand): Promise<AiDialogueScenarioArticleOutModel> {
		const { scenarioSlug, learningLanguage, locale } = command
		if (learningLanguage === locale || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(scenarioSlug)) {
			throw new NotFoundException('Article not found')
		}

		// Docker монтирует исходники в локальных режимах, поэтому читаем актуальные тексты из src.
		const readsSourceFiles = ['localdev', 'localtest'].includes(process.env.MODE ?? '')
		const articlesDirectory = readsSourceFiles
			? join(process.cwd(), 'src', 'features', 'aiDialogueScenarioArticle', 'articles')
			: join(__dirname, 'articles')

		const path = join(articlesDirectory, scenarioSlug, `${locale}-${learningLanguage}.txt`)

		try {
			const text = await readFile(path, 'utf8')
			return { text: text.trim() }
		} catch (error) {
			if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
				throw new NotFoundException('Article not found')
			}

			throw error
		}
	}
}
