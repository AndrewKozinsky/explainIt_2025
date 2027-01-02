import { MAX_PHRASE_WORDS, type PhraseRange } from 'utils/phraseSpan'
import { Language, languages } from 'utils/languages'

type BuildPhraseTranslationPromptInput = {
	sourceLanguageCode: Language
	required?: string
	excluded?: PhraseRange[]
	targetLanguageCode: Language
	sentenceText: string
	selectedWord: string
	selectedWordStartOffset: number
	selectedWordEndOffset: number
	bookName?: string
	bookAuthor?: string
	videoName?: string
	videoYear?: string | number
}

export function buildPhraseTranslationPrompt(input: BuildPhraseTranslationPromptInput) {
	const targetLanguage = languages[input.targetLanguageCode].nameEng
	const sourceLanguage = languages[input.sourceLanguageCode].nameEng

	const mediaContext = buildMediaContext({
		bookName: input.bookName,
		bookAuthor: input.bookAuthor,
		videoName: input.videoName,
		videoYear: input.videoYear,
	})

	return `You are an assistant for learning the ${sourceLanguage} language.${mediaContext}

You are given a sentence:
"${input.sentenceText}"

The user selected a word:
- text: "${input.selectedWord}"
- startOffset: ${input.selectedWordStartOffset}
- endOffset: ${input.selectedWordEndOffset}

${selectionInstructions(input, targetLanguage)}
Translate only the chosen unit into ${targetLanguage} in this context. Give two short new examples in the same sense and grammatical form.

Return the answer strictly as multi-line text without markdown and without explanations:
- Line 1: the phrase in the source language.
- Line 2: the translation of this phrase into ${targetLanguage}.
- Line 3: an example of the phrase used in the source language (optional).
- Line 4: the translation of the example (optional).
- Lines 5+ following the same pattern in pairs (example / translation of the example).

Rules:
- Do not add line numbering, headings, JSON, or field keys.
- If there are no examples, return only the first 2 lines.`
}

function selectionInstructions(input: BuildPhraseTranslationPromptInput, targetLanguage: string) {
	if (input.required) {
		return `The grammatical unit has already been identified. Copy this exact text on line 1: "${input.required}".
Translate the entire unit once, preserving its tense, modality and meaning in this sentence. The | sign only marks a gap in the source.
Do not include the translation of a following adjective, noun, object or other complement. Translate infinitives as infinitives, without adding a purpose conjunction.`
	}
	const excluded = input.excluded?.map(({ start, end }) => ({
		text: input.sentenceText.slice(start, end),
		start,
		end,
	}))
	return `Silently divide the sentence into non-overlapping translation units for a language learner. Decide the boundaries BEFORE considering the click. Return only the unit containing this exact occurrence. Clicking any member of a unit must give the same answer.

A unit is the shortest set of words that can be translated together without losing or duplicating meaning:
- Keep idioms, greetings, fixed expressions, reflexive and phrasal verbs together. Stop before optional complements. Replaceable objects, modifiers, subjects and surrounding clauses are separate.
- Keep grammatical verb forms together, including auxiliaries, modals, participles and infinitive markers. Never translate an auxiliary by borrowing the meaning of a verb you left out.
- Otherwise use one word. An ordinary article stays separate. If a function word has no direct equivalent, give its brief grammatical role in ${targetLanguage} rather than inventing a translation.

Copy each part verbatim, preserving spelling, case, inflection and source order. No surrounding punctuation. At most ${MAX_PHRASE_WORDS} words.
When words intervene, use " | " between the separated parts on line 1 only. Exclude the intervening words.

Boundary examples for the source language. Brackets show independent units and must NOT appear in the answer:
${boundaryExamples[input.sourceLanguageCode]}
${excluded?.length ? 'Do not include these parts of other units: ' + JSON.stringify(excluded) : ''}`
}

const boundaryExamples: Record<Language, string> = {
	en: `[Good luck] [with] [your] [exam]. A sarcastic tone does not extend the greeting.
[She] [is waiting] [on] [the] [platform]. [It] [would be] [nice]. [They] [have been working].
[We] [want] [to leave]. Treat infinitival "to" and the following verb as one infinitive, even after "supposed". Do not translate the marker as purpose. Prepositional "to" stays separate in [go] [to] [London].
In "How are we supposed to know?", "are | supposed" expresses expectation, while "to know" is the infinitive. Keep "we" separate.
In "She looked the word up", return "looked | up" for either verb part, "word" for the object.`,

	es: `[Buena suerte] [con] [el] [examen]. [Se sentó] [junto a] [mí].
Keep a pronominal verb with its pronoun and auxiliaries: [Se ha levantado] [temprano]. Keep ordinary objects separate: [Se] [lo] [he dicho].
[Está leyendo] [un] [libro]. In "Se sumergió tanto en su lectura que olvidó la hora", stop at "Se sumergió".`,

	fr: `[Bonne chance] [pour] [ton] [examen]. [Elle] [se souvient] [de] [moi].
Keep a pronominal verb together, including elision: [Elle] [s'est réveillée] [tôt]. An object stays separate: [Elle] [lui] [a parlé].
In "Elle a déjà fini", return "a | fini" for either verb part. In "Il ne vient pas", "ne | pas" expresses negation once and "vient" is the verb.`,

	de: `[Viel Glück] [bei] [der] [Prüfung]. [Ich] [freue mich] [auf] [morgen].
Keep separable prefixes and verb forms with the verb: "Ich stehe früh auf" -> "stehe | auf". "Sie hat das Buch gelesen" -> "hat | gelesen". The object remains separate.
Distinguish infinitival [zu schlafen] from the preposition in [Ich] [gehe] [zu] [Anna]. Never split a single word like "aufzustehen".`,

	it: `[In bocca al lupo] [per] [la] [gara]. [Sta leggendo] [il] [giornale].
Include the reflexive pronoun in [Si è svegliata] [presto]. Keep an ordinary object separate in [Mi] [ha visto]. Preserve attached pronouns in a word like "dimmelo".
In "Ha già finito", return "Ha | finito" for either verb part and "già" for the adverb.`,

	ru: `[Доброе утро], [Анна]! [Она] [приняла участие] [в] [конкурсе].
Keep the compound future and conditional together: [Мы] [будем читать] [вечером]. [Я] [бы поехал] [домой].
In "Он будет много читать", return "будет | читать" for either verb part and "много" for the adverb. Preserve word endings and attached reflexive suffixes.`,

	tr: `[İyi şanslar] [sana]! [Bugün] [eve] [gidiyorum]. Keep suffixes attached and translate their meaning with the word, including case, tense, negation and person.
Keep light-verb expressions together: [Bana] [yardım etti]. In "Bana hemen yardım etti", leave "hemen" separate.
Group the question particle with its focus: [Yarın] [gelecek misin]? [Sen mi] [geldin]? Separate additive "de" in [Ben] [de] [geldim] from the suffix in [Evde] [kaldım].`,
}

function buildMediaContext(input: {
	bookName?: string
	bookAuthor?: string
	videoName?: string
	videoYear?: string | number
}) {
	if (input.bookName || input.bookAuthor) {
		const details = [input.bookName ?? '', input.bookAuthor ? `author: ${input.bookAuthor}` : '']
			.filter(Boolean)
			.join(', ')

		return details ? ` Context: book (${details}).` : ''
	}

	if (input.videoName || input.videoYear) {
		const details = [input.videoName ?? '', input.videoYear ? `year: ${input.videoYear}` : '']
			.filter(Boolean)
			.join(', ')
		return details ? ` Context: movie (${details}).` : ''
	}

	return ''
}
