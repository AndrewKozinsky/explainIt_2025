import { ApiProperty, type SchemaObject } from '@nestjs/swagger'
import { z } from 'zod'
import { articleSchema } from 'features/lessons/lessonContent'
import { LanguageCode, LessonStatus, TranslationVerdict } from 'prisma/generated/enums'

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

export class LessonTranslation {
	@ApiProperty()
	text: string

	@ApiProperty({ enum: TranslationVerdict })
	verdict: TranslationVerdict

	@ApiProperty({ type: String, nullable: true })
	explanation: string | null
}

export class LessonSentence {
	@ApiProperty()
	id: number

	@ApiProperty()
	text: string

	@ApiProperty({ type: String, nullable: true })
	guidance: string | null

	@ApiProperty({ type: [LessonTranslation] })
	translations: LessonTranslation[]
}

export class LessonExerciseOutModel {
	@ApiProperty()
	id: number

	@ApiProperty()
	key: string

	@ApiProperty({ type: [LessonSentence] })
	sentences: LessonSentence[]
}

export class LessonOutModel {
	@ApiProperty()
	id: number

	@ApiProperty()
	title: string

	@ApiProperty({ enum: LanguageCode })
	nativeLanguageCode: LanguageCode

	@ApiProperty({ enum: LanguageCode })
	learningLanguageCode: LanguageCode

	@ApiProperty({
		type: 'array',
		items: z.toJSONSchema(articleSchema.shape.blocks.element, { target: 'openapi-3.0' }) as SchemaObject,
	})
	blocks: z.infer<typeof articleSchema>['blocks']

	@ApiProperty({ type: [LessonExerciseOutModel] })
	exercises: LessonExerciseOutModel[]
}
