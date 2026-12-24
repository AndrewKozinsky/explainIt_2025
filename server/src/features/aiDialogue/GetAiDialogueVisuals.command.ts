import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { AiDialogueVisualsRepository } from 'repo/aiDialogue/aiDialogueVisuals.repository'
import { getUserAvatarS3Key } from 'features/user/avatarPresets'
import { CustomError } from 'infrastructure/exceptions/customErrors'
import { errorMessage } from 'infrastructure/exceptions/errorMessage'
import { ErrorStatusCode } from 'infrastructure/exceptions/errorStatusCode'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { getPublicFileUrl } from 'infrastructure/s3Adapter/publicFileUrl'
import { S3AdapterService } from 'infrastructure/s3Adapter/S3Adapter.service'
import { AiDialogueVisualsOutModel } from 'models/aiDialogue/aiDialogueVisuals.out.model'

export class GetAiDialogueVisualsCommand implements ICommand {
	constructor(
		public userId: number,
		public dialogueId: number,
	) {}
}

@CommandHandler(GetAiDialogueVisualsCommand)
export class GetAiDialogueVisualsHandler implements ICommandHandler<
	GetAiDialogueVisualsCommand,
	AiDialogueVisualsOutModel
> {
	constructor(
		private readonly repository: AiDialogueVisualsRepository,
		private readonly storage: S3AdapterService,
		private readonly config: MainConfigService,
	) {}

	/** Проверяет владельца диалога перед формированием ссылок на изображения. */
	async execute(command: GetAiDialogueVisualsCommand): Promise<AiDialogueVisualsOutModel> {
		const dialogue = await this.repository.getDialogueVisuals(command.dialogueId)
		if (!dialogue) {
			throw new CustomError(errorMessage.aiDialogue.notFound, ErrorStatusCode.NotFound_404)
		}

		if (dialogue.user_id !== command.userId)
			throw new CustomError(errorMessage.user.isNotOwner, ErrorStatusCode.Forbidden_403)

		const mapImage = async (
			image: (typeof dialogue.AiDialogueCharacter)[number]['AiDialogueImage'][number] | undefined,
		) =>
			image
				? {
						id: image.id,
						url: await this.storage.getFileUrl(image.s3_key),
						mimeType: image.mime_type,
						width: image.width,
						height: image.height,
						layoutVersion: image.layout_version,
					}
				: null

		const { region, mode } = this.config.get()
		const avatarKey = getUserAvatarS3Key(dialogue.user, mode)

		const userAvatarUrl =
			dialogue.user.avatar_preset_id === null
				? await this.storage.getFileUrl(avatarKey)
				: getPublicFileUrl(avatarKey, region)

		return {
			dialogueId: dialogue.id,
			userAvatarUrl,
			characters: await Promise.all(
				dialogue.AiDialogueCharacter.map(async (character) => ({
					id: character.id,
					npcId: character.npc_id,
					name: character.name,
					role: character.role,
					generationStatus: character.ImageGenerationJob[0]?.status ?? null,
					emotionSheet: await mapImage(character.AiDialogueImage[0]),
				})),
			),
			scenes: await Promise.all(
				dialogue.AiDialogueMessage.map(async (message) => ({
					messageId: message.id,
					generationStatus: message.ImageGenerationJob[0]?.status ?? null,
					image: await mapImage(message.AiDialogueImage[0]),
				})),
			),
		}
	}
}
