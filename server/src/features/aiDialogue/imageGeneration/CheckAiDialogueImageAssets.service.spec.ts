jest.mock('@nestjs/common', () => ({ Injectable: () => (target: unknown) => target }))
jest.mock('@nestjs/config', () => ({ ConfigService: class {} }))

import sharp from 'sharp'
import { CloudflareS3Service } from 'infrastructure/cloudflareS3/cloudflareS3.service'
import { CheckAiDialogueImageAssets } from './CheckAiDialogueImageAssets.service'

describe('read-only dialogue image assets check', () => {
	const keys = { avatarStyle: 'avatar.png', sceneStyle: 'scene.webp' }
	let image: Buffer

	beforeAll(async () => {
		image = await sharp({ create: { width: 512, height: 256, channels: 3, background: 'green' } })
			.png()
			.toBuffer()
	})

	function harness() {
		const storage = {
			readPublicFile: jest.fn().mockResolvedValue(image),
			uploadFile: jest.fn(),
			deleteFile: jest.fn(),
		}

		return { storage, check: new CheckAiDialogueImageAssets(storage as unknown as CloudflareS3Service) }
	}

	it('reports decoded metadata for all resources without writing or deleting', async () => {
		const { storage, check } = harness()
		const report = await check.checkSharedImageAssets(keys)
		expect(report.ready).toBe(true)
		expect(report.assets).toEqual(
			Object.entries(keys).map(([asset, key]) => ({
				asset,
				key,
				status: 'ready',
				width: 512,
				height: 256,
				mime: 'image/png',
			})),
		)
		expect(storage.readPublicFile.mock.calls).toEqual([['avatar.png'], ['scene.webp']])
		expect(storage.uploadFile).not.toHaveBeenCalled()
		expect(storage.deleteFile).not.toHaveBeenCalled()
	})
	it('reports unconfigured references without reading R2', async () => {
		const { storage, check } = harness()
		await expect(
			check.checkSharedImageAssets({ ...keys, avatarStyle: null, sceneStyle: null }),
		).resolves.toMatchObject({
			ready: false,
			assets: [
				{ asset: 'avatarStyle', key: null, status: 'unconfigured' },
				{ asset: 'sceneStyle', key: null, status: 'unconfigured' },
			],
		})
		expect(storage.readPublicFile).not.toHaveBeenCalled()
	})

	it('checks every style in an extensible catalog without fixed asset names', async () => {
		const { storage, check } = harness()

		const styles = {
			realism: 'realism.webp',
			drawing: 'drawing.webp',
			watercolor: 'watercolor.webp',
			newStyle: 'new.webp',
		}
		const report = await check.checkSharedImageAssets(styles)

		expect(report.ready).toBe(true)
		expect(report.assets.map((asset) => asset.asset)).toEqual(Object.keys(styles))
		expect(storage.readPublicFile.mock.calls).toEqual(Object.values(styles).map((key) => [key]))
		expect(storage.uploadFile).not.toHaveBeenCalled()
		expect(storage.deleteFile).not.toHaveBeenCalled()
	})

	it('continues after inaccessible objects and does not expose SDK error details', async () => {
		const { storage, check } = harness()
		storage.readPublicFile.mockRejectedValueOnce(new Error('secret access key and signed URL'))
		const report = await check.checkSharedImageAssets(keys)
		expect(report.ready).toBe(false)
		expect(report.assets[0]).toEqual({ asset: 'avatarStyle', key: 'avatar.png', status: 'unavailable' })
		expect(report.assets[1].status).toBe('ready')
		expect(JSON.stringify(report)).not.toContain('secret')
	})
	it('rejects non-images but checks subsequent resources', async () => {
		const { storage, check } = harness()
		storage.readPublicFile.mockResolvedValueOnce(Buffer.from('not an image'))
		const report = await check.checkSharedImageAssets(keys)
		expect(report.assets[0].status).toBe('invalid')
		expect(report.assets[1].status).toBe('ready')
		expect(report.ready).toBe(false)
	})
	it('rejects references too small for the worker', async () => {
		const { storage, check } = harness()
		storage.readPublicFile.mockResolvedValue(
			await sharp({ create: { width: 120, height: 120, channels: 3, background: 'red' } })
				.png()
				.toBuffer(),
		)
		const report = await check.checkSharedImageAssets(keys)
		expect(report.assets.every((asset) => asset.status === 'invalid')).toBe(true)
	})

	it('skips empty keys without an R2 request', async () => {
		const { storage, check } = harness()
		const report = await check.checkSharedImageAssets({ avatarStyle: null, sceneStyle: ' ' })
		expect(report.ready).toBe(false)
		expect(storage.readPublicFile).not.toHaveBeenCalled()
		expect(report.assets.every((asset) => asset.status === 'unconfigured')).toBe(true)
	})

	it('accepts small light previews that would be too small as references', async () => {
		const { storage, check } = harness()

		const previewImage = await sharp({ create: { width: 480, height: 240, channels: 3, background: 'blue' } })
			.webp()
			.toBuffer()
		storage.readPublicFile.mockResolvedValueOnce(image).mockResolvedValueOnce(previewImage)

		const report = await check.checkSharedImageAssets(
			{ realism: 'realism.webp' },
			{ 'realism.preview': 'style-1.preview.webp' },
		)

		expect(report.ready).toBe(true)
		expect(storage.readPublicFile.mock.calls).toEqual([['realism.webp'], ['style-1.preview.webp']])
		expect(report.assets[1]).toEqual({
			asset: 'realism.preview',
			key: 'style-1.preview.webp',
			status: 'ready',
			width: 480,
			height: 240,
			mime: 'image/webp',
		})
	})

	it('reports a missing preview without failing the reference checks', async () => {
		const { storage, check } = harness()
		storage.readPublicFile.mockResolvedValueOnce(image).mockRejectedValueOnce(new Error('NoSuchKey'))

		const report = await check.checkSharedImageAssets(
			{ realism: 'realism.webp' },
			{ 'realism.preview': 'style-1.preview.webp' },
		)

		expect(report.ready).toBe(false)
		expect(report.assets.map((asset) => asset.status)).toEqual(['ready', 'unavailable'])
	})
})
