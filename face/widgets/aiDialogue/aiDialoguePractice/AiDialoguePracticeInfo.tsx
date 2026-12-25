import { useTranslations } from 'next-intl'
import type { AiDialogueModel } from '@/entities/aiDialogue/repository/AiDialogueRepository'
import ContentDivider from '@/shared/ui/content/ContentDivider/ContentDivider'
import ContentHeader from '@/shared/ui/content/ContentHeader/ContentHeader'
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
			<ContentDivider />
			<ContentHeader title={t('title')} hTag={4} />
			<AiDialoguePracticeArticle
				scenarioSlug={scenario.slug}
				sourceLanguageCode={sourceLanguageCode}
				targetLanguageCode={targetLanguageCode}
			/>
		</div>
	)
}
