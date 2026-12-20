import { BadRequestException, NotFoundException, ServiceUnavailableException } from '@nestjs/common'
import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { ExerciseRepository } from 'repo/exercise.repository'
import { OpenAIModels } from 'types/AIModels'
import { UserBalanceService } from 'features/billing/UserBalance.service'
import { normalizeTranslation } from 'features/lessons/lessonContent'
import { LlmAdapterService } from 'infrastructure/llmProviderAdapter/LlmAdapter.service'
import type { LessonTranslation } from 'models/lessons/lesson.out.model'
import { assessment, checkPrompt } from './translation'
import type { CheckTranslationInput } from 'routes/exercises/input/exercise.input'

export class CheckTranslationCommand implements ICommand {
	constructor(
		readonly userId: number,
		readonly sentenceId: number,
		readonly input: CheckTranslationInput,
	) {}
}

@CommandHandler(CheckTranslationCommand)
export class CheckTranslationHandler implements ICommandHandler<CheckTranslationCommand> {
	private readonly pending = new Map<string, Promise<LessonTranslation>>()

	constructor(
		private readonly repo: ExerciseRepository,
		private readonly llm: LlmAdapterService,
		private readonly balance: UserBalanceService,
	) {}

	async execute({ userId, sentenceId, input }: CheckTranslationCommand) {
		const text = normalizeTranslation(input.text)
		if (!text) throw new BadRequestException()

		const key = JSON.stringify([userId, sentenceId, text])
		let task = this.pending.get(key)
		if (!task) {
			task = this.evaluate(userId, sentenceId, text).finally(() => this.pending.delete(key))
			this.pending.set(key, task)
		}

		const result = await task
		if (input.revision != null) await this.repo.record(userId, sentenceId, input.revision, result.verdict)

		return result
	}

	private async evaluate(userId: number, sentenceId: number, text: string) {
		const sentence = await this.repo.sentence(userId, sentenceId)
		if (!sentence) throw new NotFoundException()

		const known = await this.repo.translation(sentenceId, text)
		if (known) return known

		await this.balance.ensurePositiveBalanceOrThrow(userId, 'exerciseTranslationCheck')
		const content = JSON.stringify({
			native: sentence.nativeLanguageCode,
			target: sentence.learningLanguageCode,
			topic: sentence.lessonTitle,
			source: sentence.text,
			guidance: sentence.guidance,
			references: await this.repo.references(sentenceId),
			translation: text,
		})

		const output = await this.llm.generate({
			model: OpenAIModels.Mini,
			reasoningEffort: 'low',
			responseFormat: 'json_object',
			timeoutMs: 45000,
			messages: [
				{ role: 'system', content: checkPrompt },
				{ role: 'user', content },
			],
		})

		await this.balance.chargeLlm({
			userId,
			feature: 'exerciseTranslationCheck',
			model: output.model,
			usage: output,
		})

		try {
			const result = assessment.parse(JSON.parse(output.content))
			return this.repo.save(sentenceId, { text, ...result })
		} catch {
			throw new ServiceUnavailableException('INVALID_TRANSLATION_ASSESSMENT')
		}
	}
}
