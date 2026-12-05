import { ApiProperty } from '@nestjs/swagger'

export class AiDialogueScenarioArticleOutModel {
	@ApiProperty({ description: 'Article text for the selected language pair' })
	text: string
}
