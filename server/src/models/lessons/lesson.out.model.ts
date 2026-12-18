import { ApiProperty } from '@nestjs/swagger'
import { LanguageCode, LessonStatus } from 'prisma/generated/enums'

export class LessonListItem {
	@ApiProperty()
	id: number

	@ApiProperty()
	title: string

	@ApiProperty({ enum: LanguageCode })
	learningLanguageCode: LanguageCode

	@ApiProperty({ enum: LessonStatus })
	status: LessonStatus

	@ApiProperty({ type: String, format: 'date-time' })
	addedAt: Date

	@ApiProperty()
	sentenceCount: number

	@ApiProperty()
	masteredCount: number
}
