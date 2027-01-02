jest.mock('features/translation/translatePhrase/PhraseUnits.service', () => ({ PhraseUnitsService: class {} }))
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

function setup(units: { start: number; end: number }[][] = []) {
	const getSentenceDbById = jest
		.fn()
		.mockResolvedValue({ bookChapter: { book: { type: 'public', source_language_code: 'es' } } })
	const generate = jest.fn()
	const updatePhraseById = jest.fn()
	const getReadyPhrasesBySentenceIdAndTargetLanguageCode = jest.fn().mockResolvedValue([])
	const createPendingPhrase = jest.fn().mockResolvedValue({ id: 2 })
	const handler = new TranslatePhraseHandler(
		new SentenceTranslationAccessService({ getSentenceDbById } as never),
		{ createPendingPhrase, updatePhraseById, getReadyPhrasesBySentenceIdAndTargetLanguageCode } as never,
		{ generate } as never,
		{} as never,
		{ forSentence: jest.fn().mockResolvedValue(units) } as never,
	)
	return { handler, generate, updatePhraseById, getReadyPhrasesBySentenceIdAndTargetLanguageCode }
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

it('rejects a translation that absorbs an already recognized split verb around the clicked pronoun', async () => {
	const { handler, generate, updatePhraseById, getReadyPhrasesBySentenceIdAndTargetLanguageCode } = setup()
	getReadyPhrasesBySentenceIdAndTargetLanguageCode.mockResolvedValue([
		{
			phraseRanges: [
				{ start: 4, end: 7 },
				{ start: 12, end: 16 },
			],
		},
	])
	generate
		.mockResolvedValueOnce({ content: 'set him down\nопустила его' })
		.mockResolvedValueOnce({ content: 'him\nего' })
	await handler.execute(
		new TranslatePhraseCommand({
			...command.input,
			text: 'She set him down.',
			selectedWord: 'him',
			selectedWordStartOffset: 8,
			selectedWordEndOffset: 11,
			targetLanguageCode: 'ru',
		}),
	)
	expect(updatePhraseById).toHaveBeenCalledWith(
		2,
		expect.objectContaining({ phrase: 'him', phraseRanges: [{ start: 8, end: 11 }], translate: 'его' }),
	)
})

it.each([
	['Good luck with your trip.', 'Good luck', 'Удачи'],
	['She is sitting near us.', 'is sitting', 'сидит'],
	['How are you supposed to remember this?', 'to remember', 'запомнить'],
	['It would be fun.', 'would be', 'было бы'],
])('keeps the same grammatical unit on either click in "%s"', async (sentence, phrase, translation) => {
	const start = sentence.indexOf(phrase)
	const range = { start, end: start + phrase.length }
	for (const word of phrase.split(' ')) {
		const { handler, generate, updatePhraseById } = setup([[range]])
		generate
			.mockResolvedValueOnce({ content: word + '\nincorrect' })
			.mockResolvedValueOnce({ content: phrase + '\n' + translation })
		const offset = sentence.indexOf(word, start)
		await handler.execute(
			new TranslatePhraseCommand({
				...command.input,
				text: sentence,
				selectedWord: word,
				selectedWordStartOffset: offset,
				selectedWordEndOffset: offset + word.length,
				targetLanguageCode: 'ru',
			}),
		)
		expect(generate.mock.calls[0][0].messages[0].content).toContain(
			'Copy this exact text on line 1: "' + phrase + '"',
		)
		expect(updatePhraseById).toHaveBeenCalledWith(
			2,
			expect.objectContaining({ phrase, translate: translation, phraseRanges: [range] }),
		)
	}
})
