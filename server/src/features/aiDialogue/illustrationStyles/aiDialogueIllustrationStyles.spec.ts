import {
	getAiDialogueIllustrationStyleCatalog,
	getAiDialogueIllustrationStyleKey,
	getNewAiDialogueIllustrationStyle,
	getAiDialogueImageStyleSnapshot,
} from './aiDialogueIllustrationStyles'
import { aiDialogueIllustrationStyleCatalog } from './catalog'

describe('AI dialogue illustration style catalog', () => {
	it.each(['localdev', 'servermaster'])('captures the selected style and both reference roles for %s', (mode) => {
		for (const [index, style] of aiDialogueIllustrationStyleCatalog.styles.entries()) {
			expect(getAiDialogueImageStyleSnapshot(style.id, mode)).toEqual({
				illustrationStyleId: style.id,
				stylePrompt: style.stylePrompt,
				styleAvatarReferenceS3Key: `ai-dialogue-styles/${mode}/style-${index + 1}.webp`,
				styleSceneReferenceS3Key: `ai-dialogue-styles/${mode}/style-${index + 1}.webp`,
			})
		}
	})

	it('rejects an unknown saved style as a server invariant without choosing another style', () => {
		expect(() => getAiDialogueImageStyleSnapshot('missing', 'localdev')).toThrow(
			expect.objectContaining({ statusCode: 500 }),
		)
	})

	it('allows another style and a new default without a database enum or resolver changes', () => {
		const style = { ...aiDialogueIllustrationStyleCatalog.styles[0], id: 'new-style' }
		const extended = { defaultStyleId: style.id, styles: [...aiDialogueIllustrationStyleCatalog.styles, style] }
		expect(getAiDialogueIllustrationStyleCatalog(extended)).toBe(extended)
	})

	it.each([undefined, null])('uses the catalog default for %s', (id) => {
		expect(getNewAiDialogueIllustrationStyle(id).id).toBe(aiDialogueIllustrationStyleCatalog.defaultStyleId)
	})

	it.each(['realism', 'drawing', 'watercolor'])('accepts the catalog ID %s', (id) => {
		expect(getNewAiDialogueIllustrationStyle(id).id).toBe(id)
	})

	it.each(['unknown', 'legacy', 'styles/realism.webp', '', 'Realism'])('rejects client selection %j', (id) => {
		expect(() => getNewAiDialogueIllustrationStyle(id)).toThrow(
			expect.objectContaining({
				statusCode: 400,
				errorMessage: { code: 'AI_DIALOGUE_ILLUSTRATION_STYLE_NOT_FOUND' },
			}),
		)
	})

	it.each(['localtest', 'localdev', 'localcheckserver', 'serverdevelop', 'servermaster', 'preview-2'])(
		'uses the exact MODE %s',
		(mode) => {
			expect(getAiDialogueIllustrationStyleKey(mode, 0)).toBe(`ai-dialogue-styles/${mode}/style-1.webp`)
			expect(getAiDialogueIllustrationStyleKey(mode, 2, 'preview')).toBe(
				`ai-dialogue-styles/${mode}/style-3.preview.webp`,
			)
		},
	)

	it.each([undefined, '', '../localdev'])('rejects invalid MODE %j', (mode) => {
		expect(() => getAiDialogueIllustrationStyleKey(mode, 0)).toThrow(expect.objectContaining({ statusCode: 500 }))
	})

	it.each([
		{ defaultStyleId: 'missing', styles: aiDialogueIllustrationStyleCatalog.styles },
		{ defaultStyleId: 'realism', styles: [] },
		{
			defaultStyleId: 'realism',
			styles: [...aiDialogueIllustrationStyleCatalog.styles, aiDialogueIllustrationStyleCatalog.styles[0]],
		},
		{
			defaultStyleId: 'invalid style',
			styles: [{ ...aiDialogueIllustrationStyleCatalog.styles[0], id: 'invalid style' }],
		},
		{ defaultStyleId: 'realism', styles: [{ ...aiDialogueIllustrationStyleCatalog.styles[0], stylePrompt: ' ' }] },
		{
			defaultStyleId: 'realism',
			styles: [{ ...aiDialogueIllustrationStyleCatalog.styles[0], titleKey: ' ' }],
		},
	])('rejects an invalid catalog', (catalog) => {
		expect(() => getAiDialogueIllustrationStyleCatalog(catalog)).toThrow(
			expect.objectContaining({ statusCode: 500 }),
		)
	})
})
