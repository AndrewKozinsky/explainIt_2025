import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { getPublicFileUrl } from 'infrastructure/s3Adapter/publicFileUrl'
import { avatarPresets, getAvatarPresetS3Key } from './avatarPresets'

export class GetAvatarPresetsCommand implements ICommand {}

@CommandHandler(GetAvatarPresetsCommand)
export class GetAvatarPresetsHandler implements ICommandHandler<GetAvatarPresetsCommand> {
	constructor(private readonly config: MainConfigService) {}

	async execute() {
		const { mode, region } = this.config.get()

		return avatarPresets.map((preset) => ({
			id: preset.id,
			gender: preset.gender,
			avatarUrl: getPublicFileUrl(getAvatarPresetS3Key(preset, mode), region),
		}))
	}
}
