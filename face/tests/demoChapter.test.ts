import assert from 'node:assert/strict'
import { test } from 'node:test'
import { segmentText } from '@/shared/ui/ClickableText/fn/textSegments'
import { languageKeys } from '@/shared/utils/languages'
import { createPreparedChapterStore } from '@/widgets/chapter/createPreparedChapterStore'
import { demoSentences } from '@/widgets/mainPage/MainPageDemoChapter/demoSentences'
import { getDemoChapter } from '@/widgets/mainPage/MainPageDemoChapter/getDemoChapter'

for (const locale of languageKeys) {
	test(`demo chapter covers each clickable word exactly once and translates it into ${locale}`, () => {
		const chapter = getDemoChapter(locale)
		const store = createPreparedChapterStore(chapter)
		const source = chapter.languageCode
		assert.notEqual(source, locale)
		assert.ok(chapter.sentences.length > 0)

		for (const [index, sentence] of chapter.sentences.entries()) {
			const original = demoSentences[index]
			const words = segmentText(sentence.sentence).filter((part) => part.isWord)
			const entry = store.getState().sentences[index]
			assert.equal(entry.data.translation.visible, false)
			assert.equal(entry.data.phrases.length, original.phrases.length)
			assert.deepEqual(
				entry.data.phrases.flatMap((phrase) => phrase.wordIds),
				words.map((_, i) => i + 1),
			)

			for (const [i, phrase] of entry.data.phrases.entries()) {
				const expected = original.phrases[i]
				assert.ok(phrase.wordIds.length)
				assert.equal(phrase.phrase, expected.text[source])
				assert.equal(phrase.translation, expected.text[locale])
				assert.ok(phrase.translation?.trim())
				assert.ok(phrase.examples.length > 0)
				assert.deepEqual(
					phrase.examples,
					expected.examples.map((example) => ({
						text: example[source],
						translate: example[locale],
					})),
				)
				for (const example of phrase.examples) assert.ok(example.text.trim() && example.translate.trim())

				for (const wordId of phrase.wordIds) {
					store.getState().selectWord({ sentenceId: sentence.id, wordId })
					const selected = store.getState().sentences[index]
					assert.equal(selected.selectedPhraseId, phrase.randomGeneratedPhraseId)
					assert.equal(selected.data.translation.visible, true)
					assert.equal(selected.data.translation.text, original.text[locale])
					assert.ok(selected.data.translation.text.trim())
				}
			}
		}
	})
}
