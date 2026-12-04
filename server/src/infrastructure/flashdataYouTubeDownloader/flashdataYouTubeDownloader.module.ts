import { Module } from '@nestjs/common'
import { MainConfigModule } from 'infrastructure/mainConfig/mainConfig.module'
import { FlashDataYouTubeDownloaderService } from './flashdataYouTubeDownloader.service'
import { FlashDataYouTubeDownloaderStorageService } from './flashdataYouTubeDownloaderStorage.service'

@Module({
	imports: [MainConfigModule],
	providers: [FlashDataYouTubeDownloaderService, FlashDataYouTubeDownloaderStorageService],
	exports: [FlashDataYouTubeDownloaderService, FlashDataYouTubeDownloaderStorageService],
})
export class FlashDataYouTubeDownloaderModule {}
