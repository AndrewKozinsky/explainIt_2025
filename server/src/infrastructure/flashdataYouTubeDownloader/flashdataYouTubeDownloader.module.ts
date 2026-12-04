import { Module } from '@nestjs/common'
import { MainConfigModule } from 'infrastructure/mainConfig/mainConfig.module'
import { FlashDataYouTubeDownloaderService } from './flashdataYouTubeDownloader.service'

@Module({
	imports: [MainConfigModule],
	providers: [FlashDataYouTubeDownloaderService],
	exports: [FlashDataYouTubeDownloaderService],
})
export class FlashDataYouTubeDownloaderModule {}
