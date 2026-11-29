import { ApiProperty } from '@nestjs/swagger'
import { bdConfig } from 'db/dbConfig/dbConfig'
import { getApiPropertyOptions } from 'db/dtoFieldDecorators'
import type { UserGender } from 'prisma/generated/client'

export class AvatarPresetOutModel {
	@ApiProperty(getApiPropertyOptions(bdConfig.User.dtoProps.avatarPresetId))
	id: string

	@ApiProperty(getApiPropertyOptions(bdConfig.User.dbFields.gender))
	gender: UserGender

	@ApiProperty({
		...getApiPropertyOptions(bdConfig.User.dtoProps.avatarUrl),
		description: 'Public URL of the avatar preset',
		example: 'https://files.immersia.site/user-avatars-shared/servermaster/male-1.jpg',
	})
	avatarUrl: string
}
