export type AiDialogueIllustrationStyle = {
	id: string
	titleKey: string
}

export type AiDialogueIllustrationStyleCatalog = {
	defaultStyleId: string
	styles: AiDialogueIllustrationStyle[]
}

/** Для нового стиля укажите эталон и превью из публичного бакета для нужного MODE. */
export const aiDialogueIllustrationStyleCatalog: AiDialogueIllustrationStyleCatalog = {
	defaultStyleId: 'realism',
	styles: [
		{
			id: 'realism',
			titleKey: 'aiDialogue.illustrationStyles.realism',
		},
		{
			id: 'drawing',
			titleKey: 'aiDialogue.illustrationStyles.drawing',
		},
		{
			id: 'watercolor',
			titleKey: 'aiDialogue.illustrationStyles.watercolor',
		},
	],
}
