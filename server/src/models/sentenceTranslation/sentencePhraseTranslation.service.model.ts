import { LanguageCode } from 'prisma/generated/enums'
import type { PhraseRange } from 'utils/phraseSpan'

export type SentencePhraseTranslationExampleServiceModel = {
	text: string
	translate: string
}

export type SentencePhraseTranslationServiceModel = {
	id: number
	sentenceId: number
	targetLanguageCode: LanguageCode
	phrase: string
	phraseRanges: PhraseRange[]
	translate: null | string
	examples: SentencePhraseTranslationExampleServiceModel[]
	status: 'pending' | 'ready' | 'error'
	errorCode: null | string
	createdAt: Date
	updatedAt: Date
}
