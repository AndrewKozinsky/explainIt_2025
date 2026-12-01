jest.mock('@nestjs/common', () => ({ Injectable: () => (target: unknown) => target }))
jest.mock('@nestjs/config', () => ({ ConfigService: class {} }))

import { PrismaService } from 'db/prisma.service'
import { CloudflareS3Service } from 'infrastructure/cloudflareS3/cloudflareS3.service'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { GENERATE_SCENE_IMAGE } from 'models/user/userPreferences'
import { User } from 'prisma/generated/client'
import { UserQueryRepository } from './user.queryRepository'

describe('user output mapping', () => {
	it.each([
		{
			avatar_preset_id: 'male-1',
			avatar_s3_key: null,
			expected: 'https://files.immersia.site/user-avatars-shared/servermaster/male-1.jpg',
		},
		{ avatar_preset_id: null, avatar_s3_key: 'custom-key', expected: 'signed:custom-key' },
		{
			avatar_preset_id: 'female-1',
			avatar_s3_key: 'custom-key',
			expected: 'https://files.immersia.site/user-avatars-shared/servermaster/female-1.jpg',
		},
	])('uses public preset URLs and signs only uploaded photos', async ({ expected, ...avatar }) => {
		const user: User = {
			id: 1,
			email: 'test@example.com',
			is_user_confirmed: true,
			balance: 100,
			gender: 'FEMALE',
			password: 'secret',
			email_confirmation_code: null,
			email_confirmation_code_expiration_date: null,
			is_email_confirmed: true,
			created_at: new Date(0),
			preferences: { [GENERATE_SCENE_IMAGE]: false, privatePreference: true },
			...avatar,
		}

		const prisma = { user: { findUnique: jest.fn().mockResolvedValue(user) } }
		const storage = { getFileUrl: jest.fn(async (key: string) => `signed:${key}`) }
		const config = { get: () => ({ mode: 'servermaster' }) } as unknown as MainConfigService

		const repository = new UserQueryRepository(
			prisma as unknown as PrismaService,
			storage as unknown as CloudflareS3Service,
			config,
		)

		const result = await repository.getUserById(1)

		expect(storage.getFileUrl.mock.calls).toEqual(avatar.avatar_s3_key ? [[avatar.avatar_s3_key]] : [])
		expect(result).toEqual({
			id: 1,
			email: 'test@example.com',
			isUserConfirmed: true,
			balance: 100,
			gender: 'FEMALE',
			avatarPresetId: avatar.avatar_preset_id,
			avatarUrl: expected,
			uploadedAvatarUrl: avatar.avatar_s3_key ? `signed:${avatar.avatar_s3_key}` : null,
			preferences: { [GENERATE_SCENE_IMAGE]: false },
		})
	})
})
