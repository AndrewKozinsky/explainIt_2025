import { useId } from 'react'
import type { LanguageCode } from '@/shared/utils/languages'
import PublicScenarioCard from '../PublicScenarioCard/PublicScenarioCard'
import type { ScenarioGroupConfig } from '../../fn/getScenarioGroupsConfig'
import './PublicScenarioGroup.scss'

type Props = {
	group: ScenarioGroupConfig
	practiceLanguage: LanguageCode
	creatingScenarioId: number | null
	onScenarioClick: (scenarioId: number) => void
}

export default function PublicScenarioGroup({ group, practiceLanguage, creatingScenarioId, onScenarioClick }: Props) {
	const headingId = useId()

	return (
		<section className='public-scenario-group' aria-labelledby={headingId}>
			<h3 className='public-scenario-group__heading' id={headingId}>
				{group.title}
				<span className='public-scenario-group__count'>{group.scenarios.length}</span>
			</h3>
			{group.description && <p className='public-scenario-group__description'>{group.description}</p>}
			<div className='public-scenario-group__grid'>
				{group.scenarios.map((scenario) => (
					<PublicScenarioCard
						key={scenario.id}
						scenario={scenario}
						practiceLanguage={practiceLanguage}
						creatingScenarioId={creatingScenarioId}
						onScenarioClick={onScenarioClick}
					/>
				))}
			</div>
		</section>
	)
}
