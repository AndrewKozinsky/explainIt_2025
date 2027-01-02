import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { SentencePhraseTranslationRepository } from 'repo/sentencePhraseTranslation.repository'
import { LLM_TRANSLATION_TIMEOUT_MS } from 'utils/time'
import { UserBalanceService } from 'features/billing/UserBalance.service'
import { CustomError } from 'infrastructure/exceptions/customErrors'
import { errorMessage } from 'infrastructure/exceptions/errorMessage'
import { ErrorStatusCode } from 'infrastructure/exceptions/errorStatusCode'
import { LlmAdapterService } from 'infrastructure/llmProviderAdapter/LlmAdapter.service'
import type { SentencePhraseTranslationServiceModel as Phrase } from 'models/sentenceTranslation/sentencePhraseTranslation.service.model'
import type { LanguageCode } from 'prisma/generated/enums'
import { SentenceTranslationAccessService } from '../translateCommon/SentenceTranslationAccess.service'
import { ensureModeIsAllowedOrThrow } from '../translateCommon/TranslationHandler.utils'
import { buildExamplesPrompt, buildPhraseTranslationPrompt } from './buildPhraseTranslationPrompt'
import { parseExamples, parsePhraseTranslationResult, phraseWords } from './parsePhraseTranslationResult'

type Selection = { selectedWordStartOffset: number; selectedWordEndOffset: number }
export function selectedPhrase(phrases: Phrase[], selection: Selection) {
	const { selectedWordStartOffset: start, selectedWordEndOffset: end } = selection
	if (start < 0 || end <= start) return

	return phrases.find((p) => p.phraseRanges.some((r) => r.start <= start && r.end >= end))
}

export class TranslatePhraseCommand implements ICommand {
	constructor(
		public input: {
			userId: null | number
			sentenceId: number
			targetLanguageCode: LanguageCode
			examplesFor?: Selection
		},
	) {}
}

@CommandHandler(TranslatePhraseCommand)
export class TranslatePhraseHandler implements ICommandHandler<TranslatePhraseCommand> {
	private readonly pending = new Map<string, Promise<Phrase[]>>()
	constructor(
		private accessService: SentenceTranslationAccessService,
		private repo: SentencePhraseTranslationRepository,
		private llm: LlmAdapterService,
		private balance: UserBalanceService,
	) {}

	async execute({ input }: TranslatePhraseCommand): Promise<Phrase[]> {
		const { userId, sentenceId, targetLanguageCode, examplesFor } = input
		const access = await this.accessService.resolveAccessOrThrow({ userId, sentenceId })

		await ensureModeIsAllowedOrThrow({
			mode: access.readMode,
			deniedReason: access.readDeniedReason,
			actionType: 'read',
		})

		const { sentenceText: text, sourceLanguageCode } = access
		if (!text || !sourceLanguageCode)
			throw new CustomError(errorMessage.sentence.notFound, ErrorStatusCode.NotFound_404)

		const lookup = { sentenceId, targetLanguageCode, sourceLanguageCode, sentenceText: text }
		const cached = await this.repo.getReadyPhrasesBySentenceIdAndTargetLanguageCode(lookup)
		const phrase = examplesFor && selectedPhrase(cached, examplesFor)
		if (examplesFor && !phrase) throw new CustomError(errorMessage.sentence.notFound, ErrorStatusCode.NotFound_404)
		if (phrase?.examples.length) return [phrase]
		if (!examplesFor && cached.length) return cached

		await ensureModeIsAllowedOrThrow({
			mode: access.createMode,
			deniedReason: access.createDeniedReason,
			actionType: 'create',
		})
		const payer = access.createMode === 'chargeBalance' ? userId : null
		const context = { text, sourceLanguageCode, targetLanguageCode }
		const key = sentenceId + ':' + targetLanguageCode + ':' + (phrase?.id ?? 'all')

		return this.shareRequest(key, async () => {
			if (payer !== null) await this.balance.ensurePositiveBalanceOrThrow(payer, 'translation')
			const words = phraseWords(text, sourceLanguageCode)
			if (!words.length) throw new CustomError(errorMessage.sentence.notFound, ErrorStatusCode.BadRequest_400)
			const system = phrase ? buildExamplesPrompt(context) : buildPhraseTranslationPrompt(context, words)
			const data = phrase
				? {
						sentence: text,
						parts: phrase.phraseRanges.map((r) => text.slice(r.start, r.end)),
						gloss: phrase.translate,
					}
				: { sentence: text, words: words.map((w, i) => i + 1 + ' ' + w.text) }
			const generated = await this.llm.generate({
				profile: 'translatePhrase',
				lowPriority: true,
				timeoutMs: LLM_TRANSLATION_TIMEOUT_MS,
				messages: [
					{ role: 'system', content: system },
					{ role: 'user', content: JSON.stringify(data) },
				],
			})
			const invalid = () =>
				new CustomError(errorMessage.unknownOpenAIError, ErrorStatusCode.InternalServerError_500)
			let saved: { created: boolean; phrases: Phrase[] }

			if (phrase) {
				const examples = parseExamples(generated.content)
				if (!examples) throw invalid()
				const result = await this.repo.saveExamples(phrase.id, examples)
				saved = { created: result.created, phrases: [result.phrase] }
			} else {
				const units = parsePhraseTranslationResult(generated.content, context, words)
				if (!units) throw invalid()
				saved = await this.repo.savePartition(lookup, units)
			}

			if (saved.created && payer !== null) {
				await this.balance.chargeLlm({
					userId: payer,
					feature: 'translation',
					model: generated.model,
					usage: generated,
					lowPriority: true,
				})
			}
			return saved.phrases
		})
	}

	private async shareRequest(key: string, generate: () => Promise<Phrase[]>) {
		const existing = this.pending.get(key)
		if (existing) return existing
		const promise = generate()
		this.pending.set(key, promise)
		try {
			return await promise
		} finally {
			this.pending.delete(key)
		}
	}
}
