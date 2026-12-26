import { useTranslations } from 'next-intl'
import FaqTypes from '@/shared/ui/FAQ/fn/faqTypes'

type FaqMessage = { question: string; answer: string[] }

export function useMainPageFaqConfig() {
	const t = useTranslations('mainPageFaq')
	const items = t.raw('items') as FaqMessage[]
	const config: FaqTypes.Config = items.map(({ question, answer }) => ({
		question: { type: 'plain', value: question },
		answer: { type: 'plain', value: answer },
	}))

	return { header: t('header'), config }
}
