import { useTranslations } from 'next-intl'
import ContentHeader from '@/shared/ui/content/ContentHeader/ContentHeader'
import ContentText from '@/shared/ui/content/ContentText/ContentText'
import type { ScenarioCardConfig } from '../../fn/getScenarioGroupsConfig'

type Props = Pick<ScenarioCardConfig, 'trainedSkills'>

export default function ScenarioTrainedSkills({ trainedSkills }: Props) {
	const t = useTranslations('aiDialogueScenariosList.startModal')

	if (trainedSkills.trim() === '') {
		return null
	}

	return (
		<>
			<ContentHeader title={t('trainedSkills')} hTag={5} />
			<ContentText size='small'>{trainedSkills}</ContentText>
		</>
	)
}
