import { dollarsToMicrodollars } from 'utils/microdollars'
import type { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'

export function getInitialBalanceInMicrodollars(mainConfig: MainConfigService): number {
	return dollarsToMicrodollars(mainConfig.get().billing.initialBalanceInDollars)
}
