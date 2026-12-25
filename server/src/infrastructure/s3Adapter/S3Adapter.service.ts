import { createWriteStream } from 'node:fs'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import {
	DeleteObjectCommand,
	GetObjectCommand,
	ListObjectsV2Command,
	PutObjectCommand,
	S3Client,
} from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import type { Region } from 'types/region'
import { getPublicFileUrl } from './publicFileUrl'
import type { OnModuleDestroy } from '@nestjs/common'
import type { ReadableStream } from 'node:stream/web'

const maxReadBytes = 32 * 1024 * 1024

async function readBody(body: AsyncIterable<Uint8Array>): Promise<Buffer> {
	const chunks: Buffer[] = []

	let size = 0

	for await (const chunk of body) {
		size += chunk.length
		if (size > maxReadBytes) {
			throw new Error('S3 image is too large')
		}

		chunks.push(Buffer.from(chunk))
	}

	return Buffer.concat(chunks)
}

/** Окно, внутри которого getFileUrl возвращает одну и ту же ссылку на файл. */
export const signedFileUrlWindowSeconds = 6 * 60 * 60

/**
 * Окно подписи, в которое попадает момент now: подпись ставится на начало окна и действует два окна.
 * @param windowSeconds Длина окна в секундах.
 * @param now Момент запроса в миллисекундах.
 */
export function getSignedFileUrlWindow(windowSeconds = signedFileUrlWindowSeconds, now = Date.now()) {
	const windowMs = windowSeconds * 1000
	const signingDate = new Date(Math.floor(now / windowMs) * windowMs)
	const expiresInSeconds = windowSeconds * 2

	return { signingDate, expiresInSeconds }
}

export abstract class S3AdapterService implements OnModuleDestroy {
	protected constructor(
		readonly s3: S3Client,
		private readonly bucket: string,
		readonly region: Region,
	) {}

	onModuleDestroy() {
		this.s3.destroy()
	}

	/** Stream large videos to disk without buffering them in memory. */
	async downloadToFile(key: string, destPath: string): Promise<void> {
		const { Body } = await this.s3.send(new GetObjectCommand({ Bucket: this.bucket, Key: key }))
		if (!(Body instanceof Readable)) throw new Error(`Missing readable body for S3 object ${key}`)
		await pipeline(Body, createWriteStream(destPath))
	}

	/**
	 * Generates a temporary upload permission to S3.
	 * A browser can use this URL to upload a file to S3.
	 * @param fileUrl — file name
	 * @param mimeType — mime type
	 */
	async createUploadUrl(fileUrl: string, mimeType: string) {
		const command = new PutObjectCommand({
			Bucket: this.bucket,
			Key: fileUrl,
			ContentType: mimeType,
		})

		return getSignedUrl(this.s3, command, {
			expiresIn: 60 * 5, // 5 minutes
		})
	}

	/**
	 * Подписывает GET-ссылку на файл, одинаковую для всех запросов внутри окна signedFileUrlWindowSeconds,
	 * чтобы повторный ответ API не заставлял браузер скачивать тот же файл заново. Время подписи округляется
	 * вниз до начала окна, ссылка живёт два окна (не меньше 6 часов от любого момента), а ответ S3 получает
	 * Cache-Control на тот же срок. Замена файла становится видна не позже, чем начнётся следующее окно.
	 * @param key Ключ объекта в S3.
	 */
	async getFileUrl(key: string) {
		const { signingDate, expiresInSeconds } = getSignedFileUrlWindow()

		return getSignedUrl(
			this.s3,
			new GetObjectCommand({
				Bucket: this.bucket,
				Key: key,
				ResponseCacheControl: `private, max-age=${expiresInSeconds}`,
			}),
			{ signingDate, expiresIn: expiresInSeconds },
		)
	}

	async uploadFile(fileKey: string, body: Buffer, contentType: string, timeoutMs?: number): Promise<void> {
		const command = new PutObjectCommand({
			Bucket: this.bucket,
			Key: fileKey,
			Body: body,
			ContentType: contentType,
		})

		await this.s3.send(command, timeoutMs ? { abortSignal: AbortSignal.timeout(timeoutMs) } : {})
	}

	/** Reads a bounded original object for image validation and in-memory reference preparation. */
	async readFile(fileKey: string): Promise<Buffer> {
		const response = await this.s3.send(
			new GetObjectCommand({
				Bucket: this.bucket,
				Key: fileKey,
			}),
			{ abortSignal: AbortSignal.timeout(60_000) },
		)

		if (!response.Body || (response.ContentLength ?? 0) > maxReadBytes) {
			if (response.Body instanceof Readable) response.Body.destroy()
			throw new Error('S3 image missing or too large')
		}

		return readBody(response.Body as AsyncIterable<Uint8Array>)
	}

	async readPublicFile(fileKey: string): Promise<Buffer> {
		const response = await fetch(getPublicFileUrl(fileKey, this.region), {
			redirect: 'error',
			signal: AbortSignal.timeout(60_000),
		})
		if (!response.ok) {
			await response.body?.cancel()
			throw new Error(`Public S3 read failed with HTTP ${response.status}`)
		}

		if (!response.body || Number(response.headers.get('content-length')) > maxReadBytes) {
			await response.body?.cancel()
			throw new Error('S3 image missing or too large')
		}

		return readBody(Readable.fromWeb(response.body as ReadableStream<Uint8Array>))
	}

	/** Читает ограниченную страницу ключей и времени изменения; не загружает содержимое объектов. */
	async listFilesByPrefix(prefix: string, continuationToken?: string, maxKeys = 25) {
		return this.s3.send(
			new ListObjectsV2Command({
				Bucket: this.bucket,
				Prefix: prefix,
				ContinuationToken: continuationToken,
				MaxKeys: maxKeys,
			}),
			{ abortSignal: AbortSignal.timeout(10_000) },
		)
	}

	/** Удаляет объект по ключу; необязательный timeoutMs ограничивает ожидание фоновой очистки. */
	async deleteFile(fileKey: string, timeoutMs?: number): Promise<void> {
		const command = new DeleteObjectCommand({
			Bucket: this.bucket,
			Key: fileKey,
		})

		await this.s3.send(command, timeoutMs ? { abortSignal: AbortSignal.timeout(timeoutMs) } : {})
	}
}
