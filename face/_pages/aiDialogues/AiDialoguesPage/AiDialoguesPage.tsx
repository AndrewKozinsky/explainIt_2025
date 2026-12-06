'use client'

import { useTranslations } from 'next-intl'
import { useUser } from '@/shared/api/auth/UserProvider'
import Header from '@/shared/ui/Header/Header'
import MediaPageContentWrapper from '@/shared/ui/media/MediaPageContentWrapper/MediaPageContentWrapper'
import { BreadCrumbs } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { pageUrls } from '@/shared/utils/pageUrls'
import AiDialogueLanguageSwitch from '@/widgets/aiDialogue/aiDialogueScenario/AiDialogueLanguageSwitch/AiDialogueLanguageSwitch'
import PublicAiDialogueScenariosList from '@/widgets/aiDialogue/aiDialogueScenario/PublicAiDialogueScenariosList/PublicAiDialogueScenariosList'
import MyAiDialogues from '@/widgets/aiUserDialogues/ui/MyAiDialogues/MyAiDialogues'
import './AiDialoguesPage.scss'

export default function AiDialoguesPage() {
	const tPageUrls = useTranslations('pageUrls')
	const t = useTranslations('aiDialoguesPage')
	const user = useUser()

	return (
		<MediaPageContentWrapper
			breadCrumbs={<BreadCrumbs items={[]} />}
			header={tPageUrls(pageUrls.aiDialogues.nameKey)}
		>
			<div className='ai-dialogues-page'>
				{user && <MyAiDialogues userId={user.id} />}
				<div className='ai-dialogues-page__part'>
					<div className='ai-dialogues-page__scenarios-header'>
						<Header hTag={2} hStyle={3}>
							{t('scenariosHeader')}
						</Header>
						<AiDialogueLanguageSwitch />
					</div>
					<PublicAiDialogueScenariosList />
				</div>
			</div>
		</MediaPageContentWrapper>
	)
}
