import { Language } from 'utils/languages'
import { bdConfig } from 'db/dbConfig/dbConfig'
import { DtoFieldDecorators } from 'db/dtoFieldDecorators'
import type { LessonStatus } from 'prisma/generated/enums'

const fields = bdConfig.Lesson.dbFields

export class CreateLessonInput {
	@DtoFieldDecorators('prompt', fields.prompt, { minLength: 1, maxLength: 2000 })
	prompt: string

	@DtoFieldDecorators('nativeLanguageCode', fields.native_language_code)
	nativeLanguageCode: Language

	@DtoFieldDecorators('learningLanguageCode', fields.learning_language_code)
	learningLanguageCode: Language
}

export class CreatedLesson {
	@DtoFieldDecorators('id', fields.id)
	id: number

	@DtoFieldDecorators('status', fields.status)
	status: LessonStatus
}
