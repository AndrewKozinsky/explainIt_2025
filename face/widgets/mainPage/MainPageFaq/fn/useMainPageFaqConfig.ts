import type { ReactNode } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import FaqTypes from '@/shared/ui/FAQ/fn/faqTypes'
import { useLanguagesToLearn } from '@/shared/utils/useLanguagesToLearn'

type FaqMessage = { question: string; answer: string[] }

export function useMainPageFaqConfig(recommendations: ReactNode) {
	const t = useTranslations('mainPageFaq')
	const locale = useLocale()
	const languages = useLanguagesToLearn()
	const names = new Intl.DisplayNames(locale, { type: 'language' })
	const languageList = new Intl.ListFormat(locale).format(languages.map((code) => names.of(code) ?? code))

	const items = t.raw('items') as FaqMessage[]
	const config: FaqTypes.Config = items.map(({ question, answer }) => ({
		question: { type: 'plain', value: question },
		answer: { type: 'plain', value: answer.map((text) => text.replace('{languages}', languageList)) },
	}))

	config.splice(1, 0, {
		question: { type: 'plain', value: t('recommendations.question') },
		answer: { type: 'ReactNode', value: recommendations },
	})

	return { header: t('header'), config }
}
