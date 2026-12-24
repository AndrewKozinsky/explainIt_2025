import { S3Client } from '@aws-sdk/client-s3'
import { Region } from 'types/region'
import { MainConfigService } from '../mainConfig/mainConfig.service'
import { S3AdapterService } from '../s3Adapter/S3Adapter.service'

export class CloudflareS3Service extends S3AdapterService {
	constructor(mainConfig: MainConfigService) {
		const s3Config = mainConfig.get().cloudflareR2.s3

		super(
			new S3Client({
				endpoint: `https://${s3Config.accountId}.r2.cloudflarestorage.com`,
				region: 'auto',
				credentials: {
					accessKeyId: s3Config.accessKeyId,
					secretAccessKey: s3Config.secretAccessKey,
				},
				forcePathStyle: true, // Cloudflare R2 поддерживает path-style обращения
			}),
			s3Config.bucketName,
			Region.Intl,
		)
	}
}
