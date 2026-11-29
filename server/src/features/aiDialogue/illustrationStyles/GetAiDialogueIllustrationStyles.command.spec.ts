jest.mock('@nestjs/cqrs', () => ({ CommandHandler: () => (target: unknown) => target }))
jest.mock('infrastructure/mainConfig/mainConfig.service', () => ({ MainConfigService: class {} }))

import { aiDialogueIllustrationStyleCatalog } from './catalog'
import { GetAiDialogueIllustrationStylesHandler } from './GetAiDialogueIllustrationStyles.command'

function harness(mode = 'localdev') {
	return new GetAiDialogueIllustrationStylesHandler({ get: () => ({ mode }) } as never)
}

describe('Get AI dialogue illustration styles', () => {
	it.each(['localdev', 'servermaster'])(
		'returns ordered light previews and client translation keys for %s without internal fields',
		async (mode) => {
			const result = await harness(mode).execute()

			expect(result.defaultStyleId).toBe(aiDialogueIllustrationStyleCatalog.defaultStyleId)
			expect(result.styles.map((style) => style.id)).toEqual(
				aiDialogueIllustrationStyleCatalog.styles.map((style) => style.id),
			)

			for (const [index, style] of result.styles.entries()) {
				expect(Object.keys(style).sort()).toEqual(['id', 'previewUrl', 'titleKey'])
				expect(style.titleKey).toBe(aiDialogueIllustrationStyleCatalog.styles[index].titleKey)
				expect(style.previewUrl).toBe(
					`https://files.immersia.site/ai-dialogue-styles/${mode}/style-${index + 1}.preview.webp`,
				)
			}
		},
	)

	it('rejects an invalid MODE when constructing preview URLs', async () => {
		await expect(harness('../localdev').execute()).rejects.toMatchObject({ statusCode: 500 })
	})
})
