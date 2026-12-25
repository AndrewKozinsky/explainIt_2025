import { InjectQueue } from '@nestjs/bullmq'
import { BadRequestException, ServiceUnavailableException } from '@nestjs/common'
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs'
import { Queue } from 'bullmq'
import { LessonRepository, type LessonRequest } from 'repo/lesson.repository'
import { UserBalanceService } from 'features/billing/UserBalance.service'
import { QueueNames } from 'infrastructure/queues/queueNames'

export type LessonJob = { lessonId: number }

export class CreateLessonCommand {
	constructor(
		readonly userId: number,
		readonly input: LessonRequest,
	) {}
}

@CommandHandler(CreateLessonCommand)
export class CreateLessonHandler implements ICommandHandler<CreateLessonCommand> {
	constructor(
		private readonly lessons: LessonRepository,
		private readonly balance: UserBalanceService,
		@InjectQueue(QueueNames.LESSON_GENERATION) private readonly queue: Queue<LessonJob>,
	) {}

	async execute({ userId, input }: CreateLessonCommand) {
		if (input.nativeLanguageCode === input.learningLanguageCode) {
			throw new BadRequestException('LESSON_LANGUAGES_MUST_DIFFER')
		}

		await this.balance.ensurePositiveBalanceOrThrow(userId, 'lessonGeneration')

		const lesson = await this.lessons.create(userId, input)

		try {
			await this.queue.add('generate', { lessonId: lesson.id }, { jobId: `lesson-${lesson.id}` })
		} catch {
			// Таймаут Redis возможен и после фактической доставки задания.
			if (await this.lessons.fail(lesson.id, 'pending')) {
				throw new ServiceUnavailableException('LESSON_QUEUE_UNAVAILABLE')
			}
		}

		return lesson
	}
}
