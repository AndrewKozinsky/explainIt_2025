import { useTranslations } from 'next-intl'
import type { AiDialogueModel } from '@/entities/aiDialogue/repository/AiDialogueRepository'
import ContentHeaderWithChildren from '@/shared/ui/content/ContentHeaderWithChildren/ContentHeaderWithChildren'
import Divider from '@/shared/ui/Divider/Divider'
import AiDialogueConversationGoals from '@/widgets/aiDialogue/aiDialogueConversationGoals/AiDialogueConversationGoals'
import AiDialoguePracticeArticle from './AiDialoguePracticeArticle'
import './AiDialoguePracticeInfo.scss'

type Props = {
	dialogue: Pick<AiDialogueModel, 'scenario' | 'sourceLanguageCode' | 'targetLanguageCode'>
}

export default function AiDialoguePracticeInfo({ dialogue }: Props) {
	const t = useTranslations('aiDialoguePage.practiceArticle')
	const { scenario, sourceLanguageCode, targetLanguageCode } = dialogue

	return (
		<div className='ai-dialogue-practice-info'>
			<AiDialogueConversationGoals conversationGoals={scenario.conversationGoals} />
			<Divider />
			<ContentHeaderWithChildren title={t('title')} hTag={4}>
				<AiDialoguePracticeArticle
					scenarioSlug={scenario.slug}
					sourceLanguageCode={sourceLanguageCode}
					targetLanguageCode={targetLanguageCode}
				/>
			</ContentHeaderWithChildren>
		</div>
	)
}
