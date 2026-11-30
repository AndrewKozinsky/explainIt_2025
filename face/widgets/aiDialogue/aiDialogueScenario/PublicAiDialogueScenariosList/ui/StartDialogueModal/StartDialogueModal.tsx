import { useTranslations } from 'next-intl'
import IllustrationStyleSwitcher from '@/entities/aiDialogue/ui/IllustrationStyleSwitcher/IllustrationStyleSwitcher'
import TextLevelSwitcher from '@/entities/aiDialogue/ui/TextLevelSwitcher'
import { aiDialogueScenarioConfig } from '@/entities/aiDialogueScenario/lib/aiDialogueScenarioConfig'
import { useIsBalanceExhausted } from '@/entities/user/fn/useIsBalanceExhausted'
import BalanceExhaustedNotice from '@/entities/user/ui/BalanceExhaustedNotice/BalanceExhaustedNotice'
import ContentCardGrid from '@/shared/ui/content/ContentCardGrid/ContentCardGrid'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import LabelWithField from '@/shared/ui/formRelated/LabelWithField/LabelWithField'
import TextInput from '@/shared/ui/formRelated/TextInput/TextInput'
import ArrowRightPureButtonIcon from '@/shared/ui/icons/buttonIcons/standard/ArrowRightPureButtonIcon'
import LanguageSwitch from '@/shared/ui/LanguageSwitch/LanguageSwitch'
import Modal from '@/shared/ui/Modal/Modal'
import { type StartDialogueOptions, useStartDialogueOptions } from '../../fn/useStartDialogueOptions'
import ScenarioConversationGoals from './ScenarioConversationGoals'
import ScenarioDescription from './ScenarioDescription'
import ScenarioTrainedSkills from './ScenarioTrainedSkills'
import StartDialogueAppearance from './StartDialogueAppearance'
import type { ScenarioCardConfig } from '../../fn/getScenarioGroupsConfig'
import './StartDialogueModal.scss'

type Props = {
	scenario: ScenarioCardConfig
	groupTitle: string
	loading: boolean
	onClose: () => void
	onStart: (options: StartDialogueOptions) => void
}

export default function StartDialogueModal({ scenario, groupTitle, loading, onClose, onStart }: Props) {
	const t = useTranslations('aiDialogueScenariosList.startModal')
	const settings = useStartDialogueOptions()
	const isBalanceExhausted = useIsBalanceExhausted()

	return (
		<Modal isOpen close={onClose} extraClass='start-dialogue-modal'>
			<img src={scenario.coverUrl} alt='' className='start-dialogue-modal__cover' />
			<div className='start-dialogue-modal__content'>
				<div className='start-dialogue-modal__overview'>
					<ScenarioDescription scenario={scenario} groupTitle={groupTitle} />
					<ScenarioConversationGoals conversationGoals={scenario.conversationGoals} />
					<ScenarioTrainedSkills trainedSkills={scenario.trainedSkills} />
				</div>
				<LabelWithField label={t('mode')}>
					<ContentCardGrid
						items={(['practice', 'exam'] as const).map((mode) => ({
							id: mode,
							title: t(mode),
							description: t(`${mode}Description`),
							selected: settings.mode === mode,
							onClick: () => settings.changeMode(mode),
						}))}
					/>
				</LabelWithField>
				<LabelWithField label={t('practiceLanguage')}>
					<LanguageSwitch
						languages={settings.practiceLanguages}
						currentLang={settings.practiceLanguage}
						onChange={settings.changePracticeLanguage}
						disabled={loading}
					/>
				</LabelWithField>
				<TextLevelSwitcher
					textLevel={settings.textLevel}
					onTextLevelChange={settings.changeTextLevel}
					disabled={loading}
					size='medium'
					allowUnrestricted={settings.mode === 'practice'}
					label={settings.mode === 'exam' ? t('initialTextLevel') : undefined}
					description={t(settings.mode === 'exam' ? 'initialTextLevelDescription' : 'textLevelDescription')}
				/>
				<StartDialogueAppearance disabled={loading} />
				<IllustrationStyleSwitcher
					styles={settings.illustrationStyles.styles}
					selectedStyleId={settings.illustrationStyles.selectedStyleId}
					onChange={settings.illustrationStyles.changeIllustrationStyle}
					disabled={loading}
					isPending={settings.illustrationStyles.isPending}
					isError={settings.illustrationStyles.isError}
					isFetching={settings.illustrationStyles.isFetching}
					onRetry={settings.illustrationStyles.retry}
				/>
				<TextInput
					block
					label={t('userScenarioAmendment')}
					maxCharacters={aiDialogueScenarioConfig.userScenarioAmendmentMaxLength}
					currentText={settings.userScenarioAmendment}
					textareaProps={{
						value: settings.userScenarioAmendment,
						onChange: (event) => settings.changeUserScenarioAmendment(event.target.value),
						placeholder: scenario.userScenarioAmendmentHint,
						disabled: loading,
						rows: 3,
					}}
				/>
				{isBalanceExhausted ? (
					<BalanceExhaustedNotice placement='start_dialogue_modal' />
				) : (
					<Button
						theme='accent'
						icon={<ArrowRightPureButtonIcon />}
						size='big'
						loading={loading}
						disabled={!settings.options}
						onClick={() => {
							if (settings.options) onStart(settings.options)
						}}
					>
						{t('start')}
					</Button>
				)}
			</div>
		</Modal>
	)
}
