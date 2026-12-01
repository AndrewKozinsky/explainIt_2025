import { Injectable } from '@nestjs/common'
import { PrismaService } from 'db/prisma.service'
import { getUserAvatarS3Key } from 'features/user/avatarPresets'
import { CloudflareS3Service } from 'infrastructure/cloudflareS3/cloudflareS3.service'
import { getPublicFileUrl } from 'infrastructure/cloudflareS3/publicFileUrl'
import CatchDbError from 'infrastructure/exceptions/CatchDBErrors'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { UserOutModel } from 'models/user/user.out.model'
import { readUserPreferences } from 'models/user/userPreferences'
import { User } from 'prisma/generated/client'

@Injectable()
export class UserQueryRepository {
	constructor(
		private prisma: PrismaService,
		private readonly storage: CloudflareS3Service,
		private readonly config: MainConfigService,
	) {}

	@CatchDbError()
	async getUserById(id: number) {
		const user = await this.prisma.user.findUnique({
			where: { id },
		})

		if (!user) {
			return null
		}

		return this.mapDbUserToOutUser(user)
	}

	@CatchDbError()
	async getUserByEmail(email: string) {
		try {
			const user = await this.prisma.user.findUnique({
				where: { email },
			})

			if (!user) return null

			return this.mapDbUserToOutUser(user)
		} catch (err: unknown) {
			console.log(err)
		}
	}

	async mapDbUserToOutUser(dbUser: User): Promise<UserOutModel> {
		const avatarKey = getUserAvatarS3Key(dbUser, this.config.get().mode)

		const uploadedAvatarUrl = dbUser.avatar_s3_key ? await this.storage.getFileUrl(dbUser.avatar_s3_key) : null
		const avatarUrl = dbUser.avatar_preset_id === null ? uploadedAvatarUrl! : getPublicFileUrl(avatarKey)

		return {
			id: dbUser.id,
			email: dbUser.email,
			isUserConfirmed: dbUser.is_user_confirmed,
			balance: dbUser.balance ?? 0,
			gender: dbUser.gender,
			avatarPresetId: dbUser.avatar_preset_id,
			avatarUrl,
			uploadedAvatarUrl,
			preferences: readUserPreferences(dbUser.preferences),
		}
	}
}
