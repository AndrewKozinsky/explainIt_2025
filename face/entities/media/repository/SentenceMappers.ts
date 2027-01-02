import type { VideoSentenceOutModel, SentencePhraseTranslationOutModel } from '@/shared/api/generated/models'
import type { SentenceModel, SentenceTranslationModel, SentencePhraseTranslationModel } from './SentenceTypes'

/**
 * Маппит сырые предложения с сервера в унифицированные {@link SentenceModel}.
 * Извлекает текст предложения из processedContent по offset/length,
 * а также пробрасывает переводы.
 *
 * @param processedContent — полный обработанный текст главы/видео
 * @param rawSentences — сырой массив предложений с сервера
 */
export function mapRawSentencesToModels(
	processedContent: string,
	rawSentences: Record<string, unknown>[] | null | undefined,
): SentenceModel[] | null {
	if (!rawSentences || rawSentences.length === 0) return null

	return rawSentences.map((raw) => {
		const startOffset = Math.max(0, (raw.startOffset as number) ?? 0)
		const endOffset = Math.min(processedContent.length, startOffset + Math.max(0, (raw.length as number) ?? 0))

		return {
			id: raw.id as number,
			sentence: processedContent.slice(startOffset, endOffset),
			sentenceTranslation: raw.sentenceTranslation
				? mapToSentenceTranslation(raw.sentenceTranslation as Record<string, unknown>)
				: null,
			sentencePhraseTranslations: raw.sentencePhraseTranslations
				? (raw.sentencePhraseTranslations as SentencePhraseTranslationOutModel[]).map(
						mapToSentencePhraseTranslation,
					)
				: null,
		}
	})
}

/** Сохраняет переводы видео с кодами языков для выбора по текущей локали. */
export function mapVideoSentencesToModels(
	processedContent: string,
	rawSentences: VideoSentenceOutModel[],
): SentenceModel[] {
	return rawSentences.map((raw) => {
		const startOffset = Math.max(0, raw.startOffset ?? 0)
		const endOffset = Math.min(processedContent.length, startOffset + Math.max(0, raw.length ?? 0))

		return {
			id: raw.id,
			sentence: processedContent.slice(startOffset, endOffset),
			sentenceTranslations: (raw.sentenceTranslations ?? [])
				.filter((translation) => translation.translation)
				.map((translation) => ({ ...translation, sentenceId: raw.id })),
			sentencePhraseTranslations: raw.sentencePhraseTranslations
				? raw.sentencePhraseTranslations.map(mapToSentencePhraseTranslation)
				: null,
		}
	})
}

export function mapToSentenceTranslation(raw: Record<string, unknown>): SentenceTranslationModel {
	return {
		id: raw.id as number,
		sentenceId: raw.sentenceId as number,
		translation: raw.translation as string,
	}
}

export function mapToSentencePhraseTranslation(raw: SentencePhraseTranslationOutModel): SentencePhraseTranslationModel {
	return {
		id: raw.id,
		sentenceId: raw.sentenceId,
		phrase: raw.phrase,
		phraseRanges: raw.phraseRanges,
		translate: raw.translate,
		examples: raw.examples,
		status: raw.status,
		errorMessage: raw.errorCode,
	}
}
