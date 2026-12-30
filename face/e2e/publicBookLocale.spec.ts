import { expect, test } from '@playwright/test'
import { languageKeys } from '../shared/utils/languages'

test('public book descriptions follow the interface language', async ({ page, request }) => {
	test.setTimeout(120_000)
	const descriptions = new Map<number, Set<string>>()
	let bookId: number | undefined

	for (const locale of languageKeys) {
		const headers = { 'Accept-Language': locale }
		const response = await request.get('/api/book', { headers })
		expect(response.ok()).toBeTruthy()
		const books = await response.json()
		expect(books.length).toBeGreaterThan(0)
		for (const book of books) {
			expect(book.about?.trim()).toBeTruthy()
			const texts = descriptions.get(book.id) ?? new Set<string>()
			texts.add(book.about)
			descriptions.set(book.id, texts)
		}

		bookId ??= books[0].id
		const detail = await request.get('/api/book/' + bookId, { headers })
		expect(detail.ok()).toBeTruthy()
		const book = await detail.json()
		expect(book.about).toBe(books.find((item: { id: number }) => item.id === bookId).about)
		const path = '/' + locale + '/books/' + bookId
		if (locale === languageKeys[0]) {
			await page.goto(path, { waitUntil: 'domcontentloaded' })
		} else {
			await page.getByLabel('Choose language').selectOption(locale)
		}
		await expect(page).toHaveURL(path, { timeout: 15_000 })
		await expect(page.locator('.summary-of-the-media p')).toHaveText(book.about.split(/\n+/), { timeout: 10_000 })
	}

	for (const texts of descriptions.values()) expect(texts.size).toBe(languageKeys.length)
})
