import { useTranslations } from 'next-intl'
import ContentHeaderWithChildren from '@/shared/ui/content/ContentHeaderWithChildren/ContentHeaderWithChildren'
import ContentList from '@/shared/ui/content/ContentList/ContentList'
import type { ScenarioCardConfig } from '../../fn/getScenarioGroupsConfig'

type Props = Pick<ScenarioCardConfig, 'conversationGoals'>

export default function ScenarioConversationGoals({ conversationGoals }: Props) {
	const t = useTranslations('aiDialogueScenariosList.startModal')

	if (conversationGoals.length === 0) {
		return null
	}

	return (
		<ContentHeaderWithChildren title={t('conversationGoals')} hTag={5}>
			<ContentList size='small'>
				{conversationGoals.map((goal) => (
					<li key={goal}>{goal}</li>
				))}
			</ContentList>
		</ContentHeaderWithChildren>
	)
}
