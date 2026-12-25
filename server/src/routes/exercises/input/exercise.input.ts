import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsEnum, IsInt, IsOptional, Max, Min } from 'class-validator'
import { bdConfig } from 'db/dbConfig/dbConfig'
import { DtoFieldDecorators } from 'db/dtoFieldDecorators'
import { LanguageCode } from 'prisma/generated/enums'

export class ReviewInput {
	@ApiProperty({ enum: LanguageCode })
	@IsEnum(LanguageCode)
	language: LanguageCode
}

export class ReviewAttempt {
	@ApiProperty()
	@IsInt()
	@Min(0)
	@Max(2147483647)
	revision: number
}

export class CheckTranslationInput {
	@DtoFieldDecorators('text', bdConfig.ExerciseSentenceTranslation.dbFields.text, { minLength: 1, maxLength: 500 })
	text: string

	// Только первая попытка в очереди передаёт версию прогресса.
	@ApiPropertyOptional()
	@IsOptional()
	@IsInt()
	@Min(0)
	@Max(2147483647)
	revision?: number
}
