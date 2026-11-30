import { useTranslations } from 'next-intl'
import type { AiDialogueScenarioModel } from '@/entities/aiDialogueScenario/AiDialogueScenarioModel'
import ContentHeaderWithChildren from '@/shared/ui/content/ContentHeaderWithChildren/ContentHeaderWithChildren'
import ContentList from '@/shared/ui/content/ContentList/ContentList'
import ContentText from '@/shared/ui/content/ContentText/ContentText'
import ContentWrapper from '@/shared/ui/content/ContentWrapper/ContentWrapper'

type Props = {
	conversationGoals: AiDialogueScenarioModel['conversationGoals']
}

export default function AiDialogueConversationGoals({ conversationGoals }: Props) {
	const t = useTranslations('aiDialoguePage.conversationGoals')

	return (
		<ContentHeaderWithChildren title={t('title')} hTag={4}>
			<ContentWrapper>
				<ContentText>{t('beYourself')}</ContentText>
				{conversationGoals.length > 0 && (
					<>
						<ContentText>{t('goalsIntroduction')}</ContentText>
						<ContentList>
							{conversationGoals.map((goal, index) => (
								<li key={index}>{goal}</li>
							))}
						</ContentList>
					</>
				)}
				<ContentText>{t('ownGoal')}</ContentText>
			</ContentWrapper>
		</ContentHeaderWithChildren>
	)
}
