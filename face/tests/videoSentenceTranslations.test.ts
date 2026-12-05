import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fetchSentence } from '@/entities/media/model/fetchSentence'
import { mapVideoSentencesToModels } from '@/entities/media/repository/SentenceMappers'
import { createBaseMediaStore } from '@/entities/media/store/createBaseMediaStore'
import { translateService } from '@/entities/translate/TranslateService'
import type { VideoSentenceOutModel } from '@/shared/api/generated/models'

const sentenceText = 'If you drive this jeep down this road, you lose your head.'
const russianTranslation = 'Если поедешь на этом джипе по этой дороге, потеряешь голову.'
const rawSentence: VideoSentenceOutModel = {
	id: 1,
	startOffset: 0,
	length: sentenceText.length,
	orderIndex: 0,
	sentenceTranslations: [{ id: 1, targetLanguageCode: 'en', translation: sentenceText }],
	sentencePhraseTranslations: null,
}

test('selects the saved video sentence translation for each of the seven locales', () => {
	const translations = [
		{ id: 1, targetLanguageCode: 'en', translation: sentenceText },
		{ id: 2, targetLanguageCode: 'es', translation: 'Spanish translation' },
		{ id: 3, targetLanguageCode: 'fr', translation: 'French translation' },
		{ id: 4, targetLanguageCode: 'de', translation: 'German translation' },
		{ id: 5, targetLanguageCode: 'it', translation: 'Italian translation' },
		{ id: 6, targetLanguageCode: 'tr', translation: 'Turkish translation' },
		{ id: 7, targetLanguageCode: 'ru', translation: russianTranslation },
	] as const
	const sentences = mapVideoSentencesToModels(sentenceText, [
		{
			...rawSentence,
			sentenceTranslations: [{ id: 8, targetLanguageCode: 'ru', translation: '' }, ...translations],
		},
	])
	const store = createBaseMediaStore()

	for (const { targetLanguageCode, translation } of translations) {
		store.getState().setTranslationContext({ languageCode: 'en', targetLanguageCode, sentences })
		assert.equal(store.getState().sentences[0].data.translation.translation, translation)
	}
})

test('loads a missing Russian translation even when English is saved and preserves the entry on retry', async (t) => {
	const sentences = mapVideoSentencesToModels(sentenceText, [rawSentence])
	const store = createBaseMediaStore()
	store.getState().setTranslationContext({ languageCode: 'en', targetLanguageCode: 'ru', sentences })
	assert.equal(store.getState().sentences[0].data.translation.translation, null)

	const translate = t.mock.method(translateService, 'translateSentence', async () => ({
		error: null,
		data: { sentenceId: 1, translation: russianTranslation },
	}))
	t.mock.method(translateService, 'getPhraseTranslationsBySentence', async () => ({ error: null, data: [] }))
	store.getState().patchSentenceTranslation({ sentenceId: 1, patch: { error: 'Ошибка перевода' } })
	store.getState().retrySentenceTranslation(1)
	const [retry] = store.getState().retryFetchSentenceTranslationQueue

	await fetchSentence({
		...retry,
		languageCode: 'en',
		targetLanguageCode: 'ru',
		selectedSentenceId: 1,
		selectedWordId: 1,
		mediaStore: store,
	})

	assert.equal(translate.mock.calls[0]?.arguments[0]?.targetLanguageCode, 'ru')
	assert.equal(store.getState().sentences[0].data.translation.translation, russianTranslation)
})
