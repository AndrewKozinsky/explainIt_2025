import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { SentencePhraseTranslationRepository } from 'repo/sentencePhraseTranslation.repository'
import { overlapsSplitPhrase, phraseGloss, type PhraseRange, resolvePhraseSpan } from 'utils/phraseSpan'
import { UserBalanceService } from 'features/billing/UserBalance.service'
import { PhraseUnitsService } from 'features/translation/translatePhrase/PhraseUnits.service'
import { CustomError } from 'infrastructure/exceptions/customErrors'
import { errorMessage } from 'infrastructure/exceptions/errorMessage'
import { ErrorStatusCode } from 'infrastructure/exceptions/errorStatusCode'
import { LlmAdapterService } from 'infrastructure/llmProviderAdapter/LlmAdapter.service'
import { SentencePhraseTranslationServiceModel } from 'models/sentenceTranslation/sentencePhraseTranslation.service.model'
import { LanguageCode } from 'prisma/generated/enums'
import { SentenceTranslationAccessService } from '../translateCommon/SentenceTranslationAccess.service'
import { ensureModeIsAllowedOrThrow } from '../translateCommon/TranslationHandler.utils'
import { buildPhraseTranslationPrompt } from './buildPhraseTranslationPrompt'
import { parsePhraseTranslationResult } from './parsePhraseTranslationResult'

export type TranslatePhraseInput = {
	userId: null | number
	sentenceId: number
	text: string
	selectedWord: string
	selectedWordStartOffset: number
	selectedWordEndOffset: number
	sourceLanguageCode?: null | LanguageCode
	targetLanguageCode: LanguageCode
	bookName?: string
	bookAuthor?: string
	videoName?: string
	videoYear?: string | number
}

export type TranslatePhraseResult = SentencePhraseTranslationServiceModel

export class TranslatePhraseCommand implements ICommand {
	constructor(public input: TranslatePhraseInput) {}
}

@CommandHandler(TranslatePhraseCommand)
export class TranslatePhraseHandler implements ICommandHandler<TranslatePhraseCommand> {
	constructor(
		private sentenceTranslationAccessService: SentenceTranslationAccessService,
		private sentencePhraseTranslationRepository: SentencePhraseTranslationRepository,
		private llmAdapter: LlmAdapterService,
		private userBalanceService: UserBalanceService,
		private phraseUnits: PhraseUnitsService,
	) {}

	async execute(command: TranslatePhraseCommand): Promise<TranslatePhraseResult> {
		this.validateSelectedOffsetsOrThrow(command.input)

		const access = await this.sentenceTranslationAccessService.resolveAccessOrThrow({
			userId: command.input.userId,
			sentenceId: command.input.sentenceId,
		})

		await ensureModeIsAllowedOrThrow({
			mode: access.createMode,
			deniedReason: access.createDeniedReason,
			actionType: 'create',
		})

		// Личная книга или видео: перевод оплачивает владелец. Публичные материалы переводятся бесплатно.
		const userIdToCharge = access.createMode === 'chargeBalance' ? command.input.userId : null
		if (userIdToCharge !== null) {
			await this.userBalanceService.ensurePositiveBalanceOrThrow(userIdToCharge, 'translation')
		}

		const pendingPhrase = await this.ensurePendingPhraseRow(command.input)

		const sourceLanguageCode = access.sourceLanguageCode ?? command.input.sourceLanguageCode ?? 'en'

		try {
			const { generated, parsed, resolvedPhrase } = await this.generatePhraseTranslation({
				...command.input,
				sourceLanguageCode,
				units: await this.phraseUnits.forSentence({ sourceLanguageCode, sentenceText: command.input.text }),
			})

			if (userIdToCharge !== null) {
				await this.userBalanceService.chargeLlm({
					userId: userIdToCharge,
					feature: 'translation',
					model: generated.model,
					usage: generated,
					lowPriority: true,
				})
			}

			const savedPhrase = await this.sentencePhraseTranslationRepository.updatePhraseById(pendingPhrase.id, {
				phrase: resolvedPhrase.phrase,
				phraseRanges: resolvedPhrase.phraseRanges,
				translate: phraseGloss(
					sourceLanguageCode,
					command.input.targetLanguageCode,
					resolvedPhrase.phrase,
					parsed.translate,
				),
				examples: parsed.examples,
				status: 'ready',
				errorCode: null,
			})

			return savedPhrase
		} catch (error) {
			const errorCode =
				error instanceof CustomError
					? error.errorMessage.code
					: error instanceof Error
						? error.message
						: errorMessage.unknownError.code

			await this.sentencePhraseTranslationRepository.updatePhraseById(pendingPhrase.id, {
				status: 'error',
				errorCode,
			})

			if (error instanceof CustomError) {
				throw error
			}

			throw new CustomError(errorMessage.unknownError, ErrorStatusCode.InternalServerError_500)
		}
	}

	private validateSelectedOffsetsOrThrow(input: TranslatePhraseInput) {
		if (input.selectedWordStartOffset < 0 || input.selectedWordEndOffset <= input.selectedWordStartOffset) {
			throw new CustomError(errorMessage.unknownError, ErrorStatusCode.BadRequest_400)
		}

		if (input.selectedWordEndOffset > input.text.length) {
			throw new CustomError(errorMessage.unknownError, ErrorStatusCode.BadRequest_400)
		}
	}

	private async ensurePendingPhraseRow(input: TranslatePhraseInput): Promise<SentencePhraseTranslationServiceModel> {
		const selectedPhrase = input.text.slice(input.selectedWordStartOffset, input.selectedWordEndOffset).trim()
		const phrase = selectedPhrase || input.selectedWord.trim() || '...'

		return this.sentencePhraseTranslationRepository.createPendingPhrase({
			sentenceId: input.sentenceId,
			targetLanguageCode: input.targetLanguageCode,
			phrase,
			phraseRanges: [{ start: input.selectedWordStartOffset, end: input.selectedWordEndOffset }],
		})
	}

	private async generatePhraseTranslation(
		input: TranslatePhraseInput & { sourceLanguageCode: LanguageCode; units: PhraseRange[][] },
	) {
		const cached =
			await this.sentencePhraseTranslationRepository.getReadyPhrasesBySentenceIdAndTargetLanguageCode(input)
		const selectedUnit = input.units.find((unit) =>
			unit.some((r) => r.start <= input.selectedWordStartOffset && r.end >= input.selectedWordEndOffset),
		)
		const parts = selectedUnit?.map((r) => input.text.slice(r.start, r.end))
		const required = parts?.join(' | ')
		const otherParts = [
			...input.units,
			...cached.filter((p) => p.phraseRanges.length > 1).map((p) => p.phraseRanges),
		]
			.filter(
				(unit) =>
					!unit.some((r) => r.start <= input.selectedWordStartOffset && r.end >= input.selectedWordEndOffset),
			)
			.flat()
		const systemPrompt = buildPhraseTranslationPrompt({
			...input,
			sentenceText: input.text,
			required,
			excluded: otherParts,
		})

		// Never attach a translation of a rejected span to the clicked word. Regenerate the pair once.
		for (let attempt = 0; attempt < 2; attempt++) {
			const generated = await this.llmAdapter.generate({
				profile: 'translatePhrase',
				messages: [
					{ role: 'system', content: systemPrompt },
					{
						role: 'user',
						content:
							attempt === 0
								? input.text
								: `Try again for "${input.selectedWord}" at offset ${input.selectedWordStartOffset}. Copy its complete translation unit exactly from the sentence. Check auxiliaries and fixed expressions. Separate non-adjacent parts with " | ".`,
					},
				],
				lowPriority: true,
			})
			const parsed = parsePhraseTranslationResult(generated.content)
			if (!parsed) continue
			// The parser owns the offsets even if the model adds a redundant separator.
			const unitText = parts?.join(' ')
			if (unitText && parsed.phrase.replace(/\s*(?:\||…|\.{3})\s*/gu, ' ') !== unitText) continue

			const resolvedPhrase =
				selectedUnit && unitText
					? {
							phrase: unitText,
							phraseRanges: selectedUnit,
						}
					: resolvePhraseSpan(
							input.text,
							input.selectedWordStartOffset,
							input.selectedWordEndOffset,
							parsed.phrase,
						)
			if (resolvedPhrase && !overlapsSplitPhrase(resolvedPhrase.phraseRanges, otherParts)) {
				return { generated, parsed, resolvedPhrase }
			}
		}

		throw new CustomError(errorMessage.unknownOpenAIError, ErrorStatusCode.InternalServerError_500)
	}
}
