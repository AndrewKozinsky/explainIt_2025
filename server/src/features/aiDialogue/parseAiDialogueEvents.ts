import {
	AiDialogueEmotion,
	aiDialogueEmotions,
	AiDialogueEvent,
	AiDialogueNpcActionItem,
	AiDialogueNpcVoice,
	AiDialogueSceneVisualMetadata,
	ParsedAiDialogueTurn,
} from 'types/aiDialogueMessage'
import { Language } from 'utils/languages'
import { CustomError } from 'infrastructure/exceptions/customErrors'
import { errorMessage } from 'infrastructure/exceptions/errorMessage'
import { ErrorStatusCode } from 'infrastructure/exceptions/errorStatusCode'
import { dialogueVoiceSchema } from './audio/aiDialogueAudioConfig'
import { readNpcMetadataField } from './readNpcMetadataField'
import { attachInlineWordMaps, splitWordMapFooter } from './wordMap/inlineWordMaps'
import type { AiDialogueMode } from './aiDialogueLanguageLevel'

type TextEventType = 'sceneUpdate' | 'help' | 'worldEvent'
type ParsedBlock = {
	event: AiDialogueEvent | null
	npcAppearance: null | { npcId: string; appearance: string }
	npcVoice: AiDialogueNpcVoice | null
	scene: null | Omit<AiDialogueSceneVisualMetadata, 'eventIndex'>
}

const EMPTY_BLOCK: ParsedBlock = { event: null, npcAppearance: null, npcVoice: null, scene: null }

/** Разбирает подтверждённый построчный ответ LLM на сюжетные события и визуальные метаданные. */
export function parseAiDialogueEvents(
	raw: string,
	language: Language | undefined,
	mode: AiDialogueMode,
): ParsedAiDialogueTurn {
	const { text: body, footer } = splitWordMapFooter(raw)

	const text = body.trim()
	if (!text) {
		if (mode === 'exam') throw cannotParse()
		return emptyTurn()
	}

	const lines = text.split('\n').map(stripCarriageReturn)
	// Модель иногда копирует строку-заглушку из шаблона формата (например, «<translation>») вместо текста.
	// Такой ответ считается неразобранным, чтобы сработал повтор, а заглушка не попала в диалог.
	if (lines.some(isTemplatePlaceholder)) throw cannotParse()

	const blocks = splitIntoBlocks(lines).map(parseBlock)
	const events: AiDialogueEvent[] = []
	const npcAppearances: ParsedAiDialogueTurn['visualMetadata']['npcAppearances'] = []
	const scenes: AiDialogueSceneVisualMetadata[] = []
	const npcVoices: AiDialogueNpcVoice[] = []

	for (const block of blocks) {
		if (block.event) {
			const eventIndex = events.length
			events.push(block.event)

			if (block.scene) {
				scenes.push({ eventIndex, ...block.scene })
			}
		}

		if (block.npcAppearance) npcAppearances.push(block.npcAppearance)
		if (block.npcVoice) npcVoices.push(block.npcVoice)
	}

	if (events.length === 0) {
		throw cannotParse()
	}

	if (
		mode === 'exam' &&
		!events.some(
			(event) =>
				event.type === 'npcActions' &&
				event.actions.some((action) => action.type === 'speech' && action.content.trim()),
		)
	) {
		throw cannotParse()
	}

	return {
		events:
			mode === 'exam'
				? events.filter((event) => event.type !== 'help').map(withoutTranslation)
				: language
					? attachInlineWordMaps(events, footer, language)
					: events,
		visualMetadata: { npcAppearances, scenes },
		npcVoices,
	}
}

function emptyTurn(): ParsedAiDialogueTurn {
	return { events: [], visualMetadata: { npcAppearances: [], scenes: [] }, npcVoices: [] }
}

function splitIntoBlocks(lines: string[]): string[][] {
	const blocks: string[][] = []
	let current: string[] = []

	for (const line of lines) {
		if (/^(?:sceneUpdate|help|worldEvent)$|^npcActions\|/.test(line.trim()) && current.length) {
			blocks.push(current)
			current = []
		}

		if (line.trim() === '') {
			if (current.length) blocks.push(current)
			current = []
		} else {
			current.push(line)
		}
	}

	if (current.length) blocks.push(current)
	return blocks
}

function parseBlock(block: string[]): ParsedBlock {
	const header = block[0].trim()
	const type = header.split('|')[0].trim()

	if (type === 'npcActions') return parseNpcActions(block)
	if (type === 'sceneUpdate' || type === 'help' || type === 'worldEvent') return parseTextEvent(type, block)

	return EMPTY_BLOCK
}

function parseTextEvent(type: TextEventType, block: string[]): ParsedBlock {
	if (block.length < 2) {
		return EMPTY_BLOCK
	}

	const content = block[1]
	const translationCandidate = block[2] ?? ''
	const translation = isVisualField(translationCandidate) ? '' : translationCandidate
	const event: AiDialogueEvent = { type, content, translation }

	if (type !== 'sceneUpdate') {
		return { ...EMPTY_BLOCK, event }
	}

	const participantLine = block.find((line) => line.trim().startsWith('participants:'))
	const visualLine = block.find((line) => line.trim().startsWith('visual:'))

	const participantNpcIds = (participantLine?.trim().slice('participants:'.length) ?? '')
		.split(',')
		.map((value) => value.trim())
		.filter(Boolean)

	const visualDescription = visualLine?.trim().slice('visual:'.length).trim() || content

	return { ...EMPTY_BLOCK, event, scene: { participantNpcIds, visualDescription } }
}

function parseNpcActions(block: string[]): ParsedBlock {
	const [, npcId = '', npcName = '', npcRole = '', rawEmotion = ''] = block[0].trim().split('|')
	const actions = parseNpcActionItems(block.slice(1))
	if (actions.length === 0) return EMPTY_BLOCK

	const appearance = findAppearance(block)
	const voice = findVoice(block)
	const event: AiDialogueEvent = {
		type: 'npcActions',
		npcId,
		npcName,
		npcRole,
		emotion: normalizeEmotion(rawEmotion),
		actions,
	}
	return {
		...EMPTY_BLOCK,
		event,
		npcAppearance: appearance ? { npcId, appearance } : null,
		npcVoice: voice && npcId ? { npcId, voice } : null,
	}
}

/** JSON-профиль голоса из строки voice:. Некорректный профиль игнорируется: реплики NPC тогда не озвучиваются. */
function findVoice(block: string[]): AiDialogueNpcVoice['voice'] | null {
	const firstAction = block.findIndex((line) => line.trim() === 'action:' || line.trim() === 'speech:')

	for (let i = 1; i < block.length; i += 1) {
		if (firstAction >= 0 && i >= firstAction) break
		const field = readNpcMetadataField(block, i)
		if (field?.name !== 'voice') continue

		try {
			const parsed = dialogueVoiceSchema.safeParse(JSON.parse(field.value ?? ''))
			return parsed.success ? parsed.data : null
		} catch {
			return null
		}
	}

	return null
}

/** The single-line form is trusted only before the first action/speech, where content lines cannot occur. */
function findAppearance(block: string[]): string {
	const firstAction = block.findIndex((line) => line.trim() === 'action:' || line.trim() === 'speech:')

	for (let i = 1; i < block.length; i += 1) {
		const field = readNpcMetadataField(block, i)
		if (field?.name !== 'appearance') continue
		if (field.valueIndex === i && firstAction >= 0 && i > firstAction) continue
		if (field.value) return field.value
	}

	return ''
}

function parseNpcActionItems(body: string[]): AiDialogueNpcActionItem[] {
	const actions: AiDialogueNpcActionItem[] = []
	for (let i = 0; i < body.length; i += 1) {
		const label = body[i].trim()
		if (label !== 'action:' && label !== 'speech:') continue

		const content = body[i + 1] && !isLabel(body[i + 1]) ? body[i + 1] : ''
		if (!content) continue

		const translation = body[i + 2] && !isLabel(body[i + 2]) ? body[i + 2] : ''
		actions.push({ type: label === 'action:' ? 'action' : 'speech', content, translation })
	}
	return actions
}

export function normalizeAiDialogueEmotion(value: null | string | undefined): AiDialogueEmotion {
	return normalizeEmotion(value)
}

function normalizeEmotion(value: null | string | undefined): AiDialogueEmotion {
	const normalized = value?.trim().toLowerCase()
	return aiDialogueEmotions.find((emotion) => emotion === normalized) ?? 'neutral'
}

function isLabel(line: string): boolean {
	const value = line.trim()

	return (
		value === 'action:' ||
		value === 'speech:' ||
		value === 'appearance:' ||
		value === 'voice:' ||
		isVisualField(value)
	)
}

function isVisualField(line: string): boolean {
	const value = line.trim()
	return value.startsWith('participants:') || value.startsWith('visual:')
}

/** Строка целиком из заглушки шаблона формата в угловых скобках: «<translation>», «<speech>». */
function isTemplatePlaceholder(line: string): boolean {
	return /^<[^<>]+>$/.test(line.trim())
}

function stripCarriageReturn(line: string): string {
	return line.endsWith('\r') ? line.slice(0, -1) : line
}

function cannotParse(): CustomError {
	return new CustomError(errorMessage.aiDialogue.cannotParseLlmResponse, ErrorStatusCode.InternalServerError_500)
}

function withoutTranslation(event: AiDialogueEvent): AiDialogueEvent {
	if (event.type === 'npcActions')
		return { ...event, actions: event.actions.map((action) => ({ ...action, translation: '' })) }
	if ('translation' in event) return { ...event, translation: '' }
	return event
}
