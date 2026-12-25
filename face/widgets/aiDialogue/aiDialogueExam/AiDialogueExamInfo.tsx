import { useTranslations } from 'next-intl'
import type { AiDialogueScenarioModel } from '@/entities/aiDialogueScenario/AiDialogueScenarioModel'
import ContentBordered from '@/shared/ui/content/ContentBordered/ContentBordered'
import ContentHeader from '@/shared/ui/content/ContentHeader/ContentHeader'
import ContentList from '@/shared/ui/content/ContentList/ContentList'
import ContentText from '@/shared/ui/content/ContentText/ContentText'
import AiDialogueConversationGoals from '@/widgets/aiDialogue/aiDialogueConversationGoals/AiDialogueConversationGoals'
import './AiDialogueExamInfo.scss'

type Props = {
	scenario: Pick<AiDialogueScenarioModel, 'title' | 'conversationGoals'>
}

export default function AiDialogueExamInfo({ scenario }: Props) {
	const t = useTranslations('aiDialoguePage.examInfo')
	const tPage = useTranslations('aiDialoguePage')

	return (
		<div className='ai-dialogue-exam-info'>
			<ContentHeader title={t('title', { scenarioTitle: scenario.title })} />
			<ContentText>{t('introduction')}</ContentText>
			<ContentText>{t('realLife')}</ContentText>
			<ContentList>
				<li>{t('speech')}</li>
				<li>{t('translation')}</li>
				<li>{t('corrections')}</li>
			</ContentList>
			<ContentHeader title={t('processTitle')} hTag={4} />
			<ContentList>
				<li>{t('detailedAnswers')}</li>
				<li>{t('minimumAnswers', { checkButton: tPage('exam.check') })}</li>
				<li>{t('assessment')}</li>
			</ContentList>
			<ContentBordered>
				<ContentText size='small'>{t('recommendations')}</ContentText>
			</ContentBordered>
			<AiDialogueConversationGoals conversationGoals={scenario.conversationGoals} />
		</div>
	)
}
