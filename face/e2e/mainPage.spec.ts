import { expect, test } from '@playwright/test'

test('the homepage shows only the book demo and translates words locally', async ({ page }) => {
	await page.route('**/api/universal-phrase**', (route) => route.abort())
	await page.route('**/api/translate/**', (route) => route.abort())
	await page.goto('/ru', { waitUntil: 'domcontentloaded' })
	const main = page.getByRole('main')
	const first = main.locator('.sentence-block').first()
	await expect(main.getByRole('textbox')).toBeVisible({ timeout: 15000 })
	await expect(main.locator('.main-page-banner, .main-page-faq')).toHaveCount(0)
	await first.getByRole('button', { name: 'taxi', exact: true }).click()
	await expect(first.locator('.sentence-translation')).toHaveText('Такси остановилось перед отелем.')
	await expect(first.locator('.sentence-phrase-example')).toHaveCount(2)
	await expect(main.getByRole('textbox')).toHaveValue('taxi')

	await page.setViewportSize({ width: 375, height: 812 })
	await expect(main.locator('.page-columns__right')).toBeHidden()
	await expect(first.locator('.sentence-translation')).toBeVisible()
})
