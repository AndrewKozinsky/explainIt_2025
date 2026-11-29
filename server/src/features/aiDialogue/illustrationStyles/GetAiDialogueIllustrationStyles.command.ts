import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { getPublicFileUrl } from 'infrastructure/cloudflareS3/publicFileUrl'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { AiDialogueIllustrationStylesOutModel } from 'models/aiDialogue/aiDialogueIllustrationStyles.out.model'
import {
	getAiDialogueIllustrationStyleCatalog,
	getAiDialogueIllustrationStyleKey,
} from './aiDialogueIllustrationStyles'

export class GetAiDialogueIllustrationStylesCommand implements ICommand {}

@CommandHandler(GetAiDialogueIllustrationStylesCommand)
export class GetAiDialogueIllustrationStylesHandler implements ICommandHandler<GetAiDialogueIllustrationStylesCommand> {
	constructor(private readonly config: MainConfigService) {}

	async execute(): Promise<AiDialogueIllustrationStylesOutModel> {
		const catalog = getAiDialogueIllustrationStyleCatalog()
		const mode = this.config.get().mode

		const styles = catalog.styles.map((style, index) => ({
			id: style.id,
			titleKey: style.titleKey,
			previewUrl: getPublicFileUrl(getAiDialogueIllustrationStyleKey(mode, index, 'preview')),
		}))

		return { defaultStyleId: catalog.defaultStyleId, styles }
	}
}
