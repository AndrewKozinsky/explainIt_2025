jest.mock('@nestjs/common', () => ({ Injectable: () => (target: unknown) => target }))
jest.mock('infrastructure/mainConfig/mainConfig.service', () => ({ MainConfigService: class {} }))

import { OpenAIImageModels } from 'types/imageGenerationModels'
import { PrismaService } from 'db/prisma.service'
import { aiDialogueIllustrationStyleCatalog } from 'features/aiDialogue/illustrationStyles/catalog'
import {
	buildImageGenerationInput,
	parseImageGenerationSnapshot,
} from 'features/aiDialogue/imageGeneration/buildImageGenerationPrompt'
import { parseAiDialogueEvents } from 'features/aiDialogue/parseAiDialogueEvents'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { AiDialogueTurnRepository } from './aiDialogueTurn.repository'

function createHarness(illustrationStyleId = 'realism', mode = 'localdev') {
	const tx = {
		aiDialogue: {
			findUniqueOrThrow: jest.fn().mockResolvedValue({
				illustration_style_id: illustrationStyleId,
				user: { avatar_preset_id: 'female-1', avatar_s3_key: 'retained.webp' },
			}),
		},
		aiDialogueCharacter: {
			findUnique: jest.fn(),
			create: jest.fn(),
			findMany: jest.fn().mockResolvedValue([{ id: 10, npc_id: 'npc_1' }]),
		},
		aiDialogueMessage: { create: jest.fn() },
		aiDialogueVoice: { createMany: jest.fn() },
		imageGenerationJob: { create: jest.fn() },
		imageGenerationOutbox: { create: jest.fn() },
	}

	const prisma = {
		$transaction: jest.fn(async (callback: (client: typeof tx) => unknown) => callback(tx)),
	} as unknown as PrismaService

	const config = { get: jest.fn(() => ({ mode })) }
	return { repository: new AiDialogueTurnRepository(prisma, config as unknown as MainConfigService), tx, config }
}

describe('AiDialogueTurnRepository', () => {
	it('saves the scene without creating a scene image job when illustrations are disabled', async () => {
		const { repository, tx } = createHarness()
		tx.aiDialogueMessage.create.mockResolvedValueOnce({ id: 100 }).mockResolvedValueOnce({ id: 101 })
		tx.aiDialogueCharacter.findUnique.mockResolvedValue(null)
		tx.aiDialogueCharacter.create.mockResolvedValue({ id: 10, appearance: 'dark hair' })
		tx.imageGenerationJob.create.mockResolvedValue({ id: 30 })

		await expect(
			repository.saveGeneratedTurn({
				dialogueId: 5,
				generateSceneImage: false,
				turn: parseAiDialogueEvents(
					'sceneUpdate\nAn office.\nКабинет.\nvisual:A conversation in an office.\n\nnpcActions|npc_1|Alex|receptionist|neutral\nspeech:\nHello.\nЗдравствуйте.',
					undefined,
					'practice',
				),
			}),
		).resolves.toEqual([100, 101])

		const sceneMessage = tx.aiDialogueMessage.create.mock.calls[0][0].data
		expect(sceneMessage.type).toBe('sceneUpdate')
		expect(JSON.parse(sceneMessage.payload)).toMatchObject({
			content: 'An office.',
			visualDescription: 'A conversation in an office.',
			withImage: false,
		})
		expect(tx.imageGenerationJob.create).toHaveBeenCalledTimes(1)
		expect(tx.imageGenerationJob.create).toHaveBeenCalledWith({
			data: expect.objectContaining({ type: 'emotionSheet' }),
		})
		expect(tx.imageGenerationOutbox.create).toHaveBeenCalledWith({ data: { job_id: 30 } })
	})

	it.each(['localdev', 'servermaster'])('uses each saved style for both new NPCs and scenes in %s', async (mode) => {
		for (const [index, style] of aiDialogueIllustrationStyleCatalog.styles.entries()) {
			const { repository, tx } = createHarness(style.id, mode)
			tx.aiDialogueCharacter.findUnique.mockResolvedValue(null)
			tx.aiDialogueCharacter.create.mockResolvedValue({ id: 10, appearance: 'dark hair' })
			tx.aiDialogueMessage.create.mockResolvedValueOnce({ id: 100 }).mockResolvedValueOnce({ id: 101 })
			tx.imageGenerationJob.create.mockResolvedValue({ id: 30 })

			await repository.saveGeneratedTurn({
				dialogueId: 5,
				turn: parseAiDialogueEvents(
					[
						'sceneUpdate',
						'An office.',
						'Кабинет.',
						'participants:npc_1',
						'visual:A conversation in an office.',
						'',
						'npcActions|npc_1|Alex|receptionist|neutral',
						'appearance:',
						'dark hair',
						'speech:',
						'Hello.',
						'Здравствуйте.',
					].join('\n'),
					undefined,
					'practice',
				),
			})
			expect(tx.aiDialogue.findUniqueOrThrow).toHaveBeenCalledTimes(1)
			for (const [job] of tx.imageGenerationJob.create.mock.calls) {
				const snapshot = parseImageGenerationSnapshot(job.data.type, job.data.input)
				expect(snapshot).toMatchObject({
					illustrationStyleId: style.id,
					styleAvatarReferenceS3Key: `ai-dialogue-styles/${mode}/style-${index + 1}.webp`,
					styleSceneReferenceS3Key: `ai-dialogue-styles/${mode}/style-${index + 1}.webp`,
				})
				expect(snapshot).not.toHaveProperty('stylePrompt')
				if (job.data.type === 'scene') {
					expect(snapshot).toHaveProperty('userAvatarS3Key', `user-avatars-shared/${mode}/female-1.jpg`)
				}
			}
			expect(tx.imageGenerationJob.create).toHaveBeenCalledTimes(2)
			expect(tx.imageGenerationOutbox.create).toHaveBeenCalledTimes(2)
		}
	})

	it('captures the saved style for a new NPC without sceneUpdate', async () => {
		const { repository, tx } = createHarness('watercolor')
		tx.aiDialogueCharacter.findUnique.mockResolvedValue(null)
		tx.aiDialogueCharacter.create.mockResolvedValue({ id: 10, appearance: 'dark hair' })
		tx.aiDialogueMessage.create.mockResolvedValue({ id: 100 })
		tx.imageGenerationJob.create.mockResolvedValue({ id: 30 })
		await repository.saveGeneratedTurn({
			dialogueId: 5,
			turn: parseAiDialogueEvents(
				[
					'npcActions|npc_1|Alex|receptionist|neutral',
					'appearance:',
					'dark hair',
					'speech:',
					'Hello.',
					'Здравствуйте.',
				].join('\n'),
				undefined,
				'practice',
			),
		})
		expect(tx.imageGenerationJob.create).toHaveBeenCalledTimes(1)
		expect(tx.imageGenerationJob.create.mock.calls[0][0].data.type).toBe('emotionSheet')
		expect(JSON.parse(tx.imageGenerationJob.create.mock.calls[0][0].data.input)).toMatchObject({
			illustrationStyleId: 'watercolor',
			styleAvatarReferenceS3Key: 'ai-dialogue-styles/localdev/style-3.webp',
		})
	})

	it('does not persist messages or jobs for an invalid saved style', async () => {
		const { repository, tx } = createHarness('unknown')
		await expect(
			repository.saveGeneratedTurn({
				dialogueId: 5,
				turn: parseAiDialogueEvents('sceneUpdate\nAn office.\nКабинет.', undefined, 'practice'),
			}),
		).rejects.toMatchObject({ statusCode: 500 })
		expect(tx.aiDialogueMessage.create).not.toHaveBeenCalled()
		expect(tx.imageGenerationJob.create).not.toHaveBeenCalled()
	})

	it.each([
		{
			avatar_preset_id: 'female-1',
			avatar_s3_key: 'retained.webp',
			expectedKey: 'user-avatars-shared/localdev/female-1.jpg',
		},
		{ avatar_preset_id: null, avatar_s3_key: 'uploaded.webp', expectedKey: 'uploaded.webp' },
	])('persists scene metadata and the selected avatar $expectedKey in the same transaction', async (profile) => {
		const { repository, tx } = createHarness()
		tx.aiDialogue.findUniqueOrThrow.mockResolvedValue({ illustration_style_id: 'realism', user: profile })
		tx.aiDialogueCharacter.findUnique.mockResolvedValue(null)
		tx.aiDialogueCharacter.create.mockResolvedValue({ id: 10, appearance: 'short dark hair' })
		tx.aiDialogueMessage.create.mockResolvedValueOnce({ id: 100 }).mockResolvedValueOnce({ id: 101 })
		tx.imageGenerationJob.create.mockResolvedValueOnce({ id: 30 }).mockResolvedValueOnce({ id: 31 })

		const messageIds = await repository.saveGeneratedTurn({
			dialogueId: 5,
			turn: {
				events: [
					{
						type: 'npcActions',
						npcId: 'npc_1',
						npcName: 'Alex',
						npcRole: 'passer-by',
						emotion: 'worried',
						actions: [{ type: 'speech', content: 'Hello', translation: 'Привет' }],
					},
					{ type: 'sceneUpdate', content: 'Office', translation: 'Кабинет' },
				],
				visualMetadata: {
					npcAppearances: [{ npcId: 'npc_1', appearance: 'short dark hair' }],
					scenes: [
						{
							eventIndex: 1,
							participantNpcIds: ['npc_1', 'unknown'],
							visualDescription: 'A conversation in the office.',
						},
					],
				},
				npcVoices: [],
			},
		})

		expect(messageIds).toEqual([100, 101])
		expect(tx.imageGenerationJob.create).toHaveBeenCalledTimes(2)
		expect(tx.imageGenerationOutbox.create).toHaveBeenCalledTimes(2)
		expect(JSON.parse(tx.imageGenerationJob.create.mock.calls[1][0].data.input)).toMatchObject({
			userAvatarS3Key: profile.expectedKey,
			model: OpenAIImageModels.Flare,
			quality: 'low',
			format: 'webp',
			compression: 80,
			size: { width: 1152, height: 576 },
			illustrationStyleId: 'realism',
			styleSceneReferenceS3Key: 'ai-dialogue-styles/localdev/style-1.webp',
		})
		expect(JSON.parse(tx.imageGenerationJob.create.mock.calls[0][0].data.input)).toMatchObject({
			model: OpenAIImageModels.Flare,
			quality: 'low',
			format: 'webp',
			compression: 80,
			size: { width: 960, height: 720 },
			illustrationStyleId: 'realism',
			styleAvatarReferenceS3Key: 'ai-dialogue-styles/localdev/style-1.webp',
		})
		expect(JSON.parse(tx.imageGenerationJob.create.mock.calls[0][0].data.input)).not.toHaveProperty(
			'userAvatarS3Key',
		)
		expect(tx.imageGenerationJob.create.mock.calls[1][0].data).toMatchObject({
			message_id: 101,
			character_id: null,
		})
		const npcMessage = tx.aiDialogueMessage.create.mock.calls[0][0].data
		expect(npcMessage.character_id).toBe(10)
		expect(JSON.parse(npcMessage.payload).emotion).toBe('worried')
		const sceneMessage = tx.aiDialogueMessage.create.mock.calls[1][0].data
		expect(sceneMessage.character_id).toBeNull()
		expect(JSON.parse(sceneMessage.payload)).toMatchObject({
			participantNpcIds: ['npc_1'],
			visualDescription: 'A conversation in the office.',
			withImage: true,
		})
	})

	it('reuses a known NPC without creating another character or image job', async () => {
		const { repository, tx } = createHarness()
		tx.aiDialogueCharacter.findUnique.mockResolvedValue({ id: 10 })
		tx.aiDialogueMessage.create.mockResolvedValue({ id: 100 })

		await repository.saveGeneratedTurn({
			dialogueId: 5,
			turn: {
				events: [
					{
						type: 'npcActions',
						npcId: 'npc_1',
						npcName: 'Alex',
						npcRole: 'passer-by',
						emotion: 'happy',
						actions: [{ type: 'speech', content: 'Welcome back', translation: 'С возвращением' }],
					},
				],
				visualMetadata: { npcAppearances: [], scenes: [] },
				npcVoices: [],
			},
		})

		expect(tx.aiDialogueMessage.create.mock.calls[0][0].data.character_id).toBe(10)
		expect(tx.aiDialogueCharacter.create).not.toHaveBeenCalled()
		expect(tx.imageGenerationJob.create).not.toHaveBeenCalled()
		expect(tx.imageGenerationOutbox.create).not.toHaveBeenCalled()
	})

	it('keeps the first saved voice of an NPC and ignores later profiles', async () => {
		const { repository, tx } = createHarness()
		tx.aiDialogueCharacter.findUnique.mockResolvedValue({ id: 10 })
		tx.aiDialogueMessage.create.mockResolvedValue({ id: 100 })
		const voice = { voice: 'coral' as const, instructions: 'Warm friendly voice' }

		await repository.saveGeneratedTurn({
			dialogueId: 5,
			turn: {
				events: [
					{
						type: 'npcActions',
						npcId: 'npc_1',
						npcName: 'Alex',
						npcRole: 'passer-by',
						emotion: 'happy',
						actions: [{ type: 'speech', content: 'Hello', translation: 'Привет' }],
					},
				],
				visualMetadata: { npcAppearances: [], scenes: [] },
				npcVoices: [{ npcId: 'npc_1', voice }],
			},
		})

		expect(tx.aiDialogueVoice.createMany).toHaveBeenCalledWith({
			data: [{ dialogue_id: 5, npc_id: 'npc_1', ...voice }],
			skipDuplicates: true,
		})
	})

	it('resolves scene participants even when a new NPC appears later in the turn', async () => {
		const { repository, tx } = createHarness()
		tx.aiDialogueCharacter.findUnique.mockResolvedValue(null)
		tx.aiDialogueCharacter.create.mockResolvedValue({ id: 10, appearance: 'dark hair' })
		tx.aiDialogueMessage.create.mockResolvedValueOnce({ id: 101 }).mockResolvedValueOnce({ id: 102 })
		tx.imageGenerationJob.create.mockResolvedValue({ id: 30 })

		await repository.saveGeneratedTurn({
			dialogueId: 5,
			turn: {
				events: [
					{ type: 'sceneUpdate', content: 'Office', translation: 'Кабинет' },
					{
						type: 'npcActions',
						npcId: 'npc_1',
						npcName: 'Alex',
						npcRole: '',
						emotion: 'neutral',
						actions: [{ type: 'speech', content: 'Hello', translation: 'Привет' }],
					},
				],
				visualMetadata: {
					npcAppearances: [{ npcId: 'npc_1', appearance: 'dark hair' }],
					scenes: [{ eventIndex: 0, participantNpcIds: ['npc_1'], visualDescription: 'Alex in an office' }],
				},
				npcVoices: [],
			},
		})

		expect(JSON.parse(tx.aiDialogueMessage.create.mock.calls[0][0].data.payload).participantNpcIds).toEqual([
			'npc_1',
		])
		expect(JSON.parse(tx.imageGenerationJob.create.mock.calls[1][0].data.input).participantCharacterIds).toEqual([
			10,
		])
		expect(tx.aiDialogueMessage.create.mock.calls[1][0].data.character_id).toBe(10)
	})

	it('keeps a heard visitor out of the scene snapshot and image references', async () => {
		const { repository, tx } = createHarness()
		tx.aiDialogueCharacter.findUnique.mockResolvedValue(null)
		tx.aiDialogueCharacter.create.mockResolvedValue({ id: 10, appearance: 'dark hair' })
		tx.aiDialogueMessage.create.mockResolvedValueOnce({ id: 101 }).mockResolvedValueOnce({ id: 102 })
		tx.imageGenerationJob.create.mockResolvedValue({ id: 30 })
		const visualDescription =
			'The participant is inside their apartment facing the closed opaque front door. The visitor is outside, entirely out of view. Interior camera; no hallway is visible.'
		const turn = parseAiDialogueEvents(
			[
				'sceneUpdate',
				'You hear a knock at your apartment door.',
				'Вы слышите стук во входную дверь своей квартиры.',
				'participants:',
				`visual:${visualDescription}`,
				'',
				'npcActions|npc_1|||neutral',
				'appearance:',
				'dark hair',
				'speech:',
				'Is anyone home?',
				'Кто-нибудь дома?',
			].join('\n'),
			undefined,
			'practice',
		)

		await repository.saveGeneratedTurn({ dialogueId: 5, turn })

		const sceneJob = tx.imageGenerationJob.create.mock.calls.find(([args]) => args.data.type === 'scene')
		const snapshot = parseImageGenerationSnapshot('scene', sceneJob![0].data.input)
		expect(snapshot).toMatchObject({
			visualDescription,
			participantNpcIds: [],
			participantCharacterIds: [],
		})
		expect(JSON.parse(tx.aiDialogueMessage.create.mock.calls[0][0].data.payload).participantNpcIds).toEqual([])
		expect(tx.aiDialogueMessage.create.mock.calls[1][0].data.character_id).toBe(10)
		const references = ['user', 'style'].map(
			(value) => `data:image/png;base64,${Buffer.from(value).toString('base64')}`,
		)
		const imageInput = buildImageGenerationInput(snapshot, references)
		expect(imageInput.references?.map((reference) => reference.bytes.toString())).toEqual(['user', 'style'])
		expect(imageInput.prompt).toContain(visualDescription)
		expect(imageInput.prompt).toContain('Image 2 supplies visual style only')
		expect(imageInput.prompt).not.toContain('Image 2 is NPC')
	})

	it('keeps user messages without an NPC author and creates no image job for them', async () => {
		const { repository, tx } = createHarness()
		tx.aiDialogueMessage.create.mockResolvedValue({ id: 100 })

		await repository.saveGeneratedTurn({
			dialogueId: 5,
			turn: {
				events: [
					{
						type: 'userActions',
						actions: [{ type: 'speech', content: 'Hello' }],
						textReview: [{ originalText: 'Hello', analysis: { critical: [], suggestions: [] } }],
					},
				],
				visualMetadata: { npcAppearances: [], scenes: [] },
				npcVoices: [],
			},
		})

		expect(tx.aiDialogueMessage.create.mock.calls[0][0].data.character_id).toBeNull()
		expect(tx.aiDialogueCharacter.create).not.toHaveBeenCalled()
		expect(tx.imageGenerationJob.create).not.toHaveBeenCalled()
	})
})
