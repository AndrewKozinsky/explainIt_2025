import { ApiProperty } from '@nestjs/swagger'
import { LanguageCode } from 'prisma/generated/enums'
import { LessonSentence } from './lesson.out.model'

export class ReviewSentence extends LessonSentence {
	@ApiProperty()
	lessonId: number

	@ApiProperty()
	lessonTitle: string

	@ApiProperty()
	revision: number
}

export class ExerciseStats {
	@ApiProperty({ enum: LanguageCode })
	language: LanguageCode

	@ApiProperty()
	total: number

	@ApiProperty()
	due: number

	@ApiProperty()
	mastered: number

	@ApiProperty()
	inProgress: number

	@ApiProperty({ type: String, format: 'date-time', nullable: true })
	nextReviewAt: Date | null
}
