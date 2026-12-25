import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { getPublicFileUrl } from 'infrastructure/s3Adapter/publicFileUrl'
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

		const { mode, region } = this.config.get()

		const styles = catalog.styles.map((style, index) => ({
			id: style.id,
			titleKey: style.titleKey,
			previewUrl: getPublicFileUrl(getAiDialogueIllustrationStyleKey(mode, index, 'preview'), region),
		}))

		return { defaultStyleId: catalog.defaultStyleId, styles }
	}
}
