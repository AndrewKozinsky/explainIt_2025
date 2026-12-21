jest.mock('@nestjs/common', () => ({
	Injectable: () => () => undefined,
	Logger: class {},
	ServiceUnavailableException: class extends Error {},
}))
jest.mock('@nestjs/cqrs', () => ({ CommandHandler: () => () => undefined }))
jest.mock('@nestjs/bullmq', () => ({
	Processor: () => () => undefined,
	InjectQueue: () => () => undefined,
	WorkerHost: class {},
}))
jest.mock('repo/user.repository', () => ({ UserRepository: class {} }))
jest.mock('repo/lesson.repository', () => ({ LessonRepository: class {} }))
jest.mock('infrastructure/mainConfig/mainConfig.service', () => ({ MainConfigService: class {} }))
jest.mock('infrastructure/posthog/posthog.service', () => ({ PosthogService: class {} }))
jest.mock('infrastructure/redis/userBalanceNotifications.service', () => ({ UserBalanceNotifications: class {} }))
jest.mock('infrastructure/llmProviderAdapter/LlmAdapter.service', () => ({ LlmAdapterService: class {} }))

import { Job, Queue } from 'bullmq'
import { LessonRepository } from 'repo/lesson.repository'
import { OpenAIModels } from 'types/AIModels'
import { UserBalanceService } from 'features/billing/UserBalance.service'
import { LlmAdapterService } from 'infrastructure/llmProviderAdapter/LlmAdapter.service'
import { CreateLessonCommand, CreateLessonHandler, LessonJob } from './CreateLesson.command'
import { parseArticle, parseDraft, parseExercises, readArticle, simpleArticle } from './lessonContent'
import { LessonGenerationProcessor } from './LessonGeneration.processor'

const draft = '# Mind\n## Правило\nПосле mind нужна форма -ing.\n:::exercise one\n- Я не против подождать.\n:::'
const article = {
	title: 'Mind',
	blocks: [
		{ type: 'text', config: { children: 'После mind нужна форма -ing.' } },
		{ type: 'exercise', config: { exerciseKey: 'one' } },
	],
}
const sentence = {
	text: 'Я не против подождать.',
	guidance: null,
	translations: ['I don’t mind waiting.'],
}
const exercises = { exercises: [{ key: 'one', sentences: [sentence] }] }
const command = new CreateLessonCommand(7, { prompt: 'mind', nativeLanguageCode: 'ru', learningLanguageCode: 'en' })
const job = { data: { lessonId: 42 }, attemptsStarted: 1 } as Job<LessonJob>

function setup(initial = 1) {
	const users = {
		getBalance: jest.fn(async () => initial),
		decreaseBalance: jest.fn(async (id: number, cost: number) => {
			initial -= cost
			return initial
		}),
	}
	const price = { inputPerMillionTokens: 2, cachedInputPerMillionTokens: 1, outputPerMillionTokens: 3 }
	const provider = { llmPriceInDollars: { mini: price } }
	const balance = new UserBalanceService(
		users as never,
		{
			get: () => ({ deepSeek: provider, gemini: provider, zai: provider, mimo: provider, openAI: provider }),
		} as never,
		{ captureAiRequestBlockedByBalance: jest.fn(), captureBalanceExhausted: jest.fn() } as never,
		{ publishUserBalanceChanged: jest.fn() } as never,
	)
	const repo = {
		create: jest.fn().mockResolvedValue({ id: 42, status: 'pending' }),
		claim: jest.fn().mockResolvedValueOnce({
			author_id: 7,
			prompt: 'mind',
			native_language_code: 'ru',
			learning_language_code: 'en',
		}),
		fail: jest.fn().mockResolvedValue(true),
		publish: jest.fn(),
	}
	const responses = [draft, JSON.stringify(article), JSON.stringify(exercises)]
	const generate = jest.fn(async () => ({
		content: responses.shift(),
		model: OpenAIModels.Mini,
		inputTokens: 10,
		cachedInputTokens: 2,
		outputTokens: 4,
	}))
	const add = jest.fn()
	const handler = new CreateLessonHandler(repo as unknown as LessonRepository, balance, {
		add,
	} as unknown as Queue<LessonJob>)
	const worker = new LessonGenerationProcessor(
		repo as unknown as LessonRepository,
		{ generate } as unknown as LlmAdapterService,
		balance,
	)
	return { handler, worker, users, add, generate, repo, responses }
}

describe('lesson generation', () => {
	it.each([0, -1])('rejects balance %i before creating any lesson', async (initial) => {
		const { handler, repo, add } = setup(initial)
		await expect(handler.execute(command)).rejects.toMatchObject({ statusCode: 402 })
		expect(repo.create).not.toHaveBeenCalled()
		expect(add).not.toHaveBeenCalled()
	})
	it('charges each response even after the first puts the balance below zero', async () => {
		const { handler, worker, users, repo, add, generate } = setup()
		await expect(handler.execute(command)).resolves.toEqual({ id: 42, status: 'pending' })
		expect(add).toHaveBeenCalledWith('generate', job.data, { jobId: 'lesson-42' })
		await worker.process(job)
		await worker.process(job)
		expect(users.getBalance).toHaveBeenCalledTimes(1)
		expect(generate).toHaveBeenCalledTimes(3)
		for (const step of [1, 2, 3]) {
			expect(generate).toHaveBeenNthCalledWith(
				step,
				expect.objectContaining({ model: OpenAIModels.Mini, reasoningEffort: 'low' }),
			)
		}
		expect(users.decreaseBalance.mock.calls).toEqual([
			[7, 30],
			[7, 30],
			[7, 30],
		])
		expect(repo.publish).toHaveBeenCalledTimes(1)
		expect(repo.publish).toHaveBeenCalledWith(42, {
			...article,
			exercises: [{ key: 'one', sentences: [{ ...sentence, translations: ["I don't mind waiting"] }] }],
		})
	})
	it('publishes a single paragraph and three translations without a formatting request', async () => {
		const { responses, worker, users, repo, generate } = setup()
		const title = 'Орган местного самоуправления'
		const paragraph = '**Local government authority** — орган местного самоуправления.'
		const sentences = [
			['Орган местного самоуправления открыл парк.', 'The local government authority opened a park'],
			['Я написал в орган местного самоуправления.', 'I wrote to the local government authority'],
			['Это решение органа местного самоуправления.', 'This is a decision of the local government authority'],
		].map(([text, answer]) => ({ text, guidance: null, translations: [answer] }))
		const exercise = { key: 'exercise-1', sentences }
		responses[0] = [
			`# ${title}`,
			'',
			paragraph,
			'',
			':::exercise exercise-1',
			...sentences.map((s) => '- ' + s.text),
			':::',
		].join('\n')
		responses[1] = JSON.stringify({ exercises: [exercise] })

		await worker.process(job)
		expect(generate).toHaveBeenCalledTimes(2)
		expect(users.decreaseBalance).toHaveBeenCalledTimes(2)
		expect(repo.publish).toHaveBeenCalledWith(42, {
			title,
			blocks: [
				{ type: 'text', config: { children: paragraph } },
				{ type: 'exercise', config: { exerciseKey: exercise.key } },
			],
			exercises: [exercise],
		})
	})

	it('charges for invalid output without publishing a partial lesson', async () => {
		const { responses, worker, users, repo } = setup()
		responses[2] = '{"exercises":[]}'
		await expect(worker.process(job)).rejects.toThrow()
		expect(users.decreaseBalance).toHaveBeenCalledTimes(3)
		expect(repo.publish).not.toHaveBeenCalled()
		expect(repo.fail).toHaveBeenCalledWith(42, 'generating')
	})
	it('stops after invalid article JSON and bills only the two completed requests', async () => {
		const { responses, worker, users, repo, generate } = setup()
		responses[1] = 'invalid'
		await expect(worker.process(job)).rejects.toThrow()
		expect(generate).toHaveBeenCalledTimes(2)
		expect(users.decreaseBalance).toHaveBeenCalledTimes(2)
		expect(repo.publish).not.toHaveBeenCalled()
		expect(repo.fail).toHaveBeenCalledWith(42, 'generating')
	})

	it('marks a rejected queue submission failed', async () => {
		const { handler, add, repo } = setup()
		add.mockRejectedValueOnce(new Error('Redis unavailable'))
		await expect(handler.execute(command)).rejects.toThrow('LESSON_QUEUE_UNAVAILABLE')
		expect(repo.fail).toHaveBeenCalledWith(42, 'pending')
	})
})

describe('lesson validation', () => {
	const source = parseDraft(draft).exercises
	it('keeps contextual examples separate from the definition without a formatting request', () => {
		const lesson = parseDraft(
			'# Вес чемодана\n**Light** — лёгкий.\n\n> This suitcase is light. → Этот чемодан лёгкий.\n\n' +
				':::exercise weight\n- Мой чемодан лёгкий.\n- Сумка лёгкая.\n- Рюкзак лёгкий.\n:::',
		)
		expect(simpleArticle(lesson)?.blocks).toEqual([
			{ type: 'text', config: { children: '**Light** — лёгкий.' } },
			{
				type: 'examples',
				config: { items: [{ original: 'This suitcase is light.', translation: 'Этот чемодан лёгкий.' }] },
			},
			{ type: 'exercise', config: { exerciseKey: 'weight' } },
		])
	})
	it('extracts an inline example from a saved lesson without splitting its definition', () => {
		const definition = '**Light** — «лёгкий», то есть весящий немного:'
		const children = definition + ' *This suitcase is light* — «Этот чемодан лёгкий».'
		const data = readArticle({ title: 'Вес чемодана', blocks: [{ type: 'text', config: { children } }] })
		expect(data.blocks).toEqual([
			{ type: 'text', config: { children: definition } },
			{
				type: 'examples',
				config: { items: [{ original: 'This suitcase is light', translation: 'Этот чемодан лёгкий' }] },
			},
		])
		expect(readArticle(data)).toEqual(data)
	})
	it('preserves different amounts of practice across sections', () => {
		const second = ['Я не против помочь.', 'Мы не против остаться.', 'Вы не против подождать?']
		const material = [draft, '## Другие ситуации', ':::exercise two', ...second.map((s) => '- ' + s), ':::'].join(
			'\n',
		)
		const sets = parseDraft(material).exercises
		expect(sets).toEqual([
			{ key: 'one', sentences: [sentence.text] },
			{ key: 'two', sentences: second },
		])
		const output = {
			exercises: [
				...exercises.exercises,
				{ key: 'two', sentences: second.map((text) => ({ ...sentence, text })) },
			],
		}
		expect(parseExercises(JSON.stringify(output), sets).map((e) => e.sentences.map((s) => s.text))).toEqual([
			[sentence.text],
			second,
		])
	})
	it('rejects practice sentences added during translation', () => {
		const extra = { ...sentence, text: 'Я не против помочь.' }
		const json = JSON.stringify({ exercises: [{ key: 'one', sentences: [sentence, extra] }] })
		expect(() => parseExercises(json, source)).toThrow('Exercise changed')
	})
	it('keeps situational context and accepts multiple valid choices', () => {
		const item = {
			...sentence,
			guidance: 'Вы отвечаете коллеге, который предложил перенести встречу.',
			translations: ["I don't mind waiting.", 'I do not mind waiting.'],
		}
		const json = JSON.stringify({ exercises: [{ key: 'one', sentences: [item] }] })
		expect(parseExercises(json, source)[0].sentences[0]).toEqual({
			...item,
			translations: ["I don't mind waiting", 'I do not mind waiting'],
		})
	})
	it('rejects duplicate and unclosed draft markers', () => {
		expect(() => parseDraft(draft + '\n' + draft)).toThrow()
		expect(() => parseDraft(draft.slice(0, -3))).toThrow()
	})
	it.each([
		{ type: 'table', config: { columns: ['a', 'b'], rows: [['a']] } },
		{ type: 'note', config: { blocks: [article.blocks[1]] } },
		article.blocks[1],
	])('rejects invalid $type blocks', (block) => {
		expect(() => parseArticle(JSON.stringify({ ...article, blocks: [...article.blocks, block] }), source)).toThrow()
	})
	it.each([
		{ ...sentence, text: 'Другое предложение' },
		{ ...sentence, guidance: '   ' },
		{ ...sentence, translations: [] },
		{ ...sentence, translations: ['1', '2', '3', '4', '5'] },
		{ ...sentence, translations: [...sentence.translations, "I don't   mind waiting"] },
		{ ...sentence, translations: [{ text: 'Answer', verdict: 'incorrect' }] },
	])('rejects changed source or invalid translations %#', (item) => {
		expect(() =>
			parseExercises(JSON.stringify({ exercises: [{ key: 'one', sentences: [item] }] }), source),
		).toThrow()
	})
})
