import { usePhraseDictionaryStore } from '../phraseDictionaryStore'
import ArticleBlockTree from './ArticleBlockTree/ArticleBlockTree'
import { numberSenses, SenseNumbersContext } from './senseNumbers'
import WordFormsCard from './WordFormsCard/WordFormsCard'
import './PhraseTranslationResult.scss'

/** Словарная статья: значения, формы слова и дополнительные разделы. */
function PhraseTranslationResult() {
	const status = usePhraseDictionaryStore((s) => s.status)
	const translation = usePhraseDictionaryStore((s) => s.translation)
	const lookedUpText = usePhraseDictionaryStore((s) => s.lookedUpText)
	const languageCode = usePhraseDictionaryStore((s) => s.languageCode)

	if (status !== 'ready' || !translation || translation.blocks.length === 0) return null

	return (
		<div className='phrase-translation-result'>
			<SenseNumbersContext.Provider value={numberSenses(translation.blocks)}>
				<ArticleBlockTree blocks={translation.blocks} />
			</SenseNumbersContext.Provider>
			{translation.wordForms.map((wordForms) => (
				<WordFormsCard
					key={JSON.stringify([wordForms.kind, wordForms.forms])}
					wordForms={wordForms}
					lookedUpText={lookedUpText}
					languageCode={languageCode}
				/>
			))}
			<ArticleBlockTree blocks={translation.deepSections} />
		</div>
	)
}

export default PhraseTranslationResult
