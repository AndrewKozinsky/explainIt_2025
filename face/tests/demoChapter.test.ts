import assert from 'node:assert/strict'
import { test } from 'node:test'
import { segmentText } from '@/shared/ui/ClickableText/fn/textSegments'
import { languageKeys } from '@/shared/utils/languages'
import { createPreparedChapterStore } from '@/widgets/chapter/createPreparedChapterStore'
import { demoSentences } from '@/widgets/mainPage/MainPageDemoChapter/demoSentences'
import { getDemoChapter } from '@/widgets/mainPage/MainPageDemoChapter/getDemoChapter'

for (const locale of languageKeys) {
	for (const source of languageKeys) {
		if (source === locale) continue
		test(`demo chapter translates every word from ${source} to ${locale}`, () => {
			const chapter = getDemoChapter(locale, source)
			const store = createPreparedChapterStore(chapter)
			assert.equal(chapter.languageCode, source)
			assert.equal(chapter.sentences.length, 13)

			for (const [index, sentence] of chapter.sentences.entries()) {
				const original = demoSentences[index]
				const words = segmentText(sentence.sentence).filter((part) => part.isWord)
				const entry = store.getState().sentences[index]
				assert.equal(entry.data.translation.visible, false)
				assert.equal(sentence.sentence, original.text[source])
				assert.equal(entry.data.phrases.length, original.phrases.length)
				assert.deepEqual(
					entry.data.phrases.flatMap((phrase) => phrase.wordIds),
					words.map((_, i) => i + 1),
				)

				for (const phrase of entry.data.phrases) {
					const expected = original.phrases.find((item) => item.text[source] === phrase.phrase)
					assert.ok(expected)
					assert.ok(phrase.wordIds.length)
					assert.equal(phrase.phrase, expected.text[source])
					assert.equal(phrase.translation, expected.text[locale])
					assert.ok(phrase.translation?.trim())
					assert.equal(phrase.examples.length, 2)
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
}

test('the description of the cop is split into six independent phrases', () => {
	const chapter = getDemoChapter('ru', 'en')
	assert.deepEqual(
		chapter.sentences[8].sentencePhraseTranslations.map(({ phrase }) => phrase),
		['The cop', 'with the black hair', 'threaded with gray', 'is sitting', 'on the sofa', 'next to me'],
	)
})
