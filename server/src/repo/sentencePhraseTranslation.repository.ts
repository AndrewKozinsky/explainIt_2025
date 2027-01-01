import { isUsablePhrase } from 'utils/phraseSpan'
import { Injectable } from '@nestjs/common'
import { PrismaService } from 'db/prisma.service'
import CatchDbError from 'infrastructure/exceptions/CatchDBErrors'
import {
	SentencePhraseTranslationExampleServiceModel,
	SentencePhraseTranslationServiceModel,
} from 'models/sentenceTranslation/sentencePhraseTranslation.service.model'
import { SentencePhraseTranslation, Prisma } from 'prisma/generated/client'
import { LanguageCode } from 'prisma/generated/enums'

@Injectable()
export class SentencePhraseTranslationRepository {
	constructor(private prisma: PrismaService) {}

	@CatchDbError()
	async getPhraseContainingOffset(input: {
		sentenceId: number
		targetLanguageCode: LanguageCode
		selectedWordStartOffset: number
		selectedWordEndOffset: number
	}) {
		const phrases = await this.prisma.sentencePhraseTranslation.findMany({
			where: {
				sentence_id: input.sentenceId,
				target_language_code: input.targetLanguageCode,
				phrase_start_offset: {
					lte: input.selectedWordStartOffset,
				},
				phrase_end_offset: {
					gte: input.selectedWordEndOffset,
				},
			},
		})

		const phrase = phrases
			.filter(isUsablePhrase)
			.map(this.mapDbToService)
			.sort(
				(a, b) =>
					a.phraseEndOffset - a.phraseStartOffset - (b.phraseEndOffset - b.phraseStartOffset) ||
					b.updatedAt.getTime() - a.updatedAt.getTime(),
			)[0]

		if (!phrase) return null
		return phrase
	}

	@CatchDbError()
	async getPhrasesBySentenceIdAndTargetLanguageCode(input: { sentenceId: number; targetLanguageCode: LanguageCode }) {
		const rows = await this.prisma.sentencePhraseTranslation.findMany({
			where: {
				sentence_id: input.sentenceId,
				target_language_code: input.targetLanguageCode,
			},
		})

		return rows.filter(isUsablePhrase).map(this.mapDbToService)
	}

	@CatchDbError()
	async getReadyPhrasesBySentenceIdAndTargetLanguageCode(input: {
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

		return rows.filter(isUsablePhrase).map(this.mapDbToService)
	}

	@CatchDbError()
	async createPendingPhrase(input: {
		sentenceId: number
		targetLanguageCode: LanguageCode
		phrase: string
		phraseStartOffset: number
		phraseEndOffset: number
	}) {
		const db = await this.prisma.sentencePhraseTranslation.create({
			data: {
				sentence_id: input.sentenceId,
				target_language_code: input.targetLanguageCode,
				phrase: input.phrase,
				phrase_start_offset: input.phraseStartOffset,
				phrase_end_offset: input.phraseEndOffset,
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
			phraseStartOffset?: number
			phraseEndOffset?: number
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
		if (typeof dto.phraseStartOffset === 'number') data.phrase_start_offset = dto.phraseStartOffset
		if (typeof dto.phraseEndOffset === 'number') data.phrase_end_offset = dto.phraseEndOffset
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
			phraseStartOffset: db.phrase_start_offset,
			phraseEndOffset: db.phrase_end_offset,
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
