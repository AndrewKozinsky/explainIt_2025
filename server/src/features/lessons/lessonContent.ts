import { z } from 'zod'

const text = z.string().trim().min(1)
const key = z.string().regex(/^[a-zA-Z0-9_-]+$/)
const array = <T extends z.ZodType>(item: T) => z.array(item).min(1)

function block<T extends string, C extends z.ZodRawShape>(type: T, config: C) {
	return z.strictObject({ type: z.literal(type), config: z.strictObject(config) })
}

const contentBlocks = [
	block('header', { title: text, hTag: z.union([z.literal(3), z.literal(4), z.literal(5)]) }),
	block('text', { children: text }),
	block('formula', { parts: array(z.strictObject({ text, caption: text })), translation: text }),
	block('examples', { items: array(z.strictObject({ original: text, translation: text })) }),
	block('correction', { incorrect: text, correct: text }),
	block('table', { columns: array(text), rows: array(array(text)) }).refine(
		({ config }) => config.rows.every((row) => row.length === config.columns.length),
		'Inconsistent table width',
	),
	block('list', { type: z.enum(['dots', 'numbers']), items: array(text) }),
	block('divider', {}),
	block('dialogue', { lines: array(z.strictObject({ speaker: z.enum(['a', 'b']), text })) }),
] as const

export const articleSchema = z.strictObject({
	title: text,
	blocks: array(
		z.discriminatedUnion('type', [
			...contentBlocks,
			block('note', { blocks: array(z.discriminatedUnion('type', contentBlocks)) }),
			block('exercise', { exerciseKey: key }),
		]),
	),
})

export const exercisesSchema = z.strictObject({
	exercises: array(
		z.strictObject({
			key,
			sentences: array(z.strictObject({ text, guidance: text.nullable(), translations: array(text).max(4) })),
		}),
	),
})

export type GeneratedLesson = z.infer<typeof articleSchema> & z.infer<typeof exercisesSchema>
type SourceExercise = { key: string; sentences: string[] }

// В старых уроках перевод примера мог оказаться в конце пояснения.
export function readArticle(value: unknown) {
	const article = articleSchema.parse(value)
	article.blocks = article.blocks.flatMap<(typeof article.blocks)[number]>((block) => {
		if (block.type !== 'text') return [block]
		const pair = /^(.+):\s+\*([^*]+)\*\s+—\s+«([^»]+)»[.]?$/u.exec(block.config.children)
		if (!pair) return [block]
		return [
			{ type: 'text', config: { children: pair[1] + ':' } },
			{ type: 'examples', config: { items: [{ original: pair[2], translation: pair[3] }] } },
		]
	})
	return article
}

// Сохраняем исходные предложения до преобразования Markdown, чтобы обнаружить пропуски и перестановки.
export function parseDraft(markdown: string) {
	const exercises: SourceExercise[] = []
	const article: string[] = []
	let current: SourceExercise | undefined

	for (const raw of markdown.split(/\r?\n/)) {
		const line = raw.trim()
		const start = /^:::exercise\s+([\w-]+)$/.exec(line)
		if (start) {
			if (current || exercises.some((e) => e.key === start[1]))
				throw new Error('Invalid exercise boundary or duplicate key')
			current = { key: start[1], sentences: [] }
			article.push(line, ':::')
		} else if (line === ':::') {
			if (!current?.sentences.length) throw new Error('Empty or unexpected exercise')
			exercises.push(current)
			current = undefined
		} else if (line.startsWith(':::')) {
			throw new Error('Invalid exercise marker')
		} else if (current) {
			if (!line) continue
			const sentence = /^(?:[-*]|\d+[.)])\s+(.+)$/.exec(line)
			if (!sentence) throw new Error('Expected one source sentence per list item')
			current.sentences.push(sentence[1])
		} else article.push(raw)
	}

	if (current || !exercises.length) {
		throw new Error('Incomplete lesson draft')
	}

	return { markdown: article.join('\n'), exercises }
}

// Короткий урок с явно размеченными примерами не требует запроса на форматирование.
export function simpleArticle({ markdown, exercises }: ReturnType<typeof parseDraft>) {
	if (exercises.length !== 1) return null

	const [heading, paragraph, ...rest] = markdown
		.split(/\r?\n/)
		.map((line) => line.trim())
		.filter(Boolean)

	const title = /^#\s+(.+)$/.exec(heading)?.[1]
	if (!title || !paragraph || rest.pop() !== ':::' || rest.pop() !== `:::exercise ${exercises[0].key}`) {
		return null
	}

	if (/^(?:#|>|[-*+]\s|\d+[.)]\s|\|)/.test(paragraph) || paragraph.includes('→')) {
		return null
	}

	const items = []
	for (const line of rest) {
		const pair = /^>\s+(.+?)\s+→\s+(.+)$/.exec(line)
		if (!pair) return null
		items.push({ original: pair[1], translation: pair[2] })
	}

	return readArticle({
		title,
		blocks: [
			{ type: 'text', config: { children: paragraph } },
			...(items.length ? [{ type: 'examples', config: { items } }] : []),
			{ type: 'exercise', config: { exerciseKey: exercises[0].key } },
		],
	})
}

export function parseArticle(json: string, source: SourceExercise[]) {
	const article = readArticle(JSON.parse(json))
	const keys = article.blocks.flatMap((b) => (b.type === 'exercise' ? [b.config.exerciseKey] : []))

	if (
		!article.blocks.some((b) => b.type === 'text') ||
		keys.length !== source.length ||
		keys.some((k, i) => k !== source[i].key)
	) {
		throw new Error('Missing explanation or mismatched exercise references')
	}

	return article
}

export function normalizeTranslation(value: string) {
	return value
		.normalize('NFC')
		.replace(/[’‘ʼ]/g, "'")
		.replace(/[‐‑‒–—−]/g, '-')
		.replace(/\s+/gu, ' ')
		.trim()
		.replace(/(?<!\.)\.$/, '')
		.trimEnd()
}

export function parseExercises(json: string, source: SourceExercise[]) {
	const { exercises } = exercisesSchema.parse(JSON.parse(json))

	if (exercises.length !== source.length) {
		throw new Error('Exercise count changed')
	}

	for (const [index, exercise] of exercises.entries()) {
		const original = source[index]
		if (exercise.key !== original.key || exercise.sentences.length !== original.sentences.length)
			throw new Error('Exercise changed')
		const seen = new Set<string>()
		for (const [i, sentence] of exercise.sentences.entries()) {
			if (sentence.text !== original.sentences[i]) throw new Error('Source sentence changed')
			const normalized = normalizeTranslation(sentence.text)
			if (!normalized || seen.has(normalized)) throw new Error('Invalid or duplicate source sentence')
			seen.add(normalized)
			const translations = sentence.translations.map(normalizeTranslation)
			if (translations.includes('') || new Set(translations).size !== translations.length)
				throw new Error('Invalid or duplicate translation')
			sentence.translations = translations
		}
	}

	return exercises
}
