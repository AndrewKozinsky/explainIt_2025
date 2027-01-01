jest.mock('@nestjs/common', () => ({ Injectable: () => (target: unknown) => target }))
jest.mock('@nestjs/cqrs', () => ({ CommandHandler: () => (target: unknown) => target }))
jest.mock('features/billing/UserBalance.service', () => ({ UserBalanceService: class {} }))
jest.mock('infrastructure/llmProviderAdapter/LlmAdapter.service', () => ({ LlmAdapterService: class {} }))
jest.mock('db/prisma.service', () => ({ PrismaService: class {} }))

import { SentenceTranslationAccessService } from '../translateCommon/SentenceTranslationAccess.service'
import { TranslatePhraseCommand, TranslatePhraseHandler } from './TranslatePhrase.command'

const text = 'En resumen, se sumergió tanto en su lectura que pasaba las noches leyendo sin parar, y los días también.'
const selectedWord = 'sumergió'
const command = new TranslatePhraseCommand({
	userId: null,
	sentenceId: 1,
	text,
	selectedWord,
	selectedWordStartOffset: text.indexOf(selectedWord),
	selectedWordEndOffset: text.indexOf(selectedWord) + selectedWord.length,
	targetLanguageCode: 'en',
})

function setup() {
	const getSentenceDbById = jest
		.fn()
		.mockResolvedValue({ bookChapter: { book: { type: 'public', source_language_code: 'es' } } })
	const generate = jest.fn()
	const updatePhraseById = jest.fn()
	const createPendingPhrase = jest.fn().mockResolvedValue({ id: 2 })
	const handler = new TranslatePhraseHandler(
		new SentenceTranslationAccessService({ getSentenceDbById } as never),
		{ createPendingPhrase, updatePhraseById } as never,
		{ generate } as never,
		{} as never,
	)
	return { handler, generate, updatePhraseById }
}

it('uses the book language and only saves the translation of the accepted span', async () => {
	const { handler, generate, updatePhraseById } = setup()
	generate
		.mockResolvedValueOnce({ content: text + '\nIn short, he immersed himself...' })
		.mockResolvedValueOnce({ content: 'sumergió\nimmersed' })
	await handler.execute(command)
	expect(generate.mock.calls[0][0].messages[0].content).toContain('spanish language')
	expect(updatePhraseById).toHaveBeenCalledTimes(1)
	expect(updatePhraseById).toHaveBeenCalledWith(
		2,
		expect.objectContaining({
			phrase: 'sumergió',
			translate: 'immersed',
			status: 'ready',
		}),
	)
})

it('stops after one retry and never associates an unrelated translation with the selected word', async () => {
	const { handler, generate, updatePhraseById } = setup()
	generate.mockResolvedValue({ content: 'su lectura\nhis reading' })
	await expect(handler.execute(command)).rejects.toThrow()
	expect(generate).toHaveBeenCalledTimes(2)
	expect(updatePhraseById).toHaveBeenCalledTimes(1)
	expect(updatePhraseById).toHaveBeenCalledWith(2, expect.objectContaining({ status: 'error' }))
})
