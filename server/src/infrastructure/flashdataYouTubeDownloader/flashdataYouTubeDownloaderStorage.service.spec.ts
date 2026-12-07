jest.mock('@nestjs/common', () => ({ Injectable: () => (target: unknown) => target }))
jest.mock('@nestjs/config', () => ({ ConfigService: class {} }))

import { Readable } from 'node:stream'
import { DeleteObjectsCommand, GetObjectCommand, ListObjectsV2Command, S3Client } from '@aws-sdk/client-s3'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { FlashDataYouTubeDownloaderStorageService } from './flashdataYouTubeDownloaderStorage.service'

const storage = {
	bucketName: 'temporary-youtube-media',
	endpointUrl: 'https://account.r2.cloudflarestorage.com',
	region: 'auto',
	accessKeyId: 'temporary-storage-key',
	secretAccessKey: 'temporary-storage-secret',
}
const downloadId = 'video-youtube-1-123'
const objectPrefix = `youtube-downloads/localtest/${downloadId}`
const audioKey = `${objectPrefix}/audio.m4a`

function createStorageService(configuredStorage: Partial<typeof storage> = storage) {
	const mainConfig = {
		get: () => ({ region: 'intl', mode: 'localtest', flashdataYouTubeDownloader: { storage: configuredStorage } }),
	} as unknown as MainConfigService
	return new FlashDataYouTubeDownloaderStorageService(mainConfig)
}

describe(FlashDataYouTubeDownloaderStorageService.name, () => {
	afterEach(() => jest.restoreAllMocks())

	it('uses a distinct prefix for each download in the configured environment', () => {
		const service = createStorageService()
		expect(service.getDestination(downloadId)).toEqual({ ...storage, objectPrefix })
		expect(service.getDestination('video-youtube-1-124').objectPrefix).not.toBe(objectPrefix)
		expect(() => service.getDestination('../another-download')).toThrow('Invalid YouTube download storage ID')
	})

	it('requires the dedicated bucket settings when building a destination', () => {
		expect(() => createStorageService({}).getDestination(downloadId)).toThrow('FLASHDATA_STORAGE')
	})

	it('reads the matching file from the temporary bucket as a stream', async () => {
		const audio = Readable.from('audio')
		const send = jest
			.spyOn(S3Client.prototype, 'send')
			.mockResolvedValueOnce({ Contents: [{ Key: audioKey }] } as never)
			.mockResolvedValueOnce({ Body: audio } as never)

		await expect(createStorageService().openFile(downloadId, 'm4a')).resolves.toBe(audio)
		expect(send.mock.calls[0][0]).toBeInstanceOf(ListObjectsV2Command)
		expect(send.mock.calls[0][0].input).toMatchObject({ Bucket: storage.bucketName, Prefix: `${objectPrefix}/` })
		expect(send.mock.calls[1][0]).toBeInstanceOf(GetObjectCommand)
		expect(send.mock.calls[1][0].input).toEqual({ Bucket: storage.bucketName, Key: audioKey })
	})

	it('deletes only files in the download prefix across pages, including partial files', async () => {
		const partialKey = `${objectPrefix}/audio.partial`
		const send = jest.spyOn(S3Client.prototype, 'send').mockImplementation(async (command) => {
			if (command instanceof ListObjectsV2Command) {
				return command.input.ContinuationToken
					? { Contents: [{ Key: partialKey }] }
					: {
							Contents: [{ Key: audioKey }, { Key: `${objectPrefix}-unrelated/keep.m4a` }],
							NextContinuationToken: 'next',
						}
			}
			return {}
		})

		await createStorageService().deleteFiles(downloadId)
		const deletes = send.mock.calls
			.map(([command]) => command)
			.filter((command) => command instanceof DeleteObjectsCommand)
		expect(deletes.map((command) => command.input.Delete?.Objects)).toEqual([
			[{ Key: audioKey }],
			[{ Key: partialKey }],
		])
	})

	it('reports a per-file deletion error so cleanup can be retried', async () => {
		jest.spyOn(S3Client.prototype, 'send')
			.mockResolvedValueOnce({ Contents: [{ Key: audioKey }] } as never)
			.mockResolvedValueOnce({ Errors: [{ Code: 'AccessDenied', Key: audioKey }] } as never)

		await expect(createStorageService().deleteFiles(downloadId)).rejects.toThrow(
			'Could not delete all temporary YouTube files',
		)
	})
})
