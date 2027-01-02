import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getFrameParts } from '@/shared/ui/ClickableText/fn/frameParts'
import { segmentText } from '@/shared/ui/ClickableText/fn/textSegments'
import { createPreparedChapterStore } from '@/widgets/chapter/createPreparedChapterStore'

test('both parts open the same dictionary phrase and the words in the gap remain independent', () => {
	const sentence = 'She looked the word up.'
	const store = createPreparedChapterStore({
		languageCode: 'en',
		targetLanguageCode: 'ru',
		sentences: [
			{
				id: 1,
				sentence,
				sentenceTranslation: { id: 1, sentenceId: 1, translation: 'Она посмотрела слово в словаре.' },
				sentencePhraseTranslations: [
					{
						id: 1,
						sentenceId: 1,
						phrase: 'looked up',
						phraseRanges: [
							{ start: 4, end: 10 },
							{ start: 20, end: 22 },
						],
						translate: 'посмотрела в словаре',
						examples: [],
						status: 'ready',
						errorMessage: null,
					},
					{
						id: 2,
						sentenceId: 1,
						phrase: 'word',
						phraseRanges: [{ start: 15, end: 19 }],
						translate: 'слово',
						examples: [],
						status: 'ready',
						errorMessage: null,
					},
				],
			},
		],
	})
	function click(wordId: number) {
		store.getState().selectWord({ sentenceId: 1, wordId })
		const entry = store.getState().sentences[0]
		return entry.data.phrases.find((p) => p.randomGeneratedPhraseId === entry.selectedPhraseId)
	}
	const state = store.getState()
	const old = state.sentences[0].data.phrases[0]
	state.upsertPhraseTranslation({
		sentenceId: 1,
		phrase: { ...old, randomGeneratedPhraseId: 'old', wordIds: [2, 3, 4, 5], phrase: 'looked the word up' },
	})
	const phrase = click(2)
	assert.equal(phrase?.phrase, 'looked up')
	assert.deepEqual(phrase?.wordIds, [2, 5])
	assert.equal(click(3), undefined)
	assert.equal(click(4)?.phrase, 'word')
	assert.equal(click(5)?.randomGeneratedPhraseId, phrase?.randomGeneratedPhraseId)
	const segments = segmentText(sentence)
	const words = segments.filter((segment) => segment.isWord)
	const starts = new Set(phrase.wordIds.map((id) => words[id - 1].start))
	assert.deepEqual(
		[...getFrameParts(segments, starts)],
		[
			[4, 'single'],
			[20, 'single'],
		],
	)
})
