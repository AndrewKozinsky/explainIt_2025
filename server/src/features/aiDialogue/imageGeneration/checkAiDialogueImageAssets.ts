import 'dotenv/config'
import { Module } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { MainConfigModule } from 'infrastructure/mainConfig/mainConfig.module'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { S3AdapterModule } from 'infrastructure/s3Adapter/s3Adapter.module'
import {
	getAiDialogueIllustrationStyleCatalog,
	getAiDialogueIllustrationStyleKey,
} from '../illustrationStyles/aiDialogueIllustrationStyles'
import { CheckAiDialogueImageAssets } from './CheckAiDialogueImageAssets.service'

// Deliberately excludes AppModule/WorkerModule: no Prisma, Redis, schedules or paid jobs.
@Module({
	imports: [MainConfigModule, S3AdapterModule],
	providers: [CheckAiDialogueImageAssets],
})
class DialogueImageAssetsCheckModule {}

/** Запускает read-only проверку в отдельном контексте и освобождает S3-клиент даже при ошибке. */
export async function checkDialogueImageAssets(): Promise<void> {
	const app = await NestFactory.createApplicationContext(DialogueImageAssetsCheckModule, {
		logger: false,
		abortOnError: false,
	})

	try {
		const mode = app.get(MainConfigService).get().mode
		const { styles } = getAiDialogueIllustrationStyleCatalog()

		const illustrationStyleReferenceKeys = Object.fromEntries(
			styles.map((style, index) => [style.id, getAiDialogueIllustrationStyleKey(mode, index)]),
		)

		const illustrationStylePreviewKeys = Object.fromEntries(
			styles.map((style, index) => [
				`${style.id}.preview`,
				getAiDialogueIllustrationStyleKey(mode, index, 'preview'),
			]),
		)

		const imageAssetsCheckResult = await app
			.get(CheckAiDialogueImageAssets)
			.checkSharedImageAssets(illustrationStyleReferenceKeys, illustrationStylePreviewKeys)

		console.log(JSON.stringify(imageAssetsCheckResult, null, 2))
		process.exitCode = imageAssetsCheckResult.ready ? 0 : 1
	} finally {
		await app.close()
	}
}

if (require.main === module) {
	checkDialogueImageAssets().catch((error: unknown) => {
		// Only an allowlisted variable name is safe to print; SDK errors may contain credentials.
		const missingVariable =
			error instanceof Error
				? /^Env variable ([a-zA-Z][a-zA-Z0-9]*) is empty!$/.exec(error.message)?.[1]
				: undefined

		console.error(
			missingVariable
				? `Dialogue image assets check could not start: missing server configuration ${missingVariable}.`
				: 'Dialogue image assets check could not start or complete. Verify the server environment configuration.',
		)

		process.exitCode = 1
	})
}
