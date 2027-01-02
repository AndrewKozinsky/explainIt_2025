import { ApiProperty } from '@nestjs/swagger'
import { UniversalPhraseOutModel } from '../universalPhrase/universalPhrase.out.model'
import type { PhraseRange } from 'utils/phraseSpan'

export class PhraseRangeOutModel implements PhraseRange {
	@ApiProperty()
	start: number

	@ApiProperty()
	end: number
}

export class SentencePhraseTranslationExampleOutModel {
	@ApiProperty()
	text: string

	@ApiProperty()
	translate: string
}

export class SentencePhraseTranslationOutModel {
	@ApiProperty()
	id: number

	@ApiProperty()
	sentenceId: number

	@ApiProperty()
	phrase: string

	@ApiProperty({ type: [PhraseRangeOutModel] })
	phraseRanges: PhraseRangeOutModel[]

	@ApiProperty({ type: String, nullable: true })
	translate: null | string

	@ApiProperty({ type: [SentencePhraseTranslationExampleOutModel] })
	examples: SentencePhraseTranslationExampleOutModel[]

	@ApiProperty({ enum: ['pending', 'ready', 'error'] })
	status: 'pending' | 'ready' | 'error'

	@ApiProperty({ type: String, nullable: true })
	errorCode: null | string

	@ApiProperty()
	createdAt: string

	@ApiProperty()
	updatedAt: string

	@ApiProperty({ type: UniversalPhraseOutModel, nullable: true, required: false })
	universalPhrase: UniversalPhraseOutModel | null
}
