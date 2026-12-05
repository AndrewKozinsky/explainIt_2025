import { ApiProperty } from '@nestjs/swagger'

export class AiDialogueScenarioArticleOutModel {
	@ApiProperty({ description: 'Public scenario title in the interface language' })
	scenarioName: string

	@ApiProperty({ description: 'Article text for the selected language pair' })
	articleData: string
}
