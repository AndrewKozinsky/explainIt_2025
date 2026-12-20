import { Processor, WorkerHost } from '@nestjs/bullmq'
import { Job } from 'bullmq'
import { LessonRepository } from 'repo/lesson.repository'
import { OpenAIModels } from 'types/AIModels'
import { UserBalanceService } from 'features/billing/UserBalance.service'
import { LlmAdapterService } from 'infrastructure/llmProviderAdapter/LlmAdapter.service'
import { QueueNames } from 'infrastructure/queues/queueNames'
import { parseArticle, parseDraft, parseExercises, simpleArticle } from './lessonContent'
import { lessonPrompts } from './lessonPrompts'
import type { LessonJob } from './CreateLesson.command'

@Processor(QueueNames.LESSON_GENERATION, { concurrency: 2 })
export class LessonGenerationProcessor extends WorkerHost {
	constructor(
		private readonly lessons: LessonRepository,
		private readonly llm: LlmAdapterService,
		private readonly balance: UserBalanceService,
	) {
		super()
	}

	async process(job: Job<LessonJob>) {
		const id = job.data.lessonId

		try {
			const lesson = await this.lessons.claim(id)

			if (!lesson) {
				// После потери блокировки BullMQ может вернуть уже оплаченную задачу в очередь.
				if (job.attemptsStarted > 1) await this.lessons.fail(id, 'generating')
				return
			}

			const prompts = lessonPrompts(lesson)
			const draft = parseDraft(await this.generate(lesson.author_id, prompts.draft, lesson.prompt, 'text'))
			const article =
				simpleArticle(draft) ??
				parseArticle(
					await this.generate(lesson.author_id, prompts.article, draft.markdown, 'json_object'),
					draft.exercises,
				)
			const exercises = parseExercises(
				await this.generate(lesson.author_id, prompts.exercises, JSON.stringify(draft), 'json_object'),
				draft.exercises,
			)

			await this.lessons.publish(id, { ...article, exercises })
		} catch (error) {
			if (!(await this.lessons.fail(id, 'generating'))) await this.lessons.fail(id, 'pending')
			throw error
		}
	}

	private async generate(userId: number, system: string, content: string, responseFormat: 'text' | 'json_object') {
		const output = await this.llm.generate({
			model: OpenAIModels.Mini,
			reasoningEffort: 'low',
			messages: [
				{ role: 'system', content: system },
				{ role: 'user', content },
			],
			responseFormat,
		})

		await this.balance.chargeLlm({ userId, feature: 'lessonGeneration', model: output.model, usage: output })

		return output.content
	}
}
