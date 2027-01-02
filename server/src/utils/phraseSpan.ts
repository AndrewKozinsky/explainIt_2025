// Offsets are UTF-16 indices in the original sentence, with an exclusive end.
export type PhraseRange = { start: number; end: number }
export const MAX_PHRASE_WORDS = 8

function isPhraseText(phrase: string) {
	return Boolean(phrase.trim()) && !/[.!?…]$/u.test(phrase) && phrase.split(/\s+/).length <= MAX_PHRASE_WORDS
}

export function readPhraseRanges(value: unknown): PhraseRange[] {
	if (!Array.isArray(value) || !value.length) {
		return []
	}

	const ranges: PhraseRange[] = []

	for (const range of value) {
		const previous = ranges.at(-1)
		if (
			!Number.isInteger(range?.start) ||
			!Number.isInteger(range?.end) ||
			(previous && range.start < previous.end) ||
			range.start < 0 ||
			range.end <= range.start
		)
			return []
		// A separator between adjacent words does not make the phrase discontinuous.
		if (previous && range.start === previous.end + 1) previous.end = range.end
		else ranges.push({ start: range.start, end: range.end })
	}

	return ranges
}

export function isUsablePhrase(row: { phrase: string; phrase_ranges: unknown }) {
	const ranges = readPhraseRanges(row.phrase_ranges)
	const length = ranges.reduce((sum, range) => sum + range.end - range.start, 0) + ranges.length - 1
	return length === row.phrase.length && isPhraseText(row.phrase)
}

function occurrences(text: string, part: string): PhraseRange[] {
	const matches: PhraseRange[] = []
	const isWordChar = (char: string) => /[\p{L}\p{M}\p{N}]/u.test(char)
	for (let start = text.indexOf(part); start >= 0; start = text.indexOf(part, start + 1)) {
		const end = start + part.length
		if (start > 0 && isWordChar(text[start - 1]) && isWordChar(text[start])) continue
		if (end < text.length && isWordChar(text[end - 1]) && isWordChar(text[end])) continue
		matches.push({ start, end })
	}
	return matches
}

export function resolvePhraseSpan(text: string, start: number, end: number, modelPhrase: string) {
	// Separators only exist in the model response. Both forms share the same dictionary key.
	const parts = modelPhrase.split(/\||…|\.{3}/u).map((part) => part.trim())
	const phrase = parts.join(' ')
	if (parts.some((part) => !part) || !isPhraseText(phrase)) return null

	// Anchor one part at the click, then find the nearest matching parts on either side.
	const matches = parts.map((part) => occurrences(text, part))
	let best: PhraseRange[] | null = null
	let bestWidth = Infinity
	for (const [index, candidates] of matches.entries()) {
		for (const anchor of candidates) {
			if (anchor.start > start || anchor.end < end) continue
			const ranges = [anchor]
			for (let i = index - 1; i >= 0; i--) {
				const previous = matches[i].findLast((item) => item.end < ranges[0].start)
				if (!previous) break
				ranges.unshift(previous)
			}
			for (let i = index + 1; i < parts.length; i++) {
				const next = matches[i].find((item) => item.start > ranges[ranges.length - 1].end)
				if (!next) break
				ranges.push(next)
			}
			if (ranges.length !== parts.length) continue
			const width = ranges[ranges.length - 1].end - ranges[0].start
			if (width < bestWidth) {
				best = ranges
				bestWidth = width
			}
		}
	}
	return best ? { phrase, phraseRanges: readPhraseRanges(best) } : null
}

// A cached "set" or "set him down" must not shadow "set | down".
// Expressions entirely inside the gap remain independent.
export function overlapsSplitPhrase(ranges: PhraseRange[], splitParts: PhraseRange[]) {
	return ranges.some(({ start, end }) => splitParts.some((part) => part.start < end && part.end > start))
}

export function usablePhrases<T extends { phrase: string; phrase_ranges: unknown }>(
	rows: T[],
	units: PhraseRange[][] = [],
): T[] {
	// Ignore older answers that split an auxiliary from its verb or cover a whole greeting plus its complement.
	const valid = rows.filter(isUsablePhrase).filter((row) => {
		const ranges = readPhraseRanges(row.phrase_ranges)
		return units.every(
			(unit) =>
				!overlapsSplitPhrase(ranges, unit) ||
				(unit.length === ranges.length &&
					unit.every(({ start, end }, i) => ranges[i].start === start && ranges[i].end === end)),
		)
	})
	const splitParts = valid.flatMap((row) => {
		const ranges = readPhraseRanges(row.phrase_ranges)
		return ranges.length > 1 ? ranges : []
	})
	if (!splitParts.length) return valid
	return valid.filter((row) => {
		const ranges = readPhraseRanges(row.phrase_ranges)
		return ranges.length > 1 || !overlapsSplitPhrase(ranges, splitParts)
	})
}

// Russian has no articles. A standalone English article is not a demonstrative or numeral.
export function phraseGloss(source: string | undefined, target: string, phrase: string, translation: string | null) {
	if (source === 'en' && target === 'ru' && phrase.toLowerCase() === 'the') {
		return 'определённый артикль, отдельно не переводится'
	}
	return translation
}
