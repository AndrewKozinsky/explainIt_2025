import { Injectable } from '@nestjs/common'
import { PrismaService } from 'db/prisma.service'
import { getUserAvatarS3Key } from 'features/user/avatarPresets'
import CatchDbError from 'infrastructure/exceptions/CatchDBErrors'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { getPublicFileUrl } from 'infrastructure/s3Adapter/publicFileUrl'
import { S3AdapterService } from 'infrastructure/s3Adapter/S3Adapter.service'
import { UserOutModel } from 'models/user/user.out.model'
import { readUserPreferences } from 'models/user/userPreferences'
import { User } from 'prisma/generated/client'

@Injectable()
export class UserQueryRepository {
	constructor(
		private prisma: PrismaService,
		private readonly storage: S3AdapterService,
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
		const { region, mode } = this.config.get()
		const avatarKey = getUserAvatarS3Key(dbUser, mode)

		const uploadedAvatarUrl = dbUser.avatar_s3_key ? await this.storage.getFileUrl(dbUser.avatar_s3_key) : null
		const avatarUrl = dbUser.avatar_preset_id === null ? uploadedAvatarUrl! : getPublicFileUrl(avatarKey, region)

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
