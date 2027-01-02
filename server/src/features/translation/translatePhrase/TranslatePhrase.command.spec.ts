jest.mock('@nestjs/common', () => ({ Injectable: () => (target: unknown) => target }))
jest.mock('@nestjs/cqrs', () => ({ CommandHandler: () => (target: unknown) => target }))
jest.mock('features/billing/UserBalance.service', () => ({ UserBalanceService: class {} }))
jest.mock('infrastructure/llmProviderAdapter/LlmAdapter.service', () => ({ LlmAdapterService: class {} }))
jest.mock('db/prisma.service', () => ({ PrismaService: class {} }))

import { SentenceTranslationAccessService } from '../translateCommon/SentenceTranslationAccess.service'
import { TranslatePhraseCommand, TranslatePhraseHandler } from './TranslatePhrase.command'

import type { TranslatedUnit } from './parsePhraseTranslationResult'
import type { SentencePhraseTranslationExampleServiceModel as Example } from 'models/sentenceTranslation/sentencePhraseTranslation.service.model'

const text = 'She turned it off.'
const input = { sentenceId: 5, userId: 2, targetLanguageCode: 'ru' as const }
const cmd = new TranslatePhraseCommand(input)
function examplesAt(i: number) {
	return new TranslatePhraseCommand({
		...input,
		examplesFor: { selectedWordStartOffset: i, selectedWordEndOffset: i + 1 },
	})
}
function setup() {
	const getSentenceDbById = jest.fn().mockResolvedValue({
		bookChapter: {
			book: { type: 'private', user_id: 2, source_language_code: 'en' },
			processed_content: '--' + text,
		},
		start_offset: 2,
		length: text.length,
	})
	let rows: (TranslatedUnit & { id: number; examples: Example[] })[] = []
	const savePartition = jest.fn(async (_, units: TranslatedUnit[]) => {
		rows = units.map((p, id) => ({ ...p, id, examples: [] }))
		return { created: true, phrases: rows }
	})
	const saveExamples = jest.fn(async (id: number, examples: Example[]) => {
		rows[id].examples = examples
		return { created: true, phrase: rows[id] }
	})
	const read = jest.fn(async () => rows)
	const generate = jest
		.fn()
		.mockResolvedValueOnce({ content: '1|она\n2,4|выключила\n3|это' })
		.mockResolvedValue({ content: 'She turned it off.|Она выключила это.\nHe turned it off.|Он выключил это.' })
	const chargeLlm = jest.fn()
	const handler = new TranslatePhraseHandler(
		new SentenceTranslationAccessService({ getSentenceDbById } as never),
		{ getReadyPhrasesBySentenceIdAndTargetLanguageCode: read, savePartition, saveExamples } as never,
		{ generate } as never,
		{ ensurePositiveBalanceOrThrow: jest.fn(), chargeLlm } as never,
	)
	return { handler, generate, chargeLlm, savePartition, saveExamples, read }
}
it('generates and bills one whole partition, then only examples of the selected unit', async () => {
	const { handler, generate, chargeLlm, savePartition, saveExamples } = setup()
	const [phrases] = await Promise.all([handler.execute(cmd), handler.execute(cmd)])
	expect(phrases.map((p) => p.phrase)).toEqual(['She', 'turned off', 'it'])
	expect(phrases.every((p) => !p.examples.length)).toBe(true)
	expect(savePartition).toHaveBeenCalledTimes(1)
	expect(saveExamples).not.toHaveBeenCalled()
	expect(generate).toHaveBeenCalledTimes(1)
	expect(chargeLlm).toHaveBeenCalledTimes(1)
	expect(JSON.parse(generate.mock.calls[0][0].messages[1].content)).toEqual({
		sentence: text,
		words: ['1 She', '2 turned', '3 it', '4 off'],
	})
	await handler.execute(cmd)
	const [a, b] = await Promise.all([handler.execute(examplesAt(4)), handler.execute(examplesAt(14))])
	expect(a).toEqual(b)
	expect(a[0].examples).toHaveLength(2)
	expect(phrases[2].examples).toEqual([])
	expect(JSON.parse(generate.mock.calls[1][0].messages[1].content)).toEqual({
		sentence: text,
		parts: ['turned', 'off'],
		gloss: 'выключила',
	})
	await handler.execute(examplesAt(14))
	expect(saveExamples).toHaveBeenCalledTimes(1)
	expect(generate).toHaveBeenCalledTimes(2)
	expect(chargeLlm).toHaveBeenCalledTimes(2)
})
it('prevents access to another reader before reading the cache', async () => {
	const { handler, read, generate } = setup()
	await expect(handler.execute(new TranslatePhraseCommand({ ...input, userId: 3 }))).rejects.toThrow()
	expect(read).not.toHaveBeenCalled()
	expect(generate).not.toHaveBeenCalled()
})
it('rejects missing phrases without generating examples', async () => {
	const { handler, generate } = setup()
	await expect(handler.execute(examplesAt(4))).rejects.toThrow()
	expect(generate).not.toHaveBeenCalled()
})
it('never saves or bills an incomplete response and allows an explicit retry', async () => {
	const { handler, generate, savePartition, chargeLlm } = setup()
	generate
		.mockReset()
		.mockResolvedValueOnce({ content: '1,2|она выключила' })
		.mockResolvedValueOnce({ content: '1|она\n2,4|выключила\n3|это' })
	await expect(handler.execute(cmd)).rejects.toThrow()
	expect(savePartition).not.toHaveBeenCalled()
	expect(chargeLlm).not.toHaveBeenCalled()
	expect(await handler.execute(cmd)).toHaveLength(3)
})
it('a failed examples request leaves the partition intact', async () => {
	const { handler, generate, saveExamples, chargeLlm } = setup()
	await handler.execute(cmd)
	generate.mockResolvedValueOnce({ content: 'bad' })
	await expect(handler.execute(examplesAt(14))).rejects.toThrow()
	expect(saveExamples).not.toHaveBeenCalled()
	expect(chargeLlm).toHaveBeenCalledTimes(1)
	expect(await handler.execute(cmd)).toHaveLength(3)
	expect((await handler.execute(examplesAt(14)))[0].examples).toHaveLength(2)
})
