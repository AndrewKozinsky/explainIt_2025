import { useId } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import Spinner from '@/shared/ui/Spinner/Spinner'
import type { LanguageCode } from '@/shared/utils/languages'
import { pageUrls } from '@/shared/utils/pageUrls'
import type { ScenarioCardConfig } from '../../fn/getScenarioGroupsConfig'
import './PublicScenarioCard.scss'

type Props = {
	scenario: ScenarioCardConfig
	practiceLanguage: LanguageCode
	creatingScenarioId: number | null
	onScenarioClick: (scenarioId: number) => void
}

export default function PublicScenarioCard({ scenario, practiceLanguage, creatingScenarioId, onScenarioClick }: Props) {
	const t = useTranslations('aiDialogueScenariosList')
	const titleId = useId()
	const articleUrl = pageUrls.aiDialogues.article(practiceLanguage, scenario.slug).path

	return (
		<article className='public-scenario-card' aria-labelledby={titleId}>
			<div
				className='public-scenario-card__cover'
				style={{ backgroundImage: scenario.coverUrl ? `url(${scenario.coverUrl})` : undefined }}
			>
				{creatingScenarioId === scenario.id && (
					<span className='public-scenario-card__loading' role='status' aria-label={t('creatingDialogue')}>
						<Spinner size='small' />
					</span>
				)}
			</div>
			<div className='public-scenario-card__body'>
				<h4 className='public-scenario-card__title' id={titleId}>
					{scenario.title}
				</h4>
				{scenario.description && <p className='public-scenario-card__description'>{scenario.description}</p>}
				<div className='public-scenario-card__actions'>
					<Link className='link' href={articleUrl} aria-describedby={titleId}>
						{t('readArticle')}
					</Link>
					<Button
						theme='outline'
						aria-describedby={titleId}
						disabled={creatingScenarioId !== null}
						onClick={() => onScenarioClick(scenario.id)}
					>
						{t('openDialogue')}
					</Button>
				</div>
			</div>
		</article>
	)
}
