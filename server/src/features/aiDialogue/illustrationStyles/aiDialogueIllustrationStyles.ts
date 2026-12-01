import { getR2EnvironmentPrefix } from 'infrastructure/cloudflareS3/r2EnvironmentPrefix'
import { CustomError } from 'infrastructure/exceptions/customErrors'
import { errorMessage } from 'infrastructure/exceptions/errorMessage'
import { ErrorStatusCode } from 'infrastructure/exceptions/errorStatusCode'
import { aiDialogueIllustrationStyleCatalog, AiDialogueIllustrationStyleCatalog } from './catalog'

const styleIdPattern = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/

/** Проверяет каталог без фиксированного списка id, enum БД или внешних запросов. */
export function getAiDialogueIllustrationStyleCatalog(
	catalog: AiDialogueIllustrationStyleCatalog = aiDialogueIllustrationStyleCatalog,
): AiDialogueIllustrationStyleCatalog {
	const ids = catalog.styles.map((style) => style.id)

	const invalid = catalog.styles.some(
		(style) =>
			!styleIdPattern.test(style.id) ||
			style.id.length > 64 ||
			!style.stylePrompt.trim() ||
			!style.titleKey.trim(),
	)

	if (invalid || new Set(ids).size !== ids.length || !ids.includes(catalog.defaultStyleId)) {
		throw new CustomError(
			errorMessage.aiDialogue.invalidIllustrationStyleCatalog,
			ErrorStatusCode.InternalServerError_500,
		)
	}

	return catalog
}

/** Отсутствие/null выбирает стиль по умолчанию; клиент не может передать произвольный ключ R2. */
export function getNewAiDialogueIllustrationStyle(id?: string | null) {
	const catalog = getAiDialogueIllustrationStyleCatalog()

	const style = catalog.styles.find((item) => item.id === (id ?? catalog.defaultStyleId))
	if (!style) {
		throw new CustomError(errorMessage.aiDialogue.illustrationStyleNotFound, ErrorStatusCode.BadRequest_400)
	}

	return style
}

export function getAiDialogueIllustrationStyleKey(
	mode: string | undefined,
	index: number,
	kind: 'reference' | 'preview' = 'reference',
): string {
	const suffix = kind === 'preview' ? '.preview.webp' : '.webp'
	return `${getR2EnvironmentPrefix('ai-dialogue-styles', mode)}style-${index + 1}${suffix}`
}

export type AiDialogueImageStyleSnapshot = {
	illustrationStyleId: string
	stylePrompt: string
	styleAvatarReferenceS3Key: string
	styleSceneReferenceS3Key: string
}

/** Фиксирует выбранный в БД стиль для новых заданий; worker не перечитывает каталог. */
export function getAiDialogueImageStyleSnapshot(
	illustrationStyleId: string,
	mode: string | undefined,
): AiDialogueImageStyleSnapshot {
	const { styles } = getAiDialogueIllustrationStyleCatalog()
	const index = styles.findIndex((style) => style.id === illustrationStyleId)

	const style = styles[index]
	if (!style) {
		throw new CustomError(
			errorMessage.aiDialogue.invalidIllustrationStyleCatalog,
			ErrorStatusCode.InternalServerError_500,
		)
	}

	const styleReferenceS3Key = getAiDialogueIllustrationStyleKey(mode, index)

	return {
		illustrationStyleId: style.id,
		stylePrompt: style.stylePrompt,
		styleAvatarReferenceS3Key: styleReferenceS3Key,
		styleSceneReferenceS3Key: styleReferenceS3Key,
	}
}
