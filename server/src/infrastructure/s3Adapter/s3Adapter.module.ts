import { Global, Module } from '@nestjs/common'
import { Region } from 'types/region'
import { CloudflareS3Service } from '../cloudflareS3/cloudflareS3.service'
import { CloudRuS3Service } from '../cloudRuS3/cloudRuS3.service'
import { MainConfigService } from '../mainConfig/mainConfig.service'
import { S3AdapterService } from './S3Adapter.service'

export function createS3Adapter(config: MainConfigService): S3AdapterService {
	return config.get().region === Region.Ru ? new CloudRuS3Service(config) : new CloudflareS3Service(config)
}

@Global()
@Module({
	providers: [{ provide: S3AdapterService, useFactory: createS3Adapter, inject: [MainConfigService] }],
	exports: [S3AdapterService],
})
export class S3AdapterModule {}
