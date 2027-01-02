import { MAX_PHRASE_WORDS, phraseGloss, type PhraseRange } from 'utils/phraseSpan'
import type { PhraseContext } from './buildPhraseTranslationPrompt'
import type { Language } from 'utils/languages'

export type PhraseWord = { text: string; start: number; end: number }
export type TranslatedUnit = { phrase: string; phraseRanges: PhraseRange[]; translate: string }

// Match the reader's word IDs, including apostrophes, repeated words and UTF-16 offsets.
export function phraseWords(text: string, language: Language) {
	return [...new Intl.Segmenter(language, { granularity: 'word' }).segment(text)]
		.filter((s) => s.isWordLike)
		.map((s) => ({ text: s.segment, start: s.index, end: s.index + s.segment.length }))
}

function unitFromWords(text: string, words: PhraseWord[]) {
	const phraseRanges: PhraseRange[] = []
	for (const { start, end } of words) {
		const prev = phraseRanges.at(-1)
		if (prev && (!text.slice(prev.end, start).trim() || start === prev.end + 1)) prev.end = end
		else phraseRanges.push({ start, end })
	}
	return { phrase: phraseRanges.map((r) => text.slice(r.start, r.end)).join(' '), phraseRanges }
}

// Older word-by-word entries may be incomplete or overlap. Never use a partial partition.
export function isCompletePartition(
	text: string,
	words: PhraseWord[],
	rows: { phrase: string; phraseRanges: PhraseRange[]; translate: string | null }[],
) {
	if (!words.length || !rows.length) return false
	const ranges = rows.flatMap((row) => row.phraseRanges).sort((a, b) => a.start - b.start)
	let index = 0

	for (const { start, end } of ranges) {
		if (words[index]?.start !== start) return false
		while (index < words.length && words[index].end <= end) index++
		if (words[index - 1]?.end !== end) return false
	}

	return (
		index === words.length &&
		rows.every(
			(r) =>
				r.translate &&
				r.phraseRanges.length &&
				r.phraseRanges.map((s) => text.slice(s.start, s.end)).join(' ') === r.phrase,
		)
	)
}

// Limit corrections to known adverbs with their own separate gloss. Never strip
// arbitrary shared words (articles, pronouns, negatives, parts of names, etc.).
const modifiers: Record<Language, string[][]> = {
	en: [
		['often', 'frequently'],
		['already'],
		['again', 'once more'],
		['finally', 'at last'],
		['always'],
		['sometimes'],
		['yesterday'],
		['today'],
		['tomorrow'],
		['for a long time'],
	],
	ru: [
		['часто'],
		['уже'],
		['снова', 'вновь', 'опять', 'ещё раз', 'еще раз', 'в очередной раз'],
		['наконец', 'наконец-то'],
		['всегда'],
		['иногда'],
		['вчера'],
		['сегодня'],
		['завтра'],
		['долго'],
	],
	es: [
		['ya'],
		['siempre'],
		['ayer'],
		['hoy'],
		['mañana'],
		['otra vez', 'de nuevo'],
		['a menudo'],
		['por fin', 'finalmente'],
	],
	fr: [['déjà'], ['souvent'], ['enfin'], ['toujours'], ['hier'], ['demain'], ['encore']],
	de: [
		['oft'],
		['schon', 'bereits'],
		['wieder'],
		['endlich'],
		['immer'],
		['gestern'],
		['heute'],
		['morgen'],
		['lange'],
	],
	it: [['già'], ['spesso'], ['finalmente'], ['sempre'], ['ieri'], ['oggi'], ['domani'], ['di nuovo']],
	tr: [['sık sık'], ['zaten'], ['tekrar', 'yine'], ['sonunda'], ['daima'], ['dün'], ['bugün'], ['yarın']],
}

function removeRepeatedModifiers(units: TranslatedUnit[], input: PhraseContext) {
	const { sourceLanguageCode: source, targetLanguageCode: target, text } = input

	for (const modifier of units) {
		const lower = modifier.phrase.toLocaleLowerCase(source)
		if (!modifiers[source].some((group) => group.includes(lower)) || modifier.phraseRanges.length !== 1) continue
		// In Spanish "otra vez" is a unit. Its last word alone sometimes leaks into the gloss.
		if (source === 'es' && target === 'ru' && lower === 'otra vez' && modifier.translate.toLowerCase() === 'раз') {
			modifier.translate = 'ещё раз'
		}
		const gloss = modifier.translate.toLocaleLowerCase(target)
		const equivalents = modifiers[target].find((group) => group.includes(gloss))
		if (!equivalents) continue
		const [m] = modifier.phraseRanges
		for (const unit of units) {
			if (unit === modifier || (unit.phraseRanges.length === 1 && !/\s/u.test(unit.phrase))) continue
			const first = unit.phraseRanges[0],
				last = unit.phraseRanges.at(-1)!
			const inGap = m.start > first.start && m.end < last.end
			const nextTo =
				(m.end <= first.start && !text.slice(m.end, first.start).trim()) ||
				(last.end <= m.start && !text.slice(last.end, m.start).trim())
			if (!inGap && !nextTo) continue
			const tokens = unit.translate.split(/\s+/u)
			for (const term of equivalents) {
				const size = term.split(' ').length
				const i = tokens.findIndex(
					(_, start) =>
						tokens
							.slice(start, start + size)
							.join(' ')
							.toLocaleLowerCase(target) === term,
				)
				if (i !== -1 && tokens.length > size) {
					tokens.splice(i, size)
					unit.translate = tokens.join(' ')
					break
				}
			}
		}
	}
}

// These forms can also be pronouns. Only override a gloss copied from the following noun.
const articleForms: Partial<Record<Language, string[]>> = {
	es: ['el', 'la', 'los', 'las'],
	fr: ['le', 'la', 'les'],
	it: ['il', 'lo', 'la', 'i', 'gli', 'le'],
	de: ['der', 'die', 'das', 'den', 'dem', 'des'],
}

function fixCopiedArticleGloss(units: TranslatedUnit[], input: PhraseContext) {
	const articles = articleForms[input.sourceLanguageCode]
	if (!articles || input.targetLanguageCode !== 'ru') return
	for (const [i, unit] of units.entries()) {
		if (!articles.includes(unit.phrase.toLowerCase())) continue
		const next = units[i + 1]
		if (
			next &&
			unit.translate.toLowerCase() === next.translate.toLowerCase() &&
			!input.text.slice(unit.phraseRanges[0].end, next.phraseRanges[0].start).trim()
		) {
			unit.translate = 'определённый артикль, отдельно не переводится'
		}
	}
}

export function parsePhraseTranslationResult(
	content: string,
	input: PhraseContext,
	words: PhraseWord[],
): TranslatedUnit[] | null {
	const units: TranslatedUnit[] = []
	const used = new Set<number>()
	for (const line of content.trim().split(/\r?\n/u)) {
		if (!line.trim()) continue
		const match = line.match(/^\s*(\d+(?:\s*,\s*\d+)*)\s*\|\s*([^|]+)$/u)
		if (!match) return null
		const ids = match[1].split(',').map(Number)
		const gloss = match[2].trim()
		if (ids.length > MAX_PHRASE_WORDS || !gloss) return null
		const selected: PhraseWord[] = []
		for (const [i, id] of ids.entries()) {
			if (!words[id - 1] || used.has(id) || (i > 0 && id <= ids[i - 1])) return null
			used.add(id)
			selected.push(words[id - 1])
		}
		const unit = unitFromWords(input.text, selected)
		const translate = phraseGloss(input.sourceLanguageCode, input.targetLanguageCode, unit.phrase, gloss) ?? gloss
		if (!/[\p{L}\p{N}]/u.test(translate)) {
			if (
				input.targetLanguageCode !== 'ru' ||
				!articleForms[input.sourceLanguageCode]?.includes(unit.phrase.toLowerCase()) ||
				!/^[-–—]$/.test(translate)
			)
				return null
			units.push({ ...unit, translate: 'определённый артикль, отдельно не переводится' })
			continue
		}
		units.push({ ...unit, translate })
	}
	if (!words.length || used.size !== words.length) return null
	units.sort((a, b) => a.phraseRanges[0].start - b.phraseRanges[0].start)
	removeRepeatedModifiers(units, input)
	fixCopiedArticleGloss(units, input)
	return units
}

export function parseExamples(content: string) {
	const rows = content
		.trim()
		.split(/\r?\n/u)
		.filter((line) => line.trim())
		.map((line) => line.split('|').map((s) => s.trim()))
	if (rows.length !== 2 || rows.some((fields) => fields.length !== 2 || fields.some((s) => !s))) return null
	return rows.map(([text, translate]) => ({ text, translate }))
}
