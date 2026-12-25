import { useLocale, useTranslations } from 'next-intl'
import PreparedChapter from '@/widgets/chapter/PreparedChapter'
import MainPageSection from '../MainPageSection/MainPageSection'
import { getDemoChapter } from './getDemoChapter'

export default function MainPageDemoChapter() {
	const locale = useLocale()
	const t = useTranslations('mainPageDemoChapter')

	return (
		<MainPageSection header={t('header')} text={t('text')}>
			<PreparedChapter key={locale} chapter={getDemoChapter(locale)} />
		</MainPageSection>
	)
}
