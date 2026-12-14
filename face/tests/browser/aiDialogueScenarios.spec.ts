import { resolve } from 'node:path'
import { expect, type Page, test } from '@playwright/test'
import type { UserModel } from '@/entities/user/UserService'
import { EXAM_MIN_REPLIES } from '@/widgets/aiDialogue/aiDialogueExam/fn/examProgress'

const startInEnglish = /Начать диалог на английском$/
const titles = [
	'Паспортный контроль',
	'Заселение в отель',
	'Заказ в кафе',
	'Состав блюда',
	'Покупка одежды',
	'Возврат товара',
]
const groups = [
	{
		id: 8,
		slug: 'travel',
		title: 'Поездка за границу',
		description: 'Пригодится перед поездкой.',
		scenarios: scenarios(0, 2),
	},
	{ id: 2, slug: 'food', title: 'Еда и покупки', description: '', scenarios: scenarios(2, 6) },
]

function scenarios(start: number, end: number) {
	return titles.slice(start, end).map((title, index) => ({
		id: start + index + 1,
		slug: `scenario-${start + index}`,
		title,
		description: 'Вы обсуждаете ситуацию с собеседником. Уточните детали и договоритесь о решении.',
		userScenarioAmendmentHint: null,
		conversationGoals: start + index === 1 ? [] : ['Договориться о решении'],
		trainedSkills: start + index === 1 ? '' : 'Уточнять детали и договариваться',
		coverUrl: '/test-cover.svg',
	}))
}

function scenarioStart(page: Page, title: string) {
	return page.getByRole('article', { name: title, exact: true }).getByRole('button')
}

async function setup(
	page: Page,
	options: {
		authenticated?: boolean
		fail?: boolean
		empty?: boolean
		brokenCover?: boolean
		failStyles?: boolean
		emptyStyles?: boolean
		extraStyle?: boolean
		brokenStyle?: boolean
		locale?: string
		defaultStyleId?: string
	} = {},
) {
	let fail = options.fail
	let requests = 0
	let coverRequests = 0
	let styleRequests = 0
	let failStyles = options.failStyles
	let releaseCreation: (() => void) | undefined
	let failCreation = false
	const posts: unknown[] = []
	const errors: string[] = []

	page.on('pageerror', (error) => errors.push(error.message))

	await page.route('**/api/user/avatar-presets', (route) =>
		route.fulfill({
			json: [
				{ id: 'male-1', gender: 'MALE', avatarUrl: '/test-portrait-male.svg' },
				{ id: 'female-1', gender: 'FEMALE', avatarUrl: '/test-portrait-female.svg' },
			],
		}),
	)
	await page.route('**/test-portrait-*.svg', (route) =>
		route.fulfill({
			contentType: 'image/svg+xml',
			body: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#a6b7b4"/></svg>',
		}),
	)

	await page.route('**/test-style-*.webp*', (route) => {
		if (options.brokenStyle) return route.abort()
		const requestedStyle = /test-style-([a-z]+)\.webp/.exec(route.request().url())![1]
		const imageName = requestedStyle === 'pastel' ? 'drawing' : requestedStyle

		if (process.env.AI_DIALOGUE_STYLE_PREVIEW_DIR) {
			return route.fulfill({
				path: resolve(process.env.AI_DIALOGUE_STYLE_PREVIEW_DIR, `${imageName}.png`),
				contentType: 'image/png',
			})
		}

		return route.fulfill({
			contentType: 'image/svg+xml',
			body: `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" fill="${imageName === 'realism' ? '#a6b7b4' : imageName === 'drawing' ? '#c8aa8b' : '#d5c8c4'}"/><circle cx="150" cy="160" r="65" fill="#b97e58"/><circle cx="365" cy="160" r="65" fill="#d5ac86"/><path d="M50 400V280Q150 210 250 280V400" fill="#aa5733"/><path d="M265 400V280Q365 210 465 280V400" fill="#47678b"/><rect y="390" width="512" height="122" fill="#9b7555"/></svg>`,
		})
	})
	await page.route('**/api/ai-dialogue/illustration-styles', (route) => {
		styleRequests++
		if (failStyles) {
			failStyles = false
			return route.fulfill({ status: 500, json: { message: 'Unavailable' } })
		}

		const ids = options.emptyStyles
			? []
			: ['realism', 'drawing', 'watercolor', ...(options.extraStyle ? ['pastel'] : [])]

		return route.fulfill({
			json: {
				defaultStyleId: options.defaultStyleId ?? 'realism',
				styles: ids.map((id) => ({
					id,
					titleKey: `aiDialogue.illustrationStyles.${id}`,
					previewUrl: `/test-style-${id}.webp?revision=${styleRequests}`,
				})),
			},
		})
	})

	await page.route('**/test-cover.svg', (route) => {
		coverRequests++
		if (options.brokenCover) return route.abort()
		return route.fulfill({
			contentType: 'image/svg+xml',
			body: '<svg xmlns="http://www.w3.org/2000/svg" width="1152" height="576"><rect width="1152" height="576" fill="#c7b69c"/><rect x="690" y="60" width="300" height="370" fill="#e1d4be"/><circle cx="330" cy="200" r="70" fill="#9b7855"/><path d="M210 500V340Q330 270 450 340V500" fill="#80674d"/><rect y="480" width="1152" height="96" fill="#655a4d"/></svg>',
		})
	})
	await page.route('**/api/ai-dialogue-scenario-group', async (route) => {
		requests++
		if (fail) {
			fail = false
			return route.fulfill({ status: 500, json: { message: 'Failed' } })
		}
		return route.fulfill({ json: options.empty ? [] : groups })
	})
	await page.route('**/api/ai-dialogue', async (route) => {
		posts.push(route.request().postDataJSON())
		await new Promise<void>((resolve) => {
			releaseCreation = resolve
		})
		if (failCreation) return route.fulfill({ status: 500, json: { message: 'Failed' } })
		return route.fulfill({
			json: {
				id: 42,
				scenario: { id: 1, title: '' },
				messages: [],
				sourceLanguageCode: 'en',
				targetLanguageCode: 'ru',
				illustrationStyleId: route.request().postDataJSON().illustrationStyleId,
				mode: route.request().postDataJSON().mode,
				cefrLevel: route.request().postDataJSON().cefrLevel,
				createdAt: '2026-10-25T00:00:00Z',
				updatedAt: '2026-10-25T00:00:00Z',
			},
		})
	})
	await page.route('**/api/ai-dialogue?**', (route) =>
		route.fulfill({
			json: { page: 1, pageSize: 10, total: 0, totalPages: 0, items: [] },
		}),
	)
	await page.goto(
		`/?scenarios${options.authenticated ? '&authenticated' : ''}${options.locale ? `&locale=${options.locale}` : ''}`,
	)
	return {
		posts,
		errors,
		requests: () => requests,
		coverRequests: () => coverRequests,
		styleRequests: () => styleRequests,
		finishCreation: (failed = false) => {
			failCreation = failed
			releaseCreation?.()
		},
	}
}

test('desktop groups preserve server order and have four equal columns, counts and 2:1 covers', async ({
	page,
}, testInfo) => {
	const h = await setup(page, { authenticated: true })
	await expect(page.locator('.public-scenario-card')).toHaveCount(6)
	await expect(page.locator('.public-scenario-group__heading')).toHaveText(['Поездка за границу2', 'Еда и покупки4'])
	await expect(page.locator('.public-scenario-group__description')).toHaveText(['Пригодится перед поездкой.'])
	await expect(page.locator('.public-scenario-card .public-scenario-card__title')).toHaveText(titles)
	const cards = page.locator('.public-scenario-card')
	const first = (await cards.nth(0).boundingBox())!
	const third = (await cards.nth(2).boundingBox())!
	const sixth = (await cards.nth(5).boundingBox())!
	const scenariosHeading = (await page
		.getByRole('heading', { name: 'Сценарии диалогов', exact: true })
		.boundingBox())!
	await expect(page.getByText('Изучаемый язык', { exact: true })).toBeVisible()
	const languageSwitch = (await page.locator('.language-switch').boundingBox())!
	expect(languageSwitch.y).toBeGreaterThan(scenariosHeading.y + scenariosHeading.height)
	expect(first.y).toBeGreaterThan(languageSwitch.y + languageSwitch.height)
	expect(first.width).toBe(third.width)
	expect(third.y).toBe(sixth.y)
	const cover = (await cards.first().locator('.public-scenario-card__cover').boundingBox())!
	expect(cover.width / cover.height).toBeCloseTo(2)

	await cards.first().getByRole('button').focus()
	await page.keyboard.press('Enter')
	await expect(page.locator('.modal').getByRole('heading', { name: titles[0], exact: true })).toBeVisible()
	await expect(page.locator('.modal').getByText('Поездка за границу', { exact: true })).toBeVisible()
	await expect(page.locator('.start-dialogue-modal__summary')).toHaveText(groups[0].scenarios[0].description)
	const hints = page.locator('.start-dialogue-modal')
	await expect(hints.getByRole('heading', { level: 5 })).toHaveText(['Цели диалога', 'Что тренирует'])
	await expect(hints.locator('.content-header + p')).toHaveText('Уточнять детали и договариваться')
	await expect(hints.locator('.content-header + ul').getByRole('listitem')).toHaveText(['Договориться о решении'])
	await expect(page.locator('.start-dialogue-modal > img')).toHaveAttribute('src', '/test-cover.svg')
	await expect(page.locator('.start-dialogue-modal > img')).toHaveJSProperty('naturalWidth', 1152)
	await expect(page.locator('.modal .switcher--size-medium')).toBeVisible()
	await expect(
		page
			.locator('.modal [aria-current="true"]')
			.getByText(
				'Общайтесь с переводами и разбором ошибок. Ваши ответы автоматически исправляются. Сложность можно менять.',
				{ exact: true },
			),
	).toBeVisible()
	await expect(
		page.locator('.modal').getByRole('button', { name: 'Экзамен', exact: true }),
	).toHaveAccessibleDescription(
		'Проверьте себя в этой ситуации: реплики только на слух, ответы без исправлений. Выбранный уровень нельзя менять.',
	)
	await expect(page.locator('.modal .label-with-field__description')).toHaveText('Можно изменить во время разговора')
	const styles = page.getByRole('radiogroup', { name: 'Стиль иллюстраций' })
	await expect(styles.getByRole('radio', { name: 'Реализм', exact: true })).toBeChecked()
	await expect(styles.getByRole('radio')).toHaveCount(3)
	const previews = page.locator('.illustration-style-switcher__preview')
	for (const preview of await previews.all()) {
		const box = (await preview.boundingBox())!
		expect(box.width / box.height).toBeCloseTo(4 / 3)
	}
	await page
		.locator('.start-dialogue-modal')
		.screenshot({ path: testInfo.outputPath('scenario-start-modal-desktop.png') })

	expect(h.posts).toHaveLength(0)
	await page.locator('.modal__close-button').click()
	await page.screenshot({ path: testInfo.outputPath('scenario-groups-desktop.png'), fullPage: true })

	expect(h.requests()).toBe(1)
	expect(h.errors).toEqual([])
})

test('a guest opens the login form directly from a scenario card', async ({ page }) => {
	const h = await setup(page)
	const languageSwitch = page.locator('.language-switch')
	await expect(languageSwitch.getByRole('button', { name: 'en', exact: true })).toBeDisabled()
	await languageSwitch.getByRole('button', { name: 'es', exact: true }).click()
	const card = scenarioStart(page, titles[0])
	await expect(card).toHaveAccessibleName('Начать...')
	await card.click()
	const authDialog = page.getByRole('dialog', { name: 'Вход', exact: true })
	await expect(authDialog).toBeVisible()
	await expect(authDialog.getByLabel('Почта', { exact: true })).toBeVisible()
	await expect(page.getByRole('button', { name: 'Войти', exact: true })).toBeVisible()
	await expect(page.getByRole('button', { name: 'Регистрация', exact: true })).toBeVisible()
	await expect(page.locator('.start-dialogue-modal')).toHaveCount(0)
	expect(h.styleRequests()).toBe(0)
	expect(h.posts).toHaveLength(0)

	await page.locator('.modal__close-button').click()
	await expect(page.locator('.modal')).toHaveCount(0)
	await expect(card).toBeEnabled()
	await card.focus()
	await page.keyboard.press('Enter')
	await expect(authDialog).toBeVisible()
	await page.keyboard.press('Escape')
	await expect(authDialog).toHaveCount(0)
	await expect(card).toBeFocused()
	await page.keyboard.press('Enter')
	await expect(authDialog).toBeVisible()

	const scenarioUrl = page.url()
	await authDialog.getByRole('button', { name: 'Регистрация', exact: true }).click()
	const registerDialog = page.getByRole('dialog', { name: 'Регистрация', exact: true })
	await expect(registerDialog).toBeVisible()
	await expect(page.getByRole('dialog').getByLabel('Пароль ещё раз')).toBeVisible()
	await expect(authDialog).toHaveCount(0)
	const loginMode = page.getByRole('dialog').getByRole('button', { name: 'Вход', exact: true })
	const registerMode = page.getByRole('dialog').getByRole('button', { name: 'Регистрация', exact: true })
	await expect(registerMode).toBeDisabled()
	await loginMode.press('Enter')
	await expect(authDialog).toHaveAccessibleName('Вход')
	await expect(page.getByRole('dialog').getByLabel('Пароль ещё раз')).toHaveCount(0)
	await expect(loginMode).toBeDisabled()
	await expect(registerMode).toBeEnabled()
	await page.keyboard.press('Escape')
	await expect(authDialog).toHaveCount(0)
	await expect(card).toBeFocused()
	await page.keyboard.press('Enter')
	await expect(authDialog).toBeVisible()
	await page.mouse.click(1, 1)
	await expect(authDialog).toHaveCount(0)
	await expect(page).toHaveURL(scenarioUrl)
	expect(h.errors).toEqual([])
})

test('every scenario links to its article for the selected language', async ({ page }) => {
	await setup(page)
	const articleLinks = page.getByRole('link', { name: 'Слова и фразы' })
	await expect(articleLinks).toHaveCount(titles.length)
	const articleLink = page.getByRole('article', { name: 'Заказ в кафе' }).getByRole('link', { name: 'Слова и фразы' })
	await expect(articleLink).toHaveAttribute('href', '/ru/dialogues/articles/en/scenario-2')
	await page.locator('.language-switch').getByRole('button', { name: 'fr', exact: true }).click()
	await expect(articleLinks).toHaveCount(titles.length)
	await expect(articleLink).toHaveAttribute('href', '/ru/dialogues/articles/fr/scenario-2')
	await page.route('**/ru/dialogues/articles/fr/scenario-2', (route) => route.fulfill({ body: 'Article' }))
	await articleLink.click()
	await expect(page).toHaveURL(/\/ru\/dialogues\/articles\/fr\/scenario-2$/)
})

test('mobile cards stay within the viewport and keep their cover slot after image errors', async ({
	page,
}, testInfo) => {
	await page.setViewportSize({ width: 390, height: 844 })
	const h = await setup(page, { authenticated: true, brokenCover: true })
	await expect(page.locator('.language-switch')).toHaveCSS('flex-wrap', 'wrap')
	await expect(page.locator('.public-scenario-card')).toHaveCount(6)
	await expect.poll(() => h.coverRequests()).toBeGreaterThan(0)
	const cards = page.locator('.public-scenario-card')
	const first = (await cards.nth(0).boundingBox())!
	const second = (await cards.nth(1).boundingBox())!
	expect(second.y).toBeGreaterThan(first.y + first.height)
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
	const cover = (await cards.first().locator('.public-scenario-card__cover').boundingBox())!
	expect(cover.width / cover.height).toBeCloseTo(2)
	await page.screenshot({ path: testInfo.outputPath('scenario-groups-mobile.png'), fullPage: true })
	await cards.first().getByRole('button').click()
	await expect(page.getByRole('radiogroup', { name: 'Стиль иллюстраций' }).getByRole('radio')).toHaveCount(3)
	await expect(page.getByRole('button', { name: startInEnglish })).toBeVisible()
	const modal = (await page.locator('.start-dialogue-modal').boundingBox())!
	expect(modal.x).toBeGreaterThanOrEqual(0)
	expect(modal.x + modal.width).toBeLessThanOrEqual(390)
	for (const preview of await page.locator('.illustration-style-switcher__preview').all()) {
		const box = (await preview.boundingBox())!
		expect(box.width / box.height).toBeCloseTo(4 / 3)
	}
	await page
		.locator('.start-dialogue-modal')
		.screenshot({ path: testInfo.outputPath('scenario-start-modal-mobile.png') })
	expect(h.errors).toEqual([])
})

test('group loading errors can be retried; an empty catalogue has an explicit message', async ({ page }) => {
	await setup(page, { fail: true, empty: true })
	await expect(page.getByText('Не удалось загрузить сценарии.')).toBeVisible()
	await page.getByRole('button', { name: 'Повторить' }).click()
	await expect(page.getByText('Пока нет доступных сценариев.')).toBeVisible()
})

test('authenticated creation blocks duplicate clicks, recovers from errors and navigates to the new dialogue', async ({
	page,
}) => {
	const h = await setup(page, { authenticated: true })
	await expect(page.getByRole('heading', { name: 'Мои диалоги' })).toBeVisible()
	const languageSwitch = page.locator('.language-switch')
	await languageSwitch.getByRole('button', { name: 'fr', exact: true }).click()
	const card = scenarioStart(page, titles[0])
	await card.click()
	const start = page.getByRole('button', { name: /Начать диалог на французском$/ })
	await expect(start).toBeVisible()
	expect(h.posts).toHaveLength(0)
	await page.locator('.modal__close-button').click()

	await expect(page.locator('.modal')).toHaveCount(0)
	expect(h.posts).toHaveLength(0)
	await scenarioStart(page, titles[1]).click()
	await expect(page.locator('.modal').getByRole('heading', { name: titles[1], exact: true })).toBeVisible()
	await page.locator('.modal__close-button').click()
	await card.click()
	await expect(page.locator('.modal').getByRole('heading', { name: titles[0], exact: true })).toBeVisible()
	await expect(page.locator('.modal .language-switch')).toHaveCount(0)
	await page.locator('.modal').getByRole('button', { name: 'B1', exact: true }).click()
	await start.click()
	await expect(start).toBeDisabled()

	const settingsButtons = page.locator('.start-dialogue-modal .switcher button')
	expect(await settingsButtons.count()).toBeGreaterThan(0)
	for (const control of await settingsButtons.all()) await expect(control).toBeDisabled()
	for (const radio of await page.getByRole('radio').all()) await expect(radio).toBeDisabled()
	await expect(page.getByRole('button', { name: 'Выбрать файл', exact: true })).toBeDisabled()

	await expect(page.getByRole('status', { name: 'Создаю диалог' })).toBeVisible()

	for (const button of await page.locator('.public-scenario-card').getByRole('button').all())
		await expect(button).toBeDisabled()
	expect(h.posts).toEqual([
		{
			scenarioId: 1,
			sourceLanguageCode: 'fr',
			targetLanguageCode: 'ru',
			cefrLevel: 'B1',
			mode: 'practice',
			illustrationStyleId: 'realism',
			userScenarioAmendment: null,
		},
	])
	h.finishCreation(true)
	await expect(page.getByRole('alert')).toBeVisible()
	await expect(card).toBeEnabled()
	await expect(start).toBeEnabled()
	await expect(languageSwitch.getByRole('button', { name: 'fr', exact: true })).toBeDisabled()
	await expect(page.locator('.modal').getByRole('button', { name: 'B1', exact: true })).toBeDisabled()
	await start.click()
	await expect.poll(() => h.posts.length).toBe(2)
	expect(h.posts[1]).toEqual(h.posts[0])
	h.finishCreation()
	await expect(page).toHaveURL(/\/ru\/dialogues\/42$/)
	expect(h.errors).toEqual([])
})

test('the appearance section saves gender and portraits and supports uploading and deleting a photo', async ({
	page,
}, testInfo) => {
	const h = await setup(page, { authenticated: true })
	const photo = Buffer.from(
		'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGNQilrwHwAD2gIcrgiWcgAAAABJRU5ErkJggg==',
		'base64',
	)
	const profile: UserModel = {
		id: 7,
		email: 'fixture@example.test',
		isUserConfirmed: true,
		balance: 100,
		gender: 'MALE',
		avatarPresetId: 'male-1',
		avatarUrl: '/preset.jpg',
		uploadedAvatarUrl: null,
		preferences: {},
	}
	const updates: unknown[] = []
	const photoRequests: string[] = []
	await page.route('**/api/user/me', (route) => {
		const update = route.request().postDataJSON()
		updates.push(update)
		profile.gender = update.gender ?? (update.avatarPresetId === 'male-1' ? 'MALE' : 'FEMALE')
		profile.avatarPresetId = profile.gender === 'MALE' ? 'male-1' : 'female-1'
		return route.fulfill({ json: profile })
	})
	await page.route('**/api/user/me/avatar', (route) => {
		const method = route.request().method()
		photoRequests.push(method)
		if (method === 'POST') {
			profile.uploadedAvatarUrl = '/test-uploaded-avatar.png'
			profile.avatarPresetId = null
			profile.avatarUrl = profile.uploadedAvatarUrl
		} else {
			profile.uploadedAvatarUrl = null
			if (profile.avatarPresetId === null) {
				profile.avatarPresetId = profile.gender === 'MALE' ? 'male-1' : 'female-1'
				profile.avatarUrl = '/preset.jpg'
			}
		}
		return route.fulfill({ json: profile })
	})
	await page.route('**/test-uploaded-avatar.png', (route) => route.fulfill({ body: photo, contentType: 'image/png' }))
	await scenarioStart(page, titles[0]).click()
	const appearance = page.getByRole('region', { name: 'Ваш облик' })
	await expect(appearance.getByText('Персонажи будут учитывать выбранный пол в разговоре.')).toBeVisible()
	await expect(appearance.getByText('Добавьте фото, чтобы увидеть себя уже на первой иллюстрации.')).toBeVisible()
	await expect(appearance.getByRole('radio', { name: 'Мужской' })).toBeChecked()
	const malePortrait = appearance.getByRole('button', { name: 'Мужской портрет', exact: true })
	const femalePortrait = appearance.getByRole('button', { name: 'Женский портрет', exact: true })
	await expect(appearance.locator('.avatar-preset-picker__preset')).toHaveCount(2)
	await expect(malePortrait).toHaveAttribute('aria-pressed', 'true')
	await appearance.screenshot({ path: testInfo.outputPath('scenario-user-appearance.png') })
	await appearance.getByRole('radio', { name: 'Женский' }).check()
	await expect.poll(() => updates).toEqual([{ gender: 'FEMALE' }])
	await expect(appearance.getByRole('radio', { name: 'Женский' })).toBeChecked()
	await expect(femalePortrait).toHaveAttribute('aria-pressed', 'true')

	const upload = appearance.getByRole('button', { name: 'Выбрать файл', exact: true })
	await expect(upload).toBeEnabled()
	await appearance
		.locator('input[type="file"]')
		.setInputFiles({ name: 'profile.png', mimeType: 'image/png', buffer: photo })
	const ownPhoto = appearance.getByRole('button', { name: 'Своё фото', exact: true })
	const preview = ownPhoto.locator('img')
	await expect(ownPhoto).toHaveAttribute('aria-pressed', 'true')
	await expect(femalePortrait).toHaveAttribute('aria-pressed', 'false')
	await expect(preview).toBeVisible()
	await expect(preview).toHaveJSProperty('naturalWidth', 1)
	await expect(upload).toHaveCount(0)
	await appearance.screenshot({ path: testInfo.outputPath('scenario-user-appearance-with-photo.png') })
	await appearance.getByRole('button', { name: 'Удалить своё фото' }).click()
	await expect(upload).toBeEnabled()
	await expect(preview).toHaveCount(0)
	await expect(femalePortrait).toHaveAttribute('aria-pressed', 'true')
	await malePortrait.click()
	await expect.poll(() => updates.at(-1)).toEqual({ avatarPresetId: 'male-1' })
	await expect(malePortrait).toHaveAttribute('aria-pressed', 'true')
	await expect(appearance.getByRole('radio', { name: 'Мужской' })).toBeChecked()

	await page.locator('.modal__close-button').click()
	await scenarioStart(page, titles[0]).click()
	await expect(upload).toBeEnabled()
	await appearance
		.locator('input[type="file"]')
		.setInputFiles({ name: 'profile.png', mimeType: 'image/png', buffer: photo })
	await expect(preview).toBeVisible()
	await expect(ownPhoto).toHaveAttribute('aria-pressed', 'true')
	await expect(malePortrait).toHaveAttribute('aria-pressed', 'false')
	await page.locator('.modal__close-button').click()
	await scenarioStart(page, titles[0]).click()
	await expect(page.locator('.start-dialogue-modal')).toBeVisible()
	await expect(appearance).toHaveCount(0)
	await expect(page.getByRole('button', { name: startInEnglish })).toBeEnabled()
	expect(photoRequests).toEqual(['POST', 'DELETE', 'POST'])
	expect(h.posts).toHaveLength(0)
	expect(h.errors).toEqual([])
})

test('language and level persist independently of video filters; Any persists and sends null', async ({ page }) => {
	const h = await setup(page, { authenticated: true })

	await page.evaluate(() => {
		localStorage.setItem('lastLanguage', 'fr')
		localStorage.setItem('lastAiDialogueLanguage', 'ru')
		localStorage.setItem('lastVideoProficiency', 'C1')
		localStorage.setItem('lastAiDialogProficiency', 'C2')
	})
	await page.reload()
	const languageSwitch = page.locator('.language-switch')
	await expect(languageSwitch.getByRole('button', { name: 'en', exact: true })).toBeDisabled()
	await expect(languageSwitch.getByRole('button', { name: 'ru', exact: true })).toHaveCount(0)
	expect(await page.evaluate(() => localStorage.getItem('lastAiDialogueLanguage'))).toBe('ru')
	await languageSwitch.getByRole('button', { name: 'de', exact: true }).click()
	expect(await page.evaluate(() => localStorage.getItem('lastAiDialogueLanguage'))).toBe('de')
	expect(await page.evaluate(() => localStorage.getItem('lastLanguage'))).toBe('fr')

	const card = scenarioStart(page, titles[0])
	await card.click()
	await expect(page.locator('.modal').getByRole('button', { name: 'Любой', exact: true })).toBeDisabled()
	await page.locator('.modal').getByRole('button', { name: 'A2', exact: true }).click()
	expect(await page.evaluate(() => localStorage.getItem('lastAiDialogProficiency'))).toBe('A2')
	await page.locator('.modal__close-button').click()
	await card.click()
	await expect(page.locator('.modal').getByRole('button', { name: 'A2', exact: true })).toBeDisabled()
	await page.reload()
	await expect(languageSwitch.getByRole('button', { name: 'de', exact: true })).toBeDisabled()
	await card.click()
	await expect(page.locator('.modal').getByRole('button', { name: 'A2', exact: true })).toBeDisabled()
	await page.locator('.modal').getByRole('button', { name: 'A1', exact: true }).click()
	await page.locator('.modal').getByRole('button', { name: 'Любой', exact: true }).click()
	expect(await page.evaluate(() => localStorage.getItem('lastAiDialogProficiency'))).toBe('Any')
	await page.locator('.modal__close-button').click()
	await card.click()
	await expect(page.locator('.modal').getByRole('button', { name: 'Любой', exact: true })).toBeDisabled()
	expect(await page.evaluate(() => localStorage.getItem('lastVideoProficiency'))).toBe('C1')
	await page.getByRole('button', { name: /Начать диалог на немецком$/ }).click()
	await expect.poll(() => h.posts.length).toBe(1)
	expect(h.posts).toEqual([
		{
			scenarioId: 1,
			sourceLanguageCode: 'de',
			targetLanguageCode: 'ru',
			cefrLevel: null,
			mode: 'practice',
			illustrationStyleId: 'realism',
			userScenarioAmendment: null,
		},
	])
	h.finishCreation()
	await expect(page).toHaveURL(/\/ru\/dialogues\/42$/)
	expect(h.errors).toEqual([])
})

test('style selection supports keyboard input, persists across reloads and sends a fourth server style', async ({
	page,
}) => {
	const h = await setup(page, { authenticated: true, extraStyle: true })
	const card = scenarioStart(page, titles[0])
	await card.click()
	const realism = page.getByRole('radio', { name: 'Реализм', exact: true })
	await expect(realism).toBeChecked()
	await expect(page.getByRole('radiogroup').getByRole('radio')).toHaveCount(4)
	await realism.focus()
	await page.keyboard.press('ArrowRight')
	await expect(page.getByRole('radio', { name: 'Рисунок', exact: true })).toBeChecked()
	await page.keyboard.press('ArrowRight')
	await expect(page.getByRole('radio', { name: 'Акварель', exact: true })).toBeChecked()
	expect(await page.evaluate(() => localStorage.getItem('lastAiDialogueIllustrationStyle'))).toBe('watercolor')
	await page.locator('.modal__close-button').click()
	await card.click()
	await expect(page.getByRole('radio', { name: 'Акварель', exact: true })).toBeChecked()
	await page.reload()
	await card.click()
	await expect(page.getByRole('radio', { name: 'Акварель', exact: true })).toBeChecked()
	await page.getByText('pastel', { exact: true }).click()
	await page.getByRole('button', { name: startInEnglish }).click()
	await expect.poll(() => h.posts.length).toBe(1)
	expect(h.posts[0]).toMatchObject({ illustrationStyleId: 'pastel' })
	for (const radio of await page.getByRole('radio').all()) await expect(radio).toBeDisabled()
	h.finishCreation()
	await expect(page).toHaveURL(/\/ru\/dialogues\/42$/)
	expect(h.errors).toEqual([])
})

test('an unavailable saved style falls back to the server default without overwriting storage', async ({ page }) => {
	const h = await setup(page, { authenticated: true, defaultStyleId: 'drawing' })
	await page.evaluate(() => localStorage.setItem('lastAiDialogueIllustrationStyle', 'removed-style'))
	await scenarioStart(page, titles[0]).click()
	await expect(page.getByRole('radio', { name: 'Рисунок', exact: true })).toBeChecked()
	expect(await page.evaluate(() => localStorage.getItem('lastAiDialogueIllustrationStyle'))).toBe('removed-style')
	expect(h.errors).toEqual([])
})

test('a failed catalog can be retried and creation waits for a valid style', async ({ page }) => {
	const h = await setup(page, { authenticated: true, failStyles: true })
	await scenarioStart(page, titles[0]).click()
	await expect(page.getByText('Не удалось загрузить стили.', { exact: true })).toBeVisible()
	const start = page.getByRole('button', { name: startInEnglish })
	await expect(start).toBeDisabled()
	await page.getByRole('button', { name: 'Повторить', exact: true }).click()
	await expect(page.getByRole('radio', { name: 'Реализм', exact: true })).toBeChecked()
	await expect(start).toBeEnabled()
	expect(h.posts).toHaveLength(0)
	expect(h.errors).toEqual([])
})

test('an empty style catalog keeps creation disabled', async ({ page }) => {
	const h = await setup(page, { authenticated: true, emptyStyles: true })
	await scenarioStart(page, titles[0]).click()
	await expect(page.getByText('Нет доступных стилей.', { exact: true })).toBeVisible()
	await expect(page.getByRole('button', { name: startInEnglish })).toBeDisabled()
	expect(h.posts).toHaveLength(0)
})

test('broken previews preserve their slots and allow choosing a style by its label', async ({ page }) => {
	const h = await setup(page, { brokenStyle: true, authenticated: true })
	await scenarioStart(page, titles[0]).click()
	await expect(page.getByRole('radiogroup').getByRole('radio')).toHaveCount(3)
	await expect(page.locator('.illustration-style-switcher__preview img')).toHaveCount(0)
	await page.getByText('Рисунок', { exact: true }).click()
	await page.getByRole('button', { name: startInEnglish }).click()
	await expect.poll(() => h.posts.length).toBe(1)
	expect(h.posts[0]).toMatchObject({ illustrationStyleId: 'drawing' })
	h.finishCreation()
	await expect(page).toHaveURL(/\/ru\/dialogues\/42$/)
	expect(h.errors).toEqual([])
})

test('an open selector does not automatically reload the catalog', async ({ page }) => {
	const now = new Date()
	await page.clock.install({ time: now })
	const h = await setup(page, { authenticated: true })
	await scenarioStart(page, titles[0]).click()
	await expect(page.getByRole('radiogroup', { name: 'Стиль иллюстраций' }).getByRole('radio')).toHaveCount(3)
	await page.getByText('Акварель', { exact: true }).click()
	await expect(page.locator('.illustration-style-switcher__preview img').first()).toHaveAttribute('src', /revision=1/)
	await page.clock.fastForward(7 * 60 * 60_000)
	expect(h.styleRequests()).toBe(1)
	await expect(page.locator('.illustration-style-switcher__preview img').first()).toHaveAttribute('src', /revision=1/)
	await expect(page.getByRole('radio', { name: 'Акварель', exact: true })).toBeChecked()
	expect(h.posts).toHaveLength(0)
	expect(h.errors).toEqual([])
})

test('style titles and the selector label are translated on the client', async ({ page }) => {
	const h = await setup(page, { authenticated: true, locale: 'en' })
	await scenarioStart(page, titles[0]).click()
	const styles = page.getByRole('radiogroup', { name: 'Illustration style' })
	await expect(styles).toBeVisible()
	await expect(styles.getByRole('radio')).toHaveCount(3)
	await expect(page.getByRole('radio', { name: 'Realism', exact: true })).toBeChecked()
	await expect(page.getByRole('radio', { name: 'Watercolor', exact: true })).toBeVisible()
	expect(h.errors).toEqual([])
})

test('English UI defaults to Spanish and creates a dialogue in that language', async ({ page }) => {
	const h = await setup(page, { authenticated: true, locale: 'en' })
	const languageSwitch = page.locator('.language-switch')
	await expect(page.getByText('Language to learn', { exact: true })).toBeVisible()
	await expect(languageSwitch.getByRole('button', { name: 'es', exact: true })).toBeDisabled()
	await expect(languageSwitch.getByRole('button', { name: 'en', exact: true })).toHaveCount(0)
	await scenarioStart(page, titles[0]).click()
	await page.getByRole('button', { name: /Start conversation in Spanish$/ }).click()
	await expect.poll(() => h.posts.length).toBe(1)
	expect(h.posts[0]).toMatchObject({ sourceLanguageCode: 'es', targetLanguageCode: 'en' })
	h.finishCreation()
	await expect(page.locator('.start-dialogue-modal')).toHaveCount(0)
	expect(h.errors).toEqual([])
})

test('exam offers A1–C1, restores unrestricted practice and sends the selected mode', async ({ page }, testInfo) => {
	const h = await setup(page, { authenticated: true })
	await scenarioStart(page, titles[0]).click()
	const modal = page.locator('.start-dialogue-modal')
	const currentMode = modal.locator('.content-card-grid [aria-current="true"]')
	const practice = modal.getByRole('button', { name: 'Практика', exact: true })
	const exam = modal.getByRole('button', { name: 'Экзамен', exact: true })
	await expect(currentMode.getByText('Практика', { exact: true })).toBeVisible()
	await expect(practice).toHaveCount(0)
	await expect(modal.getByRole('button', { name: 'Любой', exact: true })).toBeDisabled()
	await exam.click()
	await expect(currentMode.getByText('Экзамен', { exact: true })).toBeVisible()
	await expect(exam).toHaveCount(0)
	await expect(modal.getByRole('button', { name: 'Любой', exact: true })).toHaveCount(0)
	await expect(modal.getByRole('button', { name: 'A1', exact: true })).toBeDisabled()
	await expect(modal.getByText('Начальная сложность', { exact: true })).toBeVisible()
	await expect(modal.getByText('Можно изменить во время разговора', { exact: true })).toHaveCount(0)
	await practice.click()
	await expect(modal.getByRole('button', { name: 'Любой', exact: true })).toBeDisabled()
	await exam.click()
	await modal.getByRole('button', { name: 'C1', exact: true }).click()
	await modal.screenshot({ path: testInfo.outputPath('scenario-exam-start.png') })
	await modal.getByRole('button', { name: startInEnglish }).click()
	await expect.poll(() => h.posts.length).toBe(1)
	expect(h.posts[0]).toMatchObject({ mode: 'exam', cefrLevel: 'C1' })
	await expect(practice).toBeEnabled()
	h.finishCreation(true)
	await expect(page.getByRole('alert')).toBeVisible()
	await expect(currentMode.getByText('Экзамен', { exact: true })).toBeVisible()
	await expect(modal.getByRole('button', { name: 'C1', exact: true })).toBeDisabled()
	expect(h.errors).toEqual([])
})

test('exam renders audio without speech text or reveal controls and actions without translation or word buttons', async ({
	page,
}) => {
	const errors: string[] = []
	page.on('pageerror', (error) => errors.push(error.message))
	await page.goto('/?exam-content')
	await expect(page.locator('.details-block-wrapper__content')).toHaveCount(0)
	await expect(page.locator('.details-block-wrapper__switcher')).toHaveCount(0)
	await expect(page.getByText('holds out his hand', { exact: true })).toBeVisible()
	await expect(page.getByText('Secret spoken question')).toHaveCount(0)
	await expect(page.getByText('Секретный перевод')).toHaveCount(0)
	await expect(page.getByText('Протягивает руку')).toHaveCount(0)
	await expect(page.locator('.ai-dialogue-text-with-translation button')).toHaveCount(0)
	await expect(page.locator('.ai-dialogue-content-block button')).toHaveCount(1)
	await page.getByText('holds out his hand', { exact: true }).click()
	expect(errors).toEqual([])
})

for (const medalCase of ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'missing-file'] as const) {
	const level = medalCase === 'missing-file' ? 'C1' : medalCase
	test(`exam submission counts replies, recovers after a failure and persists ${medalCase} without the reply form`, async ({
		page,
	}, testInfo) => {
		const h = await setup(page, { authenticated: true })
		let replies = 0
		let result: object | undefined
		let requests = 0
		let finish!: (fail?: boolean) => void
		let imageRequests = 0
		await page.route('**/test-medal-*.svg', (route) => {
			imageRequests++
			if (medalCase === 'missing-file') return route.abort()
			return route.fulfill({
				contentType: 'image/svg+xml',
				body: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><circle cx="128" cy="128" r="100" fill="gold"/><text x="96" y="144" font-size="40">${level}</text></svg>`,
			})
		})
		const date = '2026-11-22T00:00:00Z'
		const userMessages = () =>
			Array.from({ length: replies }, (_, index) => ({
				id: index + 1,
				dialogueId: 42,
				createdAt: date,
				payload: { type: 'userActions', actions: [{ type: 'speech', content: 'My trip is for work.' }] },
			}))
		await page.route('**/api/ai-dialogue/42', (route) =>
			route.fulfill({
				json: {
					id: 42,
					mode: 'exam',
					cefrLevel: 'A1',
					sourceLanguageCode: 'en',
					targetLanguageCode: 'ru',
					illustrationStyleId: 'realism',
					scenario: { id: 1, slug: 'passport-control', title: titles[0], description: 'Airport' },
					createdAt: date,
					updatedAt: date,
				},
			}),
		)
		await page.route('**/api/ai-dialogue/42/visuals', (route) =>
			route.fulfill({ json: { dialogueId: 42, userAvatarUrl: '', scenes: [], characters: [] } }),
		)
		await page.route('**/api/ai-dialogue/42/stream', (route) =>
			route.fulfill({
				contentType: 'text/event-stream',
				body: [...userMessages(), ...(result ? [result] : [])]
					.map((message) => `data: ${JSON.stringify({ type: 'message', message })}\n\n`)
					.join(''),
			}),
		)
		await page.route('**/api/ai-dialogue/42/check-exam', async (route) => {
			requests++
			const fail = await new Promise<boolean>((resolve) => {
				finish = (fail = false) => resolve(fail)
			})
			if (fail) return route.fulfill({ status: 500, json: { message: 'Failed' } })
			result = {
				id: 11,
				dialogueId: 42,
				createdAt: date,
				payload: {
					medalUrl: level === 'A0' ? null : `/test-medal-${level}.svg`,
					type: 'examResult',
					assessedThroughMessageId: replies,
					level,
					summary: 'Отчёт об этой попытке',
					strengths: level === 'C1' ? ['Поддерживали разговор'] : [],
					errors: [],
					recommendations: ['Продолжайте практиковать самостоятельные ответы'],
				},
			}
			return route.fulfill({ json: result })
		})
		await page.goto('/?scenarios&authenticated&exam-page')
		await expect(page.getByRole('button', { name: /Проверка будет доступна через/, exact: true })).toBeDisabled()
		await expect(page.locator('.ai-dialogue-input')).toBeVisible()
		replies = EXAM_MIN_REPLIES
		await page.reload()
		const check = page.getByRole('button', { name: 'Проверить результат', exact: true })
		await expect(check).toBeEnabled()
		await check.click()
		await expect.poll(() => requests).toBe(1)
		await expect(page.locator('.ai-dialogue-input textarea')).toHaveAttribute('readonly', '')
		finish(true)
		await expect(page.getByRole('alert')).toBeVisible()
		await expect(check).toBeEnabled()
		await expect(page.locator('.ai-dialogue-input textarea')).not.toHaveAttribute('readonly', '')
		await check.click()
		await expect.poll(() => requests).toBe(2)
		finish()
		const examResult = page
			.getByRole('region', { name: 'Результат экзамена' })
			.and(page.locator('.ai-dialogue-message-list > :last-child'))
		const resultTitle = level === 'A0' ? 'Попытка не засчитана' : `Вы получили уровень ${level}`
		await expect(examResult.getByRole('heading', { name: resultTitle, exact: true })).toBeVisible()
		const messageGap = await examResult.evaluate((element) => {
			const lastMessage = element.previousElementSibling
			return lastMessage && element.getBoundingClientRect().top - lastMessage.getBoundingClientRect().bottom
		})
		expect(messageGap).toBeCloseTo(30)
		await expect(page.locator('.ai-dialogue-input')).toHaveCount(0)
		await expect(page.locator('.ai-dialogue-left-wrapper__input')).toHaveCount(0)
		await expect(check).toHaveCount(0)
		const medal = examResult.getByRole('img', { name: `Медаль за уровень ${level}` })
		if (level === 'A0') {
			expect(imageRequests).toBe(0)
			await expect(medal).toHaveCount(0)
			await expect(examResult.locator('.ai-dialogue-exam-shield')).toBeVisible()
		} else if (medalCase === 'missing-file') {
			await expect.poll(() => imageRequests).toBe(1)
			await expect(medal).toHaveCount(0)
		} else {
			await expect(medal).toBeVisible()
			await expect(medal).toHaveJSProperty('naturalWidth', 256)
		}
		await examResult.screenshot({ path: testInfo.outputPath(`exam-result-${level}.png`) })
		await page.reload()
		await expect(examResult.getByRole('heading', { name: resultTitle, exact: true })).toBeVisible()
		await expect(page.locator('.ai-dialogue-input')).toHaveCount(0)
		await expect(check).toHaveCount(0)
		expect(requests).toBe(2)
		expect(h.errors).toEqual([])
	})
}

test('practice info shows the article for the current scenario and learning language', async ({ page }) => {
	await setup(page, { authenticated: true })
	const date = '2026-11-22T00:00:00Z'
	const articlePath = '**/api/ai-dialogue-scenario/passport-control/articles/fr'
	await page.route('**/api/ai-dialogue/42', (route) =>
		route.fulfill({
			json: {
				id: 42,
				mode: 'practice',
				cefrLevel: null,
				sourceLanguageCode: 'fr',
				targetLanguageCode: 'en',
				illustrationStyleId: 'realism',
				scenario: {
					id: 1,
					slug: 'passport-control',
					title: titles[0],
					description: 'Airport',
					conversationGoals: ['Объяснить цель поездки'],
				},
				createdAt: date,
				updatedAt: date,
			},
		}),
	)
	await page.route('**/api/ai-dialogue/42/visuals', (route) =>
		route.fulfill({ json: { dialogueId: 42, userAvatarUrl: '', scenes: [], characters: [] } }),
	)
	await page.route('**/api/ai-dialogue/42/stream', (route) =>
		route.fulfill({ contentType: 'text/event-stream', body: 'data: {"type":"turnDone"}\n\n' }),
	)
	await page.route(articlePath, (route) =>
		route.fulfill({
			json: {
				scenarioName: titles[0],
				articleData:
					'## Фразы на паспортном контроле\n\n### Объяснить цель визита\n\n- **Je suis ici pour les vacances.** — Я здесь в отпуске.',
			},
		}),
	)
	const articleResponse = page.waitForResponse(articlePath)
	await page.goto('/?scenarios&authenticated&exam-page')
	const response = await articleResponse
	expect(response.request().headers()['accept-language']).toBe('ru')
	await expect(page.getByText('Объяснить цель поездки')).toBeVisible()
	const panelHeading = page.getByRole('heading', { name: 'Фразы для этого диалога', level: 4 })
	const articleHeading = page.getByRole('heading', { name: 'Фразы на паспортном контроле' })
	const articleSubheading = page.getByRole('heading', { name: 'Объяснить цель визита' })
	await expect(panelHeading).toBeVisible()
	await expect(articleHeading).toBeVisible()
	await expect(articleSubheading).toBeVisible()
	await expect(page.locator('.styled-markdown strong')).toHaveText('Je suis ici pour les vacances.')
	const [panelFontSize, articleFontSize, subheadingFontSize] = await Promise.all(
		[panelHeading, articleHeading, articleSubheading].map((heading) =>
			heading.evaluate((element) => Number.parseFloat(getComputedStyle(element).fontSize)),
		),
	)
	expect(panelFontSize).toBeGreaterThan(articleFontSize)
	expect(articleFontSize).toBeGreaterThan(subheadingFontSize)
})

for (const mode of ['practice', 'exam'] as const) {
	test(`${mode} applies its autoplay policy and saves the scene image preference to the user profile`, async ({
		page,
	}) => {
		const h = await setup(page, { authenticated: true })
		await page.addInitScript(() => localStorage.setItem('aiDialogueAutoVoice', 'false'))
		const date = '2026-11-22T00:00:00Z'
		const audioRequests: number[] = []
		const sceneImagePreference = 'ai-dialogue-generate-scene-image'
		let preferences: Record<string, boolean> = {}
		const profilePatches: unknown[] = []
		await page.route('**/api/user/me', (route) => {
			if (route.request().method() === 'PATCH') {
				const patch = route.request().postDataJSON()
				profilePatches.push(patch)
				preferences = { ...preferences, ...patch.preferences }
			}

			return route.fulfill({
				json: {
					id: 7,
					email: 'fixture@example.test',
					isUserConfirmed: true,
					balance: 100,
					gender: 'MALE',
					avatarPresetId: null,
					avatarUrl: '',
					uploadedAvatarUrl: null,
					preferences,
				},
			})
		})
		await page.route('**/api/ai-dialogue/42', (route) =>
			route.fulfill({
				json: {
					id: 42,
					mode,
					cefrLevel: 'A1',
					sourceLanguageCode: 'en',
					targetLanguageCode: 'ru',
					illustrationStyleId: 'realism',
					scenario: { id: 1, slug: 'passport-control', title: titles[0], description: 'Airport' },
					createdAt: date,
					updatedAt: date,
				},
			}),
		)
		await page.route('**/api/ai-dialogue/42/visuals', (route) =>
			route.fulfill({ json: { dialogueId: 42, userAvatarUrl: '', scenes: [], characters: [] } }),
		)
		await page.route('**/api/ai-dialogue/42/audio', (route) => {
			audioRequests.push(route.request().postDataJSON().actionIndex)
			return route.fulfill({ status: 500, json: { message: 'Audio failed' } })
		})
		const events = [
			{ type: 'turnStarted' },
			{
				type: 'message',
				message: {
					id: 1,
					dialogueId: 42,
					createdAt: date,
					payload: {
						type: 'sceneUpdate',
						content: 'At the desk.',
						translation: '',
						visualDescription: 'A desk in an airport.',
						withImage: false,
					},
				},
			},
			{
				type: 'message',
				message: {
					id: 2,
					dialogueId: 42,
					createdAt: date,
					payload: {
						type: 'npcActions',
						npcId: 'officer',
						npcName: 'Alex',
						npcRole: 'officer',
						emotion: 'neutral',
						actions: [{ type: 'speech', content: 'Your passport, please.', translation: '' }],
					},
				},
			},
			{ type: 'turnDone' },
		]
		await page.route('**/api/ai-dialogue/42/stream', (route) =>
			route.fulfill({
				contentType: 'text/event-stream',
				body: events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join(''),
			}),
		)
		await page.goto('/?scenarios&authenticated&exam-page&user-preferences')
		await expect(page.locator('.ai-dialogue-content-block')).toHaveCount(2)
		await expect(page.locator('.ai-dialogue-message-scene-update__image')).toHaveCount(0)
		const expected = mode === 'exam' ? 2 : 0
		await expect.poll(() => audioRequests.length).toBe(expected)
		if (mode === 'exam') expect(audioRequests).toEqual([-1, 0])
		await page.locator('.ai-dialogue-content-block button').first().click()
		await expect.poll(() => audioRequests.length).toBe(expected + 1)
		expect(await page.evaluate(() => localStorage.getItem('aiDialogueAutoVoice'))).toBe('false')
		await page.getByRole('button', { name: 'Настройки', exact: true }).click()
		const settings = page.getByRole('region', { name: 'Настройки', exact: true })
		const sceneImages = settings.getByRole('switch', { name: 'Картинки сцен', exact: true })
		await expect(sceneImages).toBeChecked()
		if (mode === 'exam') {
			await expect(settings.getByRole('switch')).toHaveCount(1)
			await expect(settings.getByRole('button')).toHaveCount(0)
			await page.getByRole('button', { name: 'Об экзамене', exact: true }).click()
			await expect(page.getByRole('heading', { name: `Экзамен: ${titles[0]}` })).toBeVisible()
			await page.getByRole('button', { name: 'Настройки', exact: true }).click()
		} else {
			await expect(settings.getByRole('button', { name: 'A1', exact: true })).toBeVisible()
			await expect(settings.getByRole('switch', { name: 'Автоозвучка' })).not.toBeChecked()
			await expect(settings.getByRole('switch', { name: 'Текст реплик' })).toBeVisible()
		}
		await sceneImages.click()
		await expect(sceneImages).not.toBeChecked()
		expect(profilePatches).toEqual([{ preferences: { [sceneImagePreference]: false } }])
		await page.reload()
		await page.getByRole('button', { name: 'Настройки', exact: true }).click()
		await expect(sceneImages).not.toBeChecked()
		await sceneImages.click()
		await expect(sceneImages).toBeChecked()
		expect(profilePatches.at(-1)).toEqual({ preferences: { [sceneImagePreference]: true } })
		expect(h.errors).toEqual([])
	})
}
