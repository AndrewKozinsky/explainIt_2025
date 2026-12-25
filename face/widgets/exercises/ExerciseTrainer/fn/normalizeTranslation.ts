export function normalizeTranslation(value: string) {
	return value
		.normalize('NFC')
		.replace(/[’‘ʼ]/g, '\u0027')
		.replace(/[‐‑‒–—−]/g, '-')
		.replace(/\s+/gu, ' ')
		.trim()
		.replace(/(?<!\.)\.$/, '')
		.trimEnd()
}
