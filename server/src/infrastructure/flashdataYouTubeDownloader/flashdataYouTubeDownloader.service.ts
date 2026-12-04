import { Injectable } from '@nestjs/common'
import axios, { AxiosRequestConfig } from 'axios'
import { z } from 'zod'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'

const SUBMIT_URL = 'https://data.flashdata.dev/v1/queries'
const JOBS_URL = 'https://api.flashdata.dev/v2/jobs'
const DOWNLOAD_SOURCE = 'youtube_download'
const jobIdSchema = z.string().regex(/^job_[A-Za-z0-9_-]+$/)

const jobReceiptSchema = z.object({
	id: jobIdSchema,
	source: z.literal(DOWNLOAD_SOURCE),
})

const jobStatusSchema = z.object({
	job: jobReceiptSchema.extend({
		status: z.enum(['pending', 'processing', 'completed', 'failed']),
		result: z.unknown().optional(),
	}),
})

const mediaResultSchema = z.object({
	results: z
		.array(
			z.object({
				file_url: z.string().url(),
				file_size: z.number().int().positive(),
				output_format: z.enum(['m4a', 'mp4']),
			}),
		)
		.nonempty(),
})

export type FlashDataDownloadDestination = {
	bucketName: string
	objectPrefix: string
	region: string
	accessKeyId: string
	secretAccessKey: string
	endpointUrl?: string
	sessionToken?: string
}

export type FlashDataYouTubeDownloadStatus =
	| { status: 'pending' | 'processing'; retryAfterMs?: number }
	| { status: 'failed' }
	| { status: 'completed'; file: { url: string; sizeBytes: number; format: 'm4a' | 'mp4' } }

export class FlashDataYouTubeDownloaderHttpError extends Error {
	constructor(
		readonly operation: 'submit' | 'status' | 'result',
		readonly statusCode?: number,
		readonly retryAfterMs?: number,
	) {
		super(`FlashData YouTube ${operation} request failed${statusCode ? ` (HTTP ${statusCode})` : ''}`)
	}
}

@Injectable()
export class FlashDataYouTubeDownloaderService {
	constructor(private readonly mainConfig: MainConfigService) {}

	startAudioDownload(videoId: string, destination: FlashDataDownloadDestination): Promise<string> {
		return this.submit(videoId, destination, { download_type: 'audio', output_format: 'm4a' })
	}

	startVideoDownload(videoId: string, destination: FlashDataDownloadDestination): Promise<string> {
		return this.submit(videoId, destination, { download_type: 'audio_video', output_format: 'mp4' })
	}

	async getDownloadStatus(jobId: string): Promise<FlashDataYouTubeDownloadStatus> {
		const jobUrl = `${JOBS_URL}/${jobIdSchema.parse(jobId)}`

		const response = await this.request('status', {
			method: 'GET',
			url: jobUrl,
			headers: this.apiHeaders(),
		})

		const { job } = jobStatusSchema.parse(response.data)
		if (job.id !== jobId) throw new Error('FlashData returned a different YouTube download job ID')

		switch (job.status) {
			case 'pending':
			case 'processing':
				return { status: job.status, retryAfterMs: readRetryAfterMs(response.headers['retry-after']) }
			case 'failed':
				return { status: 'failed' }
			case 'completed': {
				const inlineResult = mediaResultSchema.safeParse(job.result)
				const result = inlineResult.success ? inlineResult.data : await this.fetchResult(jobUrl)
				const media = result.results[0]

				return {
					status: 'completed',
					file: { url: media.file_url, sizeBytes: media.file_size, format: media.output_format },
				}
			}
		}
	}

	private async submit(
		videoId: string,
		destination: FlashDataDownloadDestination,
		format:
			{ download_type: 'audio'; output_format: 'm4a' } | { download_type: 'audio_video'; output_format: 'mp4' },
	): Promise<string> {
		const response = await this.request('submit', {
			method: 'POST',
			url: SUBMIT_URL,
			headers: this.apiHeaders(),
			data: {
				source: DOWNLOAD_SOURCE,
				video_id: videoId,
				params: {
					...format,
					storage: {
						storage_type: destination.endpointUrl ? 's3_compatible' : 's3',
						storage_url: destination.bucketName,
						object_prefix: destination.objectPrefix,
						region: destination.region,
						access_key: destination.accessKeyId,
						secret_key: destination.secretAccessKey,
						endpoint_url: destination.endpointUrl,
						session_token: destination.sessionToken,
					},
				},
			},
		})
		return jobReceiptSchema.parse(response.data).id
	}

	private async fetchResult(jobUrl: string) {
		const response = await this.request('result', {
			method: 'GET',
			url: `${jobUrl}/results`,
			headers: this.apiHeaders(),
			validateStatus: (status) => status === 302,
		})

		const resultUrl = z.string().url().safeParse(response.headers.location)
		if (!resultUrl.success) throw new Error('FlashData result has no valid storage URL')

		const storageUrl = new URL(resultUrl.data)

		if (
			storageUrl.protocol !== 'https:' ||
			storageUrl.username ||
			storageUrl.password ||
			storageUrl.port ||
			!storageUrl.hostname.endsWith('.r2.cloudflarestorage.com')
		) {
			throw new Error('FlashData result must point to an HTTPS Cloudflare R2 URL')
		}

		// The signed result URL is accessed separately, without the FlashData API key.
		const result = await this.request('result', { method: 'GET', url: storageUrl.href })

		return mediaResultSchema.parse(result.data)
	}

	private apiHeaders() {
		return { 'X-API-Key': this.mainConfig.get().flashdataYouTubeDownloader.apiKey, Accept: 'application/json' }
	}

	private async request(operation: FlashDataYouTubeDownloaderHttpError['operation'], config: AxiosRequestConfig) {
		try {
			return await axios.request<unknown>({ timeout: 30_000, maxRedirects: 0, ...config })
		} catch (error) {
			// Axios may include credentials, storage settings and signed URLs in error.config.
			const response = axios.isAxiosError(error) ? error.response : undefined
			throw new FlashDataYouTubeDownloaderHttpError(
				operation,
				response?.status,
				readRetryAfterMs(response?.headers['retry-after']),
			)
		}
	}
}

function readRetryAfterMs(value: unknown): number | undefined {
	if (typeof value !== 'string' || !value.trim()) return undefined

	if (/^\d+$/.test(value)) {
		const delay = Number(value) * 1000
		return Number.isSafeInteger(delay) ? delay : undefined
	}

	const retryAt = Date.parse(value)

	return Number.isFinite(retryAt) ? Math.max(0, retryAt - Date.now()) : undefined
}
