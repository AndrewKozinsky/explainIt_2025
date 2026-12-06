import type { AiDialogueScenarioModel } from '@/entities/aiDialogueScenario/AiDialogueScenarioModel'
import AiDialogueConversationGoals from '@/widgets/aiDialogue/aiDialogueConversationGoals/AiDialogueConversationGoals'

type Props = {
	scenario: Pick<AiDialogueScenarioModel, 'conversationGoals'>
}

export default function AiDialoguePracticeInfo({ scenario }: Props) {
	return (
		<div>
			<AiDialogueConversationGoals conversationGoals={scenario.conversationGoals} />
			<p>AiDialogueScenarioArticleContent</p>
		</div>
	)
}
