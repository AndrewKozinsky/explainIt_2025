import { Injectable } from '@nestjs/common'
import { phraseGloss, readPhraseRanges } from 'utils/phraseSpan'
import { PrismaService } from 'db/prisma.service'
import {
	isCompletePartition,
	phraseWords,
	type TranslatedUnit,
} from 'features/translation/translatePhrase/parsePhraseTranslationResult'
import CatchDbError from 'infrastructure/exceptions/CatchDBErrors'
import {
	SentencePhraseTranslationExampleServiceModel,
	SentencePhraseTranslationServiceModel,
} from 'models/sentenceTranslation/sentencePhraseTranslation.service.model'
import type { SentencePhraseTranslation } from 'prisma/generated/client'
import { LanguageCode } from 'prisma/generated/enums'

type Lookup = {
	sentenceId: number
	targetLanguageCode: LanguageCode
	sourceLanguageCode?: LanguageCode
	sentenceText?: string
}

function lookupKey(input: Lookup) {
	return { sentence_id: input.sentenceId, target_language_code: input.targetLanguageCode }
}

@Injectable()
export class SentencePhraseTranslationRepository {
	constructor(private prisma: PrismaService) {}

	@CatchDbError()
	async getReadyPhrasesBySentenceIdAndTargetLanguageCode(input: Lookup) {
		const rows = await this.prisma.sentencePhraseTranslation.findMany({
			where: { ...lookupKey(input), status: 'ready' },
		})
		return this.complete(input, rows)
	}

	@CatchDbError()
	async savePartition(input: Lookup, units: TranslatedUnit[]) {
		const where = lookupKey(input)
		return this.prisma.$transaction(async (tx) => {
			// Recheck after locking so a concurrent process cannot replace a finished partition.
			await tx.$queryRaw`SELECT id FROM "Sentence" WHERE id = ${input.sentenceId} FOR UPDATE`
			const old = await tx.sentencePhraseTranslation.findMany({ where })
			const existing = this.complete(
				input,
				old.filter((p) => p.status === 'ready'),
			)
			if (existing.length) return { phrases: existing, created: false }
			const data = units.map((unit) => {
				const same = old.find(
					(row) =>
						row.status === 'ready' &&
						row.phrase === unit.phrase &&
						row.translate === unit.translate &&
						JSON.stringify(readPhraseRanges(row.phrase_ranges)) === JSON.stringify(unit.phraseRanges),
				)
				return {
					...where,
					phrase: unit.phrase,
					phrase_ranges: unit.phraseRanges,
					translate: unit.translate,
					examples: same?.examples ?? [],
					status: 'ready' as const,
				}
			})
			if (old.length) await tx.sentencePhraseTranslation.deleteMany({ where })
			const saved = await tx.sentencePhraseTranslation.createManyAndReturn({ data })
			const phrases = this.complete(input, saved)
			if (!phrases.length) throw new Error('Invalid saved phrase partition')
			return { phrases, created: true }
		})
	}

	@CatchDbError()
	async saveExamples(id: number, examples: SentencePhraseTranslationExampleServiceModel[]) {
		const result = await this.prisma.sentencePhraseTranslation.updateMany({
			where: { id, status: 'ready', examples: { isEmpty: true } },
			data: { examples: this.encodeExamples(examples), updated_at: new Date() },
		})
		const phrase = await this.prisma.sentencePhraseTranslation.findUniqueOrThrow({ where: { id } })

		return { phrase: this.mapDbToService(phrase), created: result.count === 1 }
	}

	private complete(input: Lookup, rows: SentencePhraseTranslation[]) {
		if (!input.sourceLanguageCode || !input.sentenceText || !rows.length) return []

		const phrases = rows.map(this.mapDbToService)

		if (
			!isCompletePartition(input.sentenceText, phraseWords(input.sentenceText, input.sourceLanguageCode), phrases)
		) {
			return []
		}

		return phrases
			.map((p) => ({
				...p,
				translate: phraseGloss(input.sourceLanguageCode, input.targetLanguageCode, p.phrase, p.translate),
			}))
			.sort((a, b) => a.phraseRanges[0].start - b.phraseRanges[0].start)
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
