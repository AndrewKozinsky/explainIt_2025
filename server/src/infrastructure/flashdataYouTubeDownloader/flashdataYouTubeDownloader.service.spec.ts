jest.mock('@nestjs/common', () => ({ Injectable: () => (target: unknown) => target }))
jest.mock('@nestjs/config', () => ({ ConfigService: class {} }))

import { ConfigService } from '@nestjs/config'
import axios, { AxiosError, AxiosHeaders } from 'axios'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import {
	FlashDataYouTubeDownloaderHttpError,
	FlashDataYouTubeDownloaderService,
} from './flashdataYouTubeDownloader.service'
import { FlashDataYouTubeDownloaderStorageService } from './flashdataYouTubeDownloaderStorage.service'

const apiKey = 'test-api-key'
const receipt = { id: 'job_test', source: 'youtube_download' }
const signedResultUrl = 'https://account.r2.cloudflarestorage.com/results/job_test.json?signature=test'
const mediaResult = {
	results: [{ file_url: 's3://media-bucket/downloads/audio.m4a', file_size: 1000, output_format: 'm4a' }],
}
const destination = {
	bucketName: 'media-bucket',
	objectPrefix: 'youtube-downloads/localtest/video-youtube-1-123',
	region: 'auto',
	accessKeyId: 'test-storage-key',
	secretAccessKey: 'test-storage-secret',
	endpointUrl: 'https://account.r2.cloudflarestorage.com',
}

function createService(configuredApiKey: string) {
	const config = {
		get: (name: string) => {
			if (name === 'FLASHDATA_API_KEY') return configuredApiKey
			if (name === 'GOOGLE_AI_SERVICE_ACCOUNT_JSON') return Buffer.from('{}').toString('base64')
			return (
				(
					{
						REGION: 'intl',
						MODE: 'localtest',
						FLASHDATA_STORAGE_BUCKET: destination.bucketName,
						FLASHDATA_STORAGE_ENDPOINT: destination.endpointUrl,
						FLASHDATA_STORAGE_REGION: destination.region,
						FLASHDATA_STORAGE_ACCESS_KEY_ID: destination.accessKeyId,
						FLASHDATA_STORAGE_SECRET_ACCESS_KEY: destination.secretAccessKey,
					} as Record<string, string>
				)[name] ?? 'configured'
			)
		},
	}
	const mainConfig = new MainConfigService(config as unknown as ConfigService)
	return new FlashDataYouTubeDownloaderService(mainConfig, new FlashDataYouTubeDownloaderStorageService(mainConfig))
}

describe(FlashDataYouTubeDownloaderService.name, () => {
	const service = createService(`  ${apiKey}  `)
	let request: jest.SpyInstance

	beforeEach(() => {
		request = jest.spyOn(axios, 'request')
	})

	afterEach(() => jest.restoreAllMocks())

	it.each([
		['startAudioDownload', 'audio', 'm4a'],
		['startVideoDownload', 'audio_video', 'mp4'],
	] as const)('uses the expected FlashData format for %s', async (method, downloadType, format) => {
		request.mockResolvedValue({ data: receipt })

		await expect(service[method]('6gTda-OvE9c', 'video-youtube-1-123')).resolves.toBe(receipt.id)
		expect(request).toHaveBeenCalledWith(
			expect.objectContaining({
				method: 'POST',
				url: 'https://data.flashdata.dev/v1/queries',
				maxRedirects: 0,
				headers: expect.objectContaining({ 'X-API-Key': apiKey }),
				data: {
					source: 'youtube_download',
					video_id: '6gTda-OvE9c',
					params: {
						download_type: downloadType,
						output_format: format,
						storage: {
							storage_type: 's3_compatible',
							storage_url: destination.bucketName,
							object_prefix: destination.objectPrefix,
							region: destination.region,
							access_key: destination.accessKeyId,
							secret_key: destination.secretAccessKey,
							endpoint_url: destination.endpointUrl,
						},
					},
				},
			}),
		)
	})

	it('returns a pending job and its Retry-After delay', async () => {
		request.mockResolvedValue({ headers: { 'retry-after': '5' }, data: { job: { ...receipt, status: 'pending' } } })

		await expect(service.getDownloadStatus(receipt.id)).resolves.toEqual({ status: 'pending', retryAfterMs: 5000 })
		expect(request).toHaveBeenCalledTimes(1)
	})

	it('returns a failed job without treating it as a completed delivery', async () => {
		request.mockResolvedValue({ data: { job: { ...receipt, status: 'failed' } } })

		await expect(service.getDownloadStatus(receipt.id)).resolves.toEqual({ status: 'failed' })
		expect(request).toHaveBeenCalledTimes(1)
	})

	it('reads an inline media result without another HTTP request', async () => {
		request.mockResolvedValue({ data: { job: { ...receipt, status: 'completed', result: mediaResult } } })

		await expect(service.getDownloadStatus(receipt.id)).resolves.toEqual({
			status: 'completed',
			file: { url: 's3://media-bucket/downloads/audio.m4a', sizeBytes: 1000, format: 'm4a' },
		})
		expect(request).toHaveBeenCalledTimes(1)
	})

	it('fetches a signed result separately without sending the FlashData key to storage', async () => {
		request
			.mockResolvedValueOnce({ data: { job: { ...receipt, status: 'completed', result: null } } })
			.mockResolvedValueOnce({ status: 302, headers: { location: signedResultUrl } })
			.mockResolvedValueOnce({ data: mediaResult })

		await expect(service.getDownloadStatus(receipt.id)).resolves.toMatchObject({ status: 'completed' })
		expect(request).toHaveBeenNthCalledWith(
			2,
			expect.objectContaining({
				url: 'https://api.flashdata.dev/v2/jobs/job_test/results',
				headers: expect.objectContaining({ 'X-API-Key': apiKey }),
				maxRedirects: 0,
			}),
		)
		expect(request).toHaveBeenNthCalledWith(3, {
			url: signedResultUrl,
			method: 'GET',
			timeout: 30_000,
			maxRedirects: 0,
		})
	})

	it('rejects a result redirect to another host', async () => {
		request
			.mockResolvedValueOnce({ data: { job: { ...receipt, status: 'completed', result: null } } })
			.mockResolvedValueOnce({ status: 302, headers: { location: 'https://example.com/result' } })

		await expect(service.getDownloadStatus(receipt.id)).rejects.toThrow('HTTPS Cloudflare R2 URL')
		expect(request).toHaveBeenCalledTimes(2)
	})

	it('reports upstream throttling without leaking the original request config', async () => {
		const config = { headers: new AxiosHeaders({ 'X-API-Key': apiKey }) }
		request.mockRejectedValue(
			new AxiosError('Too many requests', undefined, config, undefined, {
				config,
				headers: { 'retry-after': '3' },
				status: 429,
				statusText: 'Too many requests',
				data: {},
			}),
		)

		const error = await service.getDownloadStatus(receipt.id).catch((cause) => cause)
		expect(error).toBeInstanceOf(FlashDataYouTubeDownloaderHttpError)
		expect(error).toMatchObject({ operation: 'status', statusCode: 429, retryAfterMs: 3000 })
		expect(error).not.toHaveProperty('config')
	})
})
