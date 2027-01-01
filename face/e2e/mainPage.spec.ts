import { expect, test } from '@playwright/test'

for (const name of ['Загрузить свою книгу', 'Загрузите книгу, которую хотели давно прочитать']) {
	test(`book upload via ${name} opens login for guests and creates a book after login`, async ({ page }) => {
		const email = 'reader@example.com'
		await page.route('**/api/auth/login', (route) =>
			route.fulfill({ json: { id: 1, email, isUserConfirmed: true, balance: 100 } }),
		)
		const creations: unknown[] = []
		await page.route('**/api/book', (route) => {
			if (route.request().method() !== 'POST') return route.fulfill({ json: [] })
			const input = route.request().postDataJSON()
			creations.push(input)
			return route.fulfill({ status: 201, json: { ...input, id: 98765, type: 'private', chapters: [] } })
		})
		const booksLoaded = page.waitForResponse('**/api/book')
		await page.goto('/ru', { waitUntil: 'domcontentloaded' })
		await booksLoaded
		const upload = page.getByRole('button', { name, exact: true })
		await upload.click()
		const form = page.locator('.auth-form-content form')
		await expect(form).toBeVisible()
		await expect(page).toHaveURL('/ru')
		await form.locator('[name=email]').fill(email)
		await form.locator('[name=password]').fill('Test123456!')
		await form.getByRole('button', { name: 'Войти' }).click()
		await expect(form).toBeHidden()
		expect(creations).toHaveLength(0)
		await upload.click()
		await expect(page).toHaveURL('/ru/books/98765', { timeout: 15000 })
		expect(creations).toEqual([{ name: null, author: null, about: null, languageCode: 'en' }])
	})
}

test('the demo excludes the interface language and translates the selected phrase', async ({ page }) => {
	await page.route('**/api/universal-phrase**', (route) => route.abort())
	await page.route('**/api/translate/**', (route) => route.abort())
	await page.goto('/ru', { waitUntil: 'domcontentloaded' })
	const main = page.getByRole('main')
	const sentences = main.locator('.sentence-block')
	await expect(main.getByRole('textbox')).toBeVisible({ timeout: 15000 })
	await expect(main.locator('.main-page-banner')).toHaveCount(0)
	await expect(main.getByRole('button', { name: 'Загрузить свою книгу', exact: true })).toBeVisible()
	await expect(sentences).toHaveCount(13)
	await sentences.first().getByRole('button', { name: 'handcuffs', exact: true }).click()
	await expect(main.getByRole('textbox')).toHaveValue('handcuffs')
	await expect(sentences.first().locator('.sentence-translation')).toHaveText(
		'Если я выйду из этого дома, то только в наручниках.',
	)
	await expect(sentences.first().locator('.sentence-phrase-example')).toHaveCount(2)
	const languages = main.getByRole('combobox', { name: 'Язык книги' })
	await expect(main.getByRole('heading', { name: 'Нажмите на любое слово' })).toBeVisible()
	await expect(languages).toHaveValue('en')
	await expect(languages.getByRole('option')).toHaveCount(6)
	await expect(languages.locator('option[value=ru]')).toHaveCount(0)

	await page.setViewportSize({ width: 375, height: 812 })
	await expect(main.locator('.page-columns__right')).toBeHidden()
	await expect(sentences.last()).toContainText('more than one rip in the seams.')
	await sentences.nth(8).getByRole('button', { name: 'gray', exact: true }).click()
	await expect(sentences.nth(8).locator('.sentence-phrase')).toContainText('threaded with gray')
	await languages.selectOption('tr')
	await expect(main.locator('.sentence-translation')).toHaveCount(0)
	await sentences.nth(1).getByRole('button', { name: 'Fırsatım', exact: true }).click()
	await expect(sentences.nth(1).locator('.sentence-translation')).toHaveText(
		'Надо было бежать, пока у меня была возможность.',
	)
	await expect(sentences.nth(1).locator('.sentence-phrase')).toContainText('пока у меня была возможность')
})

test('each interface offers exactly the six other book languages', async ({ page }) => {
	const codes = ['en', 'es', 'fr', 'de', 'it', 'tr', 'ru']
	for (const locale of codes) {
		await page.goto('/' + locale, { waitUntil: 'domcontentloaded' })
		const select = page.getByRole('main').getByRole('combobox')
		await expect(select).toBeVisible()
		const choices = select.locator('option')
		await expect(choices).toHaveCount(6)
		expect(await choices.evaluateAll((options) => options.map((o) => o.getAttribute('value')))).toEqual(
			codes.filter((code) => code !== locale),
		)
	}
})

test('demo controls fit on desktop and mobile', async ({ page }) => {
	await page.goto('/ru', { waitUntil: 'domcontentloaded' })
	const top = page.locator('.main-page-demo-chapter__top')
	for (const width of [1440, 375, 320]) {
		await page.setViewportSize({ width, height: 900 })
		await expect(top).toBeVisible()
		const title = await top.locator('h2').boundingBox()
		const select = await top.getByRole('combobox').boundingBox()
		expect(select!.x + select!.width).toBeLessThanOrEqual(width)
		if (width > 600) expect(select!.y).toBeLessThan(title!.y + title!.height)
		else expect(select!.y).toBeGreaterThanOrEqual(title!.y + title!.height)
	}
})

test('public books exclude the interface language and keep language order', async ({ page }) => {
	const books = ['ru', 'es', 'de', 'it', 'fr', 'tr', 'en', 'en', 'de', 'en'].map((languageCode, i) => ({
		languageCode,
		id: i + 1,
		type: i === 7 ? 'private' : 'public',
		name: 'Book ' + i,
		author: i === 0 ? null : 'Henry Rider Haggard ' + i,
		chapters: i ? [{ id: 100 + i }] : [],
	}))
	await page.route('**/api/book', (r) => r.fulfill({ json: books }))
	await page.goto('/ru', { waitUntil: 'domcontentloaded' })
	const block = page.locator('.main-page-books-upload + .main-page-public-books')
	const links = block.getByRole('link')
	await expect(block.locator('.main-page-public-books__title')).toHaveText(
		[6, 9, 1, 4, 2, 8, 3, 5].map((id) => 'Book ' + id),
	)
	await expect(links.first()).toHaveAttribute('href', '/ru/books/7/106')
	await expect(block.locator('.main-page-public-books__language')).toHaveText([
		'en',
		'en',
		'es',
		'fr',
		'de',
		'de',
		'it',
		'tr',
	])
	await expect(block).not.toContainText('Book 7')
	for (const [width, cols] of [
		[1500, 5],
		[1000, 4],
		[768, 3],
		[500, 2],
		[390, 1],
		[320, 1],
	]) {
		await page.setViewportSize({ width, height: 950 })
		if (width >= 1000) await expect(block.locator('.main-page-public-books__grid')).toHaveCSS('gap', '35px')
		expect(await block.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
		expect(
			await links.evaluateAll(
				(a) => a.filter((el) => el.getBoundingClientRect().top === a[0].getBoundingClientRect().top).length,
			),
		).toBe(cols)
	}

	await page.goto('/en', { waitUntil: 'domcontentloaded' })
	await expect(block.locator('.main-page-public-books__title')).toHaveText(
		[1, 4, 2, 8, 3, 5, 0].map((id) => 'Book ' + id),
	)
	await expect(links.last()).toHaveAttribute('href', '/en/books/1')
})

test('public book cards omit missing titles and highlight the entire link', async ({ page }) => {
	const books = [null, 'A book'].map((name, id) => ({
		id: id + 1,
		type: 'public',
		languageCode: 'en',
		name,
		author: 'Author',
		chapters: [],
	}))
	await page.route('**/api/book', (route) => route.fulfill({ json: books }))
	await page.goto('/ru', { waitUntil: 'domcontentloaded' })
	const links = page.locator('.main-page-public-books__link')
	await expect(links.first()).toContainText('Author')
	await expect(links.first().locator('.main-page-public-books__language')).toHaveText('en')
	await expect(links.first().getByRole('heading')).toHaveCount(0)
	const card = links.last()
	const background = () => card.evaluate((el) => getComputedStyle(el, '::before').backgroundColor)
	await expect.poll(background).toBe('rgba(0, 0, 0, 0)')
	await card.hover()
	await expect.poll(background).not.toBe('rgba(0, 0, 0, 0)')
	await expect.poll(() => card.evaluate((el) => parseFloat(getComputedStyle(el, '::before').top))).toBeLessThan(0)
	await expect(card.getByRole('heading')).toHaveCSS('text-decoration-line', 'none')
})

test('book FAQ starts closed and toggles answers on mobile', async ({ page }) => {
	await page.route('**/api/book', (route) =>
		route.fulfill({ json: [{ id: 1, type: 'public', languageCode: 'en', name: 'Book', chapters: [] }] }),
	)
	await page.setViewportSize({ width: 320, height: 900 })
	await page.goto('/ru', { waitUntil: 'domcontentloaded' })
	await page.addLocatorHandler(page.getByRole('button', { name: 'Отклонить' }), (button) => button.click())
	const faq = page.locator('.main-page-public-books + .main-page-faq')
	await expect(faq.locator('.faq__question')).toHaveCount(13)
	await expect(faq.locator('.faq__answer-paragraph')).toHaveCount(0)
	await faq.getByRole('button', { name: 'Это бесплатно?' }).click()
	await expect(faq.locator('.faq__answer-paragraph')).toContainText('сервис полностью бесплатный')
	await faq.getByRole('button', { name: 'Это бесплатно?' }).click()
	await expect(faq.locator('.faq__answer-paragraph')).toHaveCount(0)
	await faq.getByText('Сколько нужно читать каждый день?').click()
	await expect(faq).toContainText('Считать страницы не нужно')
	await faq.getByText('Как загрузить свою книгу?').click()
	await expect(faq).toContainText('Перед покупкой электронной книги')
	await expect(faq).toContainText('Мои книги')
	expect(await faq.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
})

test('book recommendations switch independently of the demo language', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 900 })
	await page.route('**/api/book', (r) =>
		r.fulfill({ json: [{ id: 1, type: 'public', languageCode: 'en', name: 'Book', chapters: [] }] }),
	)
	await page.goto('/ru', { waitUntil: 'domcontentloaded' })
	const faq = page.locator('.main-page-public-books + .main-page-faq')
	await faq.getByRole('button', { name: 'Какие интересные книги можно прочесть?' }).press('Enter')
	const languages = faq.getByRole('group', { name: 'Язык книги' })
	await expect(languages.getByRole('button')).toHaveCount(7)
	await expect(languages.getByRole('button', { name: 'en', exact: true })).toHaveAttribute('aria-pressed', 'true')
	const titles = faq.locator('.book-recommendations__title')
	const additions = {
		en: 'The Guest List',
		ru: 'Явь',
		it: 'La ragazza nella nebbia',
		fr: 'À retardement',
		de: 'Das Paket',
		es: 'La chica de nieve',
		tr: 'Sakın Yalan Söyleme',
	}
	for (const [code, title] of Object.entries(additions)) {
		const button = languages.getByRole('button', { name: code, exact: true })
		if (code !== 'en') await button.press('Enter')
		await expect(button).toHaveAttribute('aria-pressed', 'true')
		await expect(titles).toHaveCount(4)
		await expect(titles.first()).toHaveAttribute('lang', code)
		await expect(titles.last()).toHaveText(title)
		expect(await faq.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
	}
	await expect(page.locator('.main-page-demo-chapter select')).toHaveValue('en')
})
