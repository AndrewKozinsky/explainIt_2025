import { Injectable } from '@nestjs/common'
import { PrismaService } from 'db/prisma.service'
import CatchDbError from 'infrastructure/exceptions/CatchDBErrors'
import { S3AdapterService } from 'infrastructure/s3Adapter/S3Adapter.service'
import { UniversalAudioPronunciationOutModel } from 'models/audioPronunciation/audioPronunciation.out.model'
import { UniversalAudioPronunciation } from 'prisma/generated/client'

@Injectable()
export class UniversalPhraseAudioQueryRepository {
	constructor(
		private prisma: PrismaService,
		private s3Adapter: S3AdapterService,
	) {}

	@CatchDbError()
	async getAudioByUniversalPhraseId(universalPhraseId: number) {
		const audio = await this.prisma.universalAudioPronunciation.findFirst({
			where: { universal_phrase_id: universalPhraseId },
			orderBy: { created_at: 'desc' },
		})

		if (!audio) {
			return null
		}

		return this.mapDbAudioToOutAudio(audio)
	}

	private async mapDbAudioToOutAudio(
		dbAudio: UniversalAudioPronunciation,
	): Promise<UniversalAudioPronunciationOutModel> {
		return {
			id: dbAudio.id,
			universalPhraseId: dbAudio.universal_phrase_id,
			audioUrl: await this.s3Adapter.getFileUrl(dbAudio.s3_key),
		}
	}
}
