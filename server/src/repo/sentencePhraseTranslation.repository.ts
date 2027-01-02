import { Injectable } from '@nestjs/common'
import { phraseGloss, type PhraseRange, readPhraseRanges, usablePhrases } from 'utils/phraseSpan'
import { PrismaService } from 'db/prisma.service'
import CatchDbError from 'infrastructure/exceptions/CatchDBErrors'
import {
	SentencePhraseTranslationExampleServiceModel,
	SentencePhraseTranslationServiceModel,
} from 'models/sentenceTranslation/sentencePhraseTranslation.service.model'
import { Prisma, SentencePhraseTranslation } from 'prisma/generated/client'
import { LanguageCode } from 'prisma/generated/enums'

@Injectable()
export class SentencePhraseTranslationRepository {
	constructor(private prisma: PrismaService) {}

	@CatchDbError()
	async getPhraseContainingOffset(input: {
		sourceLanguageCode?: LanguageCode
		units: PhraseRange[][]
		sentenceId: number
		targetLanguageCode: LanguageCode
		selectedWordStartOffset: number
		selectedWordEndOffset: number
	}) {
		const phrases = await this.getReadyPhrasesBySentenceIdAndTargetLanguageCode(input)
		return (
			phrases.find((phrase) =>
				phrase.phraseRanges.some(
					({ start, end }) => start <= input.selectedWordStartOffset && end >= input.selectedWordEndOffset,
				),
			) ?? null
		)
	}

	@CatchDbError()
	async getPhrasesBySentenceIdAndTargetLanguageCode(input: { sentenceId: number; targetLanguageCode: LanguageCode }) {
		const rows = await this.prisma.sentencePhraseTranslation.findMany({
			where: {
				sentence_id: input.sentenceId,
				target_language_code: input.targetLanguageCode,
			},
		})

		return usablePhrases(rows).map(this.mapDbToService)
	}

	@CatchDbError()
	async getReadyPhrasesBySentenceIdAndTargetLanguageCode(input: {
		sourceLanguageCode?: LanguageCode
		units: PhraseRange[][]
		sentenceId: number
		targetLanguageCode: LanguageCode
	}) {
		const rows = await this.prisma.sentencePhraseTranslation.findMany({
			where: {
				sentence_id: input.sentenceId,
				target_language_code: input.targetLanguageCode,
				status: 'ready',
				translate: {
					not: null,
				},
			},
			orderBy: {
				updated_at: 'desc',
			},
		})

		// For overlapping phrases, prefer the shortest actual text, excluding gaps, then the newest.
		return usablePhrases(rows, input.units)
			.map((row) => ({
				...this.mapDbToService(row),
				translate: phraseGloss(input.sourceLanguageCode, input.targetLanguageCode, row.phrase, row.translate),
			}))
			.sort((a, b) => a.phrase.length - b.phrase.length)
	}

	@CatchDbError()
	async createPendingPhrase(input: {
		sentenceId: number
		targetLanguageCode: LanguageCode
		phrase: string
		phraseRanges: PhraseRange[]
	}) {
		const db = await this.prisma.sentencePhraseTranslation.create({
			data: {
				sentence_id: input.sentenceId,
				target_language_code: input.targetLanguageCode,
				phrase: input.phrase,
				phrase_ranges: input.phraseRanges,
				translate: null,
				examples: [],
				status: 'pending',
				error_code: null,
			},
		})

		return this.mapDbToService(db)
	}

	@CatchDbError()
	async updatePhraseById(
		id: number,
		dto: {
			phrase?: string
			phraseRanges?: PhraseRange[]
			translate?: null | string
			examples?: SentencePhraseTranslationExampleServiceModel[]
			status?: 'pending' | 'ready' | 'error'
			errorCode?: null | string
		},
	) {
		const data: Prisma.SentencePhraseTranslationUpdateInput = {
			updated_at: new Date(),
		}

		if (typeof dto.phrase === 'string') data.phrase = dto.phrase
		if (dto.phraseRanges) data.phrase_ranges = dto.phraseRanges
		if (dto.translate !== undefined) data.translate = dto.translate
		if (dto.examples !== undefined) data.examples = this.encodeExamples(dto.examples)
		if (dto.status !== undefined) data.status = dto.status
		if (dto.errorCode !== undefined) data.error_code = dto.errorCode

		const db = await this.prisma.sentencePhraseTranslation.update({
			where: { id },
			data,
		})

		return this.mapDbToService(db)
	}

	/*@CatchDbError()
	async deletePhraseById(id: number) {
		await this.prisma.sentencePhraseTranslation.delete({
			where: { id },
		})
	}*/

	@CatchDbError()
	async getPhraseById(id: number) {
		const db = await this.prisma.sentencePhraseTranslation.findUnique({
			where: { id },
		})
		if (!db) return null

		return this.mapDbToService(db)
	}

	private mapDbToService = (db: SentencePhraseTranslation): SentencePhraseTranslationServiceModel => {
		const examples = this.decodeExamples(db.examples)

		return {
			id: db.id,
			sentenceId: db.sentence_id,
			targetLanguageCode: db.target_language_code,
			phrase: db.phrase,
			phraseRanges: readPhraseRanges(db.phrase_ranges),
			translate: db.translate,
			examples,
			status: db.status,
			errorCode: db.error_code,
			createdAt: db.created_at,
			updatedAt: db.updated_at,
		}
	}

	private encodeExamples(examples: SentencePhraseTranslationExampleServiceModel[]): string[] {
		return examples.flatMap((item) => {
			return [item.text, item.translate]
		})
	}

	private decodeExamples(examples: string[]): SentencePhraseTranslationExampleServiceModel[] {
		const nextExamples: SentencePhraseTranslationExampleServiceModel[] = []

		for (let index = 0; index + 1 < examples.length; index += 2) {
			const text = examples[index]
			const translate = examples[index + 1]

			if (!text || !translate) {
				continue
			}

			nextExamples.push({
				text,
				translate,
			})
		}

		return nextExamples
	}
}
