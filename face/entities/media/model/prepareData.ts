import type { PhraseTranslationModel } from '@/entities/translate/TranslateService'
import type { SentencePhraseType } from '../store/translationTypes'

export function mapPhrase(
	phrase: PhraseTranslationModel,
	sentenceText: string,
	languageCode: null | string,
	words?: SegmentedWord[],
): SentencePhraseType {
	return {
		randomGeneratedPhraseId: makePhraseId(),
		sentencePhraseId: phrase.id,
		wordIds: wordIdsFromOffsets({
			sentenceText,
			locale: languageCode,
			ranges: phrase.phraseRanges,
			words,
		}),
		phrase: phrase.phrase,
		loading: false,
		error: null,
		translation: phrase.translation,
		examples: phrase.examples.map((example) => ({ text: example.text ?? '', translate: example.translate ?? '' })),
	}
}

export function makePhraseId(): string {
	return `p_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`
}

export function wordIdsFromOffsets(input: {
	sentenceText: string
	locale?: null | string
	ranges: PhraseTranslationModel['phraseRanges']
	words?: SegmentedWord[]
}): number[] {
	return (input.words ?? segmentSentence(input.sentenceText, input.locale))
		.filter((word) => input.ranges.some(({ start, end }) => word.startOffset >= start && word.endOffset <= end))
		.map((word) => word.wordId)
}

export function offsetsFromWordIds(input: {
	sentenceText: string
	locale?: null | string
	wordIds: number[]
}): null | { startOffset: number; endOffset: number; text: string } {
	if (input.wordIds.length === 0) {
		return null
	}

	const wordIdSet = new Set(input.wordIds)

	const selected = segmentSentence(input.sentenceText, input.locale).filter((word) => wordIdSet.has(word.wordId))

	if (selected.length === 0) {
		return null
	}

	const startOffset = Math.min(...selected.map((word) => word.startOffset))
	const endOffset = Math.max(...selected.map((word) => word.endOffset))

	return {
		startOffset,
		endOffset,
		text: input.sentenceText.slice(startOffset, endOffset),
	}
}

export type SegmentedWord = {
	wordId: number
	word: string
	startOffset: number
	endOffset: number
}

export function segmentSentence(sentenceText: string, locale?: null | string): SegmentedWord[] {
	const segmenter = new Intl.Segmenter(locale ?? undefined, { granularity: 'word' })
	const segments = [...segmenter.segment(sentenceText)].filter((segment) => segment.isWordLike)

	return segments.map((segment, index) => ({
		wordId: index + 1,
		word: segment.segment,
		startOffset: segment.index,
		endOffset: segment.index + segment.segment.length,
	}))
}

// Prefer a known separated expression over older, overlapping single-word or continuous lookups.
export function phraseForWord(phrases: SentencePhraseType[], wordId: number) {
	const split = phrases.filter(
		({ wordIds }) => wordIds.length > 1 && wordIds.at(-1)! - wordIds[0] + 1 > wordIds.length,
	)

	return (
		split.find((item) => item.wordIds.includes(wordId)) ??
		phrases.find(
			(item) =>
				item.wordIds.includes(wordId) &&
				!split.some((other) => other.wordIds.some((id) => item.wordIds.includes(id))),
		)
	)
}
