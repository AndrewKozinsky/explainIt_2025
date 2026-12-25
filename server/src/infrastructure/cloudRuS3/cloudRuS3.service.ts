import { S3Client } from '@aws-sdk/client-s3'
import { Region } from 'types/region'
import { MainConfigService } from '../mainConfig/mainConfig.service'
import { S3AdapterService } from '../s3Adapter/S3Adapter.service'

export class CloudRuS3Service extends S3AdapterService {
	constructor(mainConfig: MainConfigService) {
		const s3Config = mainConfig.get().cloudRu.s3
		const accessKeyId = s3Config.tenantId + ':' + s3Config.keyId

		super(
			new S3Client({
				endpoint: 'https://s3.cloud.ru',
				region: 'ru-central-1',
				credentials: {
					accessKeyId,
					secretAccessKey: s3Config.secretKey,
				},
				forcePathStyle: true, // Необходимо для некоторых S3-совместимых сервисов
			}),
			s3Config.bucketName,
			Region.Ru,
		)
	}
}
