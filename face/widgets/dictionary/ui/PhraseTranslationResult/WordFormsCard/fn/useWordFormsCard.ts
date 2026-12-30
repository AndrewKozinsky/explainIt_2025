import { useTranslations } from 'next-intl'
import type { WordFormsKind, WordFormsModel } from '@/entities/universalPhrase/repository/PhraseTranslationRepository'
import type { LanguageCode } from '@/shared/utils/languages'
import { normalizeWordFormText } from '../../WordForm/fn/getWordFormVariants'

export type WordFormsCardProps = {
	wordForms: WordFormsModel
	lookedUpText: string
	languageCode: LanguageCode
}

const formLabelsByLanguage: Partial<Record<LanguageCode, Partial<Record<WordFormsKind, readonly string[]>>>> = {
	es: { irregularVerb: ['infinitive', 'presentFirst', 'pastFirst', 'participle'] },
	fr: { irregularVerb: ['infinitive', 'presentFirst', 'participle'] },
	it: { irregularVerb: ['infinitive', 'presentFirst', 'compoundPastFirst'] },
	ru: {
		irregularVerb: ['infinitive', 'presentFirst', 'presentSecond', 'past'],
		plural: ['singular', 'plural', 'genitivePlural'],
	},
	tr: {
		irregularVerb: ['infinitive', 'presentThird', 'aoristThird', 'pastThird'],
		stemChange: ['nominative', 'accusative', 'dative'],
	},
}

export function useWordFormsCard(props: WordFormsCardProps) {
	const { wordForms, lookedUpText, languageCode } = props
	const t = useTranslations('dictionary')
	const lookedUpForm = normalizeWordFormText(lookedUpText, languageCode)
	const labels = formLabelsByLanguage[languageCode]?.[wordForms.kind]

	const forms = wordForms.forms.map((form, index) => {
		const label = labels?.[index]

		return {
			form,
			label: label ? t(`wordFormLabels.${label}`) : undefined,
		}
	})

	return { kindLabel: t(`wordFormsKind.${wordForms.kind}`), forms, lookedUpForm }
}
