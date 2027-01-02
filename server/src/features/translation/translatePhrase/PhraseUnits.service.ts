import { Injectable } from '@nestjs/common'
import { MAX_PHRASE_WORDS, type PhraseRange, readPhraseRanges } from 'utils/phraseSpan'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'

@Injectable()
export class PhraseUnitsService {
	constructor(private config: MainConfigService) {}

	async forSentence(input: { sourceLanguageCode?: string; sentenceText?: string }): Promise<PhraseRange[][]> {
		const text = input.sentenceText
		if (!text || text.length > 500 || !input.sourceLanguageCode || input.sourceLanguageCode === 'tr') return []

		try {
			const res = await fetch(this.config.get().nlp.containerUrl + '/phrase-units', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ text, language: input.sourceLanguageCode }),
				signal: AbortSignal.timeout(5000),
			})
			if (!res.ok) return []

			const { units } = (await res.json()) as { units: unknown[] }

			return units.map(readPhraseRanges).filter(
				(ranges) =>
					ranges.length &&
					ranges.every((r) => r.end <= text.length) &&
					ranges
						.map((r) => text.slice(r.start, r.end))
						.join(' ')
						.split(/\s+/).length <= MAX_PHRASE_WORDS,
			)
		} catch {
			// Translation can still use the language model when local parsing is unavailable.
			return []
		}
	}
}
