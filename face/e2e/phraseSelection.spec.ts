import { expect, test } from '@playwright/test'

test('one partition per sentence, examples only for the last selected unit, including gaps', async ({ page }) => {
	test.setTimeout(90000)
	await page.addInitScript(() => localStorage.setItem('hideOnboardingModal', 'true'))
	// Use a real public chapter for the reader, but never call generation endpoints.
	await page.route('**/api/**', (route) => {
		if (route.request().method() === 'GET') return route.continue()
		return route.fulfill({ json: {} })
	})
	await page.goto('/ru/books/2/5', { waitUntil: 'domcontentloaded' })
	const line = page
		.locator('.sentence-block .clickable-text')
		.filter({ has: page.locator('button:nth-of-type(5)') })
		.first()
	await expect(line).toBeVisible({ timeout: 30000 })
	const text = await line.innerText()
	const words = [...new Intl.Segmenter('en', { granularity: 'word' }).segment(text)].filter((x) => x.isWordLike)
	const units = words.flatMap((w, i) => {
		if (i === 3) return []
		const parts = i === 1 ? [w, words[3]] : [w]
		return [
			{
				id: i + 1,
				phrase: parts.map((x) => x.segment).join(' '),
				phraseRanges: parts.map((x) => ({ start: x.index, end: x.index + x.segment.length })),
				translate: 'перевод ' + i,
				examples: [],
			},
		]
	})
	const requests: number[] = []
	let partitionRequests = 0
	let release!: () => void
	const delayed = new Promise<void>((resolve) => {
		release = resolve
	})
	await page.route('**/api/translate/**', async (route) => {
		const req = route.request()
		const data = req.postDataJSON()
		if (req.url().endsWith('/translate-phrases')) {
			partitionRequests++
			await delayed
			return route.fulfill({ json: units })
		}
		if (req.url().endsWith('/phrase-examples')) {
			const unit = units.find((p) => p.phraseRanges.some((r) => r.start === data.selectedWordStartOffset))!
			requests.push(unit.id)
			if (requests.length === 2) return route.fulfill({ status: 500, json: {} })
			return route.fulfill({ json: { ...unit, examples: [{ text: 'example ' + unit.id, translate: 'пример' }] } })
		}
		return route.fulfill({ json: { sentenceId: data.sentenceId, translation: 'Перевод предложения' } })
	})
	const buttons = line.locator('button')
	const example = page.locator('.sentence-block .sentence-phrase-example__text').first()
	await buttons.nth(0).click()
	await expect.poll(() => partitionRequests).toBe(1)
	await buttons.nth(3).click()
	release()
	await expect(example).toHaveText('example 2')
	await expect(line.locator('.clickable-text__word--selected')).toHaveCount(2)
	await buttons.nth(1).click()
	await buttons.nth(2).click()
	await expect(page.locator('.sentence-block .sentence-phrase-top__content')).toContainText('перевод 2')
	await page.getByText('Загрузить примеры ещё раз', { exact: true }).first().click()
	await expect(example).toHaveText('example 3')
	await buttons.nth(3).click()
	await expect(example).toHaveText('example 2')
	expect(requests).toEqual([2, 3, 3])
	expect(partitionRequests).toBe(1)
})
