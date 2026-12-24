import { expect, test } from '@playwright/test'

test('the dialogues homepage keeps its sections without the chapter demo', async ({ page }) => {
	await page.goto('/ru', { waitUntil: 'domcontentloaded' })
	const main = page.getByRole('main')
	await expect(main.locator('.main-page-banner')).toBeVisible()
	await expect(main.locator('.main-page-faq')).toBeVisible()
	await expect(main.locator('.sentence-block')).toHaveCount(0)
})
