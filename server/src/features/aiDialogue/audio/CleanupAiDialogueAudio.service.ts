import { Injectable, Logger } from '@nestjs/common'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { getS3EnvironmentPrefix } from 'infrastructure/s3Adapter/environmentPrefix'
import { S3AdapterService } from 'infrastructure/s3Adapter/S3Adapter.service'
import { AI_DIALOGUE_AUDIO_STORAGE_PATH, isAiDialogueAudioKey } from './aiDialogueAudioConfig'

/** Удаляет файлы озвучки удалённого диалога из R2. Записи в БД к этому моменту уже удалены каскадом. */
@Injectable()
export class CleanupAiDialogueAudio {
	private readonly prefix: string
	private readonly logger = new Logger(CleanupAiDialogueAudio.name)

	constructor(
		private readonly storage: S3AdapterService,
		config: MainConfigService,
	) {
		this.prefix = getS3EnvironmentPrefix(AI_DIALOGUE_AUDIO_STORAGE_PATH, config.get().mode)
	}

	async deleteFiles(s3Keys: string[]) {
		for (const s3Key of new Set(s3Keys)) {
			if (!isAiDialogueAudioKey(s3Key, this.prefix)) continue

			try {
				await this.storage.deleteFile(s3Key, 10_000)
			} catch {
				this.logger.warn('Audio file deletion failed; object retained')
			}
		}
	}
}
