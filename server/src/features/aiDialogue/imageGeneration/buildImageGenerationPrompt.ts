import { z } from 'zod'
import { OpenAIImageModels } from 'types/imageGenerationModels'
import {
	ImageGenerationInput,
	ImageGenerationReference,
} from 'infrastructure/imageGenerationProviderAdapter/ImageGenerationProvider.interface'
import { AI_DIALOGUE_EMOTION_LAYOUT_VERSION } from '../aiDialogueVisualConfig'

const common = {
	// Ранние задания могли сохраняться без ID стиля.
	illustrationStyleId: z.string().min(1).optional(),
	model: z.enum(OpenAIImageModels),
	// Текст используется только для старых заданий без изображения-эталона.
	stylePrompt: z.string().min(1).optional(),
	size: z.object({ width: z.number().int().positive(), height: z.number().int().positive() }).strict(),
	quality: z.enum(['low', 'medium', 'high']),
	format: z.enum(['png', 'jpeg', 'webp']),
	// Старые задания сжатие не содержат; тогда используется значение поставщика по умолчанию.
	compression: z.number().int().min(0).max(100).optional(),
	// Consumer checkpoint metadata added atomically during claim, never changes generation parameters.
	resultS3Key: z.string().min(1).optional(),
	styleAvatarReferenceS3Key: z.string().nullable(),
	styleSceneReferenceS3Key: z.string().nullable(),
}

const emotionSchema = z.object({
	...common,
	appearance: z.string().min(1),
	layoutVersion: z.literal(AI_DIALOGUE_EMOTION_LAYOUT_VERSION),
	aspectRatio: z.literal('4:3'),
})

const sceneSchema = z.object({
	...common,
	visualDescription: z.string().min(1),
	aspectRatio: z.literal('2:1'),
	dialogueId: z.number().int().positive(),
	participantNpcIds: z.array(z.string()),
	participantCharacterIds: z.array(z.number().int().positive()),
	userAvatarS3Key: z.string().min(1),
})

export type ImageGenerationSnapshot = z.infer<typeof emotionSchema> | z.infer<typeof sceneSchema>

export function parseImageGenerationSnapshot(type: string, input: string): ImageGenerationSnapshot {
	const data: unknown = JSON.parse(input)

	if (type === 'emotionSheet') {
		const parsed = emotionSchema.parse(data)
		if (!parsed.styleAvatarReferenceS3Key && !parsed.stylePrompt) throw new Error('Missing emotion sheet style')
		if (parsed.size.width * 3 !== parsed.size.height * 4 || parsed.size.width % 4 || parsed.size.height % 3)
			throw new Error('Emotion sheet requires an exact 4x3 grid of square cells')
		return parsed
	}

	if (type === 'scene') {
		const parsed = sceneSchema.parse(data)
		if (!parsed.styleSceneReferenceS3Key && !parsed.stylePrompt) throw new Error('Missing scene style')
		if (parsed.size.width !== parsed.size.height * 2) throw new Error('Scene requires a 2:1 pixel size')
		if (parsed.participantNpcIds.length !== parsed.participantCharacterIds.length) {
			throw new Error('Scene participant IDs do not match')
		}
		return parsed
	}
	throw new Error(`Unsupported image generation type: ${type}`)
}

/** References must be ordered as style for a sprite; user, NPCs, then style for a scene. */
export function buildImageGenerationInput(snapshot: ImageGenerationSnapshot, images: string[]): ImageGenerationInput {
	const expectedReferences =
		'appearance' in snapshot
			? Number(Boolean(snapshot.styleAvatarReferenceS3Key))
			: 1 + snapshot.participantNpcIds.length + Number(Boolean(snapshot.styleSceneReferenceS3Key))
	if (images.length !== expectedReferences) throw new Error('Missing or extra image references')

	const prompt = 'appearance' in snapshot ? buildEmotionPrompt(snapshot) : buildScenePrompt(snapshot)
	const references = images.map((image, index) => referenceFromDataUri(image, referencePurpose(snapshot, index)))

	return {
		model: snapshot.model,
		prompt,
		size: snapshot.size,
		quality: snapshot.quality,
		format: snapshot.format,
		...(snapshot.compression !== undefined ? { compression: snapshot.compression } : {}),
		...(references.length ? { references } : {}),
	}
}

/** Adapt the existing validated R2 data URIs to the neutral byte contract without transcoding. */
function referenceFromDataUri(image: string, purpose: string): ImageGenerationReference {
	const match = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/]+={0,2})$/.exec(image)
	if (!match) throw new Error('Invalid prepared image reference')

	return { bytes: Buffer.from(match[2], 'base64'), mimeType: match[1], purpose }
}

function referencePurpose(snapshot: ImageGenerationSnapshot, index: number): string {
	if ('appearance' in snapshot) return 'Visual style only; do not copy the character'

	if (index === 0)
		return 'Participant identity and clothing only; pose, head orientation and gaze come from the scene'

	if (index <= snapshot.participantNpcIds.length)
		return `NPC ${snapshot.participantNpcIds[index - 1]} identity and clothing only; pose and gaze come from the scene`

	return 'Visual style only; do not copy composition or characters'
}

function buildEmotionPrompt(input: z.infer<typeof emotionSchema>): string {
	return [
		input.styleAvatarReferenceS3Key
			? 'Use Image 1 as the visual style reference for every portrait. Match its medium, palette, texture, and rendering. Do not copy any person, face, facial features, hairstyle or composition from it.'
			: input.stylePrompt,
		'Create one emotion sprite sheet with exactly 12 close-up facial portraits of the same adult character.',
		'LAYOUT:',
		'4 columns and 3 rows of equal square cells. The full image has a 4:3 width-to-height ratio. Cells touch edge to edge and cover the entire image.',
		'Exact expressions, listed left to right within each row:',
		'Top row: neutral | happy | sad | angry',
		'Middle row: surprised | confused | worried | embarrassed',
		'Bottom row: thoughtful | skeptical | relieved | encouraging',
		'Show each expression exactly once in its assigned cell.',
		'CHARACTER:',
		input.appearance,
		'Create an original identity with its own facial structure and distinctive features according to this description. The style reference does not define this character.',
		'FRAMING:',
		'Close-up, front-facing facial portraits. The face is the dominant element, with a visible, even empty margin around the complete head. Leave at least 5% of the cell width as free background between the head and each of the top, bottom, left, and right edges. Keep the entire forehead, hairstyle, both ears, eyebrows, eyes, nose, mouth, and chin fully visible inside every cell. Do not crop the head, face, hair, or ears. No shoulders, chest, or torso. Minimal visible neck and background. Keep the same face size, eye level, and head position in every cell.',
		'EXPRESSIONS:',
		'Make each expression distinct and immediately readable at small avatar sizes. Communicate emotion through clear changes in eyebrows, eyes, and mouth. Use natural but pronounced expressions without distorting facial proportions. Avoid subtle expressions that disappear when the image is downscaled.',
		'CONSISTENCY:',
		'Keep identical identity, facial features, hairstyle, camera angle, lighting, and background across all cells. Only the facial expression changes.',
		'Use the requested visual style consistently in all cells. Preserve natural adult facial proportions and readable facial features.',
		'No text, labels, visible grid lines, borders, gaps, or outer margins.',
	]
		.filter(Boolean)
		.join('\n')
}

function buildScenePrompt(input: z.infer<typeof sceneSchema>): string {
	const participants = input.participantNpcIds.map((npcId, index) => `Image ${index + 2} is NPC ${npcId}.`)
	const styleIndex = input.participantNpcIds.length + 2

	return [
		input.styleSceneReferenceS3Key
			? `Image ${styleIndex} supplies visual style only. Match its medium, palette, texture, and rendering throughout the scene. Do not copy its composition or characters.`
			: input.stylePrompt,
		`Depict this exact scene: ${input.visualDescription}`,
		'Image 1 is the participant. Include the participant in the scene and preserve the identity and clothing of all participants.',
		...participants,
		input.participantNpcIds.length
			? `Only these NPCs may be depicted, and only where visible in the described moment: ${input.participantNpcIds.join(', ')}. A reference establishes identity, not permission to reveal an occluded person.`
			: 'No NPC is visible in this scene. Show the participant without any other people, including visitors, faces, silhouettes or reflections.',
		'Physical continuity and visibility take precedence over composition, recognizable faces and eye contact. Depict only this exact moment, not a later action or reveal. Keep the participant in the established location and on the stated side of doors, walls and other barriers. Preserve whether each door is open or closed. Never open, remove or make an opaque barrier transparent to fit people into the picture.',
		'Keep the camera on the participant’s side of any opaque barrier and show only what is visible from that side. People who are only heard, remote, off-screen or hidden must stay out of view; do not reveal them through cutaways, split views, transparent walls, reflections or invented silhouettes. For a knock at a closed apartment door, show the participant inside the apartment and the closed door from the interior; keep the visitor and exterior hallway unseen.',
		'Use participant references only to preserve identity, facial features, hairstyle and clothing. Reconstruct each person in the pose required by this scene. Do not copy the reference photo’s body pose, head angle, gaze direction, camera viewpoint or background; a front-facing portrait or an over-the-shoulder photo is not a pose instruction.',
		'Only for a face-to-face conversation with a visible NPC and an unobstructed line of sight, orient the participant’s body, head and eyes toward that NPC’s face, and the speaking NPC toward the participant. With multiple visible NPCs, use the current speaker indicated by the scene description. When the speaker is unseen or the scene has another focus, direct attention toward the actual source of sound, object or activity instead; never invent eye contact through a barrier.',
		'Show every visible person directly, never through mirrors, reflections or screens. Do not draw any person’s face in a mirror, window or other reflective surface; keep mirrors empty or blurred. If the scene mentions a glance in a mirror, show that person in their real position looking at the mirror, not a reflection of their face.',
		'Choose a side or three-quarter camera view that respects these spatial and visibility constraints. Make mutual attention clear only when people can actually see each other. Do not force frontal faces for recognition: preserve identity in profile and three-quarter views as needed.',
		'Keep each participant a separate recognizable person. Never transfer the participant’s face or facial features to an NPC, or blend the identities. Render all participants in the requested visual style.',
		'Compose one wide scene, with no text, UI or watermarks.',
	]
		.filter(Boolean)
		.join('\n')
}
