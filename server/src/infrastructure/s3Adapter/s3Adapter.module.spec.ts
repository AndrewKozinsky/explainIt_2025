jest.mock('@nestjs/common', () => ({ Global: () => () => undefined, Module: () => () => undefined }))
jest.mock('../mainConfig/mainConfig.service', () => ({ MainConfigService: class {} }))

import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { createS3Adapter } from './s3Adapter.module'
import type { MainConfigService } from '../mainConfig/mainConfig.service'

const cloudRu = { s3: { tenantId: 'tenant', keyId: 'key', secretKey: 'secret', bucketName: 'explain-private' } }
const cloudflareR2 = {
	s3: { accountId: 'account', accessKeyId: 'key', secretAccessKey: 'secret', bucketName: 'immersia-private' },
}

describe.each([
	{
		config: { region: 'ru', cloudRu },
		host: 's3.cloud.ru',
		bucket: 'explain-private',
		publicHost: 'explain-files.s3.cloud.ru',
	},
	{
		config: { region: 'intl', cloudflareR2 },
		host: 'account.r2.cloudflarestorage.com',
		bucket: 'immersia-private',
		publicHost: 'files.immersia.site',
	},
])('S3 for $config.region', ({ config, host, bucket, publicHost }) => {
	const adapter = createS3Adapter({ get: () => config } as unknown as MainConfigService)
	afterEach(() => jest.restoreAllMocks())

	it('signs both PUT and GET using only the selected provider', async () => {
		const key = 'user-avatars/uploads/localdev/1/photo.webp'
		for (const link of [await adapter.createUploadUrl(key, 'image/webp'), await adapter.getFileUrl(key)]) {
			const url = new URL(link)
			expect(url.hostname).toBe(host)
			expect(url.pathname).toBe(`/${bucket}/${key}`)
			expect(url.searchParams.get('X-Amz-Signature')).toBeTruthy()
		}
	})

	it('reads public objects from the regional domain', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('bytes'))
		await adapter.readPublicFile('styles/a b.webp')
		expect(fetch).toHaveBeenCalledWith(`https://${publicHost}/styles/a%20b.webp`, expect.anything())
	})

	it('uses the same private bucket for writing, streaming, listing and deleting', async () => {
		const send = jest.spyOn(adapter.s3, 'send').mockResolvedValue({} as never)
		const dir = await mkdtemp(join(tmpdir(), 's3-download-'))
		try {
			const path = join(dir, 'video.mp4')
			await adapter.uploadFile('video', Buffer.from('video'), 'video/mp4')
			send.mockResolvedValueOnce({ Body: Readable.from(['vid', 'eo']) } as never)
			await adapter.downloadToFile('video', path)
			expect(await readFile(path, 'utf8')).toBe('video')
			await adapter.listFilesByPrefix('vid')
			await adapter.deleteFile('video')
			expect(send).toHaveBeenCalledTimes(4)
			for (const [command] of send.mock.calls) expect(command.input).toMatchObject({ Bucket: bucket })
		} finally {
			await rm(dir, { recursive: true })
		}
	})
})
