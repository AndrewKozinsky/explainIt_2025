import { Injectable } from '@nestjs/common'
import { SentenceRepository } from 'repo/sentence.repository'
import { CustomError } from 'infrastructure/exceptions/customErrors'
import { errorMessage } from 'infrastructure/exceptions/errorMessage'
import { ErrorStatusCode } from 'infrastructure/exceptions/errorStatusCode'
import type { LanguageCode } from 'prisma/generated/enums'

export type SentenceTranslationAccessMode = 'forbidden' | 'chargeBalance' | 'unlimited'

type SentenceTranslationDeniedReason = 'anonymousNonFreeToUse' | 'userIsNotOwner'

export type SentenceTranslationAccess = {
	readMode: SentenceTranslationAccessMode
	createMode: SentenceTranslationAccessMode
	readDeniedReason?: SentenceTranslationDeniedReason
	createDeniedReason?: SentenceTranslationDeniedReason
}

@Injectable()
export class SentenceTranslationAccessService {
	constructor(private sentenceRepository: SentenceRepository) {}

	async resolveAccessOrThrow(input: {
		userId: null | number
		sentenceId: number
	}): Promise<SentenceTranslationAccess & { sourceLanguageCode?: LanguageCode; sentenceText?: string }> {
		const sentenceDb = await this.sentenceRepository.getSentenceDbById(input.sentenceId)
		if (!sentenceDb) {
			throw new CustomError(errorMessage.sentence.notFound, ErrorStatusCode.NotFound_404)
		}

		const isPublicBook = sentenceDb.bookChapter?.book?.type === 'public'
		const isPublicVideo = Boolean(sentenceDb.video_id)
		const isPublicMaterial = isPublicBook || isPublicVideo

		const access = isPublicMaterial
			? await this.resolvePublicMaterialAccess()
			: await this.resolvePrivateMaterialAccess({
					userId: input.userId,
					privateBookOwnerId: sentenceDb.bookChapter?.book?.user_id ?? null,
					privateVideoOwnerId: sentenceDb.video?.user_id ?? null,
				})

		const content = sentenceDb.bookChapter?.processed_content ?? sentenceDb.video?.processed_content

		return {
			...access,
			sentenceText: content?.slice(sentenceDb.start_offset, sentenceDb.start_offset + sentenceDb.length),
			sourceLanguageCode:
				sentenceDb.bookChapter?.book?.source_language_code ?? sentenceDb.video?.source_language_code,
		}
	}

	private async resolvePublicMaterialAccess(): Promise<SentenceTranslationAccess> {
		return this.createUnlimitedAccess()
	}

	private async resolvePrivateMaterialAccess(input: {
		userId: null | number
		privateBookOwnerId: null | number
		privateVideoOwnerId: null | number
	}): Promise<SentenceTranslationAccess> {
		if (!input.userId) {
			return this.createForbiddenAccess('anonymousNonFreeToUse')
		}

		const isOwner = input.privateBookOwnerId === input.userId || input.privateVideoOwnerId === input.userId

		if (!isOwner) {
			return this.createForbiddenAccess('userIsNotOwner')
		}

		return {
			readMode: 'unlimited',
			createMode: 'chargeBalance',
		}
	}

	private createUnlimitedAccess(): SentenceTranslationAccess {
		return {
			readMode: 'unlimited',
			createMode: 'unlimited',
		}
	}

	private createForbiddenAccess(reason: SentenceTranslationDeniedReason): SentenceTranslationAccess {
		return {
			readMode: 'forbidden',
			createMode: 'forbidden',
			readDeniedReason: reason,
			createDeniedReason: reason,
		}
	}
}
