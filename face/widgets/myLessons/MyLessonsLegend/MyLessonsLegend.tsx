import { useTranslations } from 'next-intl'
import ContentWrapper, { type ContentItem } from '@/shared/ui/content/ContentWrapper/ContentWrapper'

export default function MyLessonsLegend({ onSelect }: { onSelect: (topic: string) => void }) {
	const t = useTranslations('myLessons')

	const topics = ['mind', 'perfect', 'usedTo'].map((key) => {
		const topic = t(key)

		return (
			<li key={key}>
				<button className='dotted-link' type='button' onClick={() => onSelect(topic)}>
					{topic}
				</button>
			</li>
		)
	})

	const blocks: ContentItem[] = [
		{ type: 'header', config: { title: t('intro') } },
		{ type: 'text', config: { children: t('description') } },
		{ type: 'text', config: { children: t('examples') } },
		{ type: 'list', config: { children: topics } },
		{ type: 'header', config: { title: t('how') } },
		{ type: 'text', config: { children: t('ways') } },
		{ type: 'list', config: { type: 'numbers', items: [t('formStep'), t('dialogueStep')] } },
		{ type: 'header', config: { title: t('practice') } },
		{ type: 'text', config: { children: t('exercises') } },
		{ type: 'text', config: { children: t('review') } },
	]

	return <ContentWrapper config={blocks} />
}
