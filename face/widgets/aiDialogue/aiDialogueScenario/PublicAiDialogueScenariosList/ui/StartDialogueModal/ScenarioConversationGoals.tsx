import { useTranslations } from 'next-intl'
import ContentHeader from '@/shared/ui/content/ContentHeader/ContentHeader'
import ContentList from '@/shared/ui/content/ContentList/ContentList'
import type { ScenarioCardConfig } from '../../fn/getScenarioGroupsConfig'

type Props = Pick<ScenarioCardConfig, 'conversationGoals'>

export default function ScenarioConversationGoals({ conversationGoals }: Props) {
	const t = useTranslations('aiDialogueScenariosList.startModal')

	if (conversationGoals.length === 0) {
		return null
	}

	return (
		<>
			<ContentHeader title={t('conversationGoals')} hTag={5} />
			<ContentList size='small'>
				{conversationGoals.map((goal) => (
					<li key={goal}>{goal}</li>
				))}
			</ContentList>
		</>
	)
}
