import { Readable } from 'node:stream'
import { DeleteObjectsCommand, GetObjectCommand, S3Client, paginateListObjectsV2 } from '@aws-sdk/client-s3'
import { Injectable } from '@nestjs/common'
import { getR2EnvironmentPrefix, isR2EnvironmentSegment } from 'infrastructure/cloudflareS3/r2EnvironmentPrefix'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { z } from 'zod'

const storageConfigSchema = z.object({
	bucketName: z.string().min(1),
	endpointUrl: z.url({ protocol: /^https$/ }),
	region: z.string().min(1),
	accessKeyId: z.string().min(1),
	secretAccessKey: z.string().min(1),
})

type DownloadDestination = z.infer<typeof storageConfigSchema> & { objectPrefix: string }

@Injectable()
export class FlashDataYouTubeDownloaderStorageService {
	private s3?: S3Client

	constructor(private readonly mainConfig: MainConfigService) {}

	getDestination(downloadId: string): DownloadDestination {
		if (!isR2EnvironmentSegment(downloadId)) throw new Error('Invalid YouTube download storage ID')

		const config = this.mainConfig.get()
		const storage = storageConfigSchema.safeParse(config.flashdataYouTubeDownloader.storage)
		if (!storage.success)
			throw new Error('Configure the FlashData temporary bucket using FLASHDATA_STORAGE variables')

		const environmentPrefix = getR2EnvironmentPrefix('youtube-downloads', config.mode)
		return { ...storage.data, objectPrefix: `${environmentPrefix}${downloadId}` }
	}

	async openFile(downloadId: string, format: 'm4a' | 'mp4'): Promise<Readable> {
		const destination = this.getDestination(downloadId)
		const s3 = this.getS3Client(destination)
		let fileKey: string | undefined

		for await (const keys of this.listFileKeys(s3, destination)) {
			for (const key of keys.filter((key) => key.endsWith(`.${format}`))) {
				if (fileKey) throw new Error('FlashData delivered multiple matching files for one YouTube download')
				fileKey = key
			}
		}
		if (!fileKey) throw new Error('FlashData YouTube file is missing from temporary storage')

		const { Body } = await s3.send(new GetObjectCommand({ Bucket: destination.bucketName, Key: fileKey }))
		if (!(Body instanceof Readable)) throw new Error('FlashData YouTube file has no readable body')

		return Body
	}

	/** Delete all objects for the task, including files left by an incomplete delivery. */
	async deleteFiles(downloadId: string): Promise<void> {
		const destination = this.getDestination(downloadId)
		const s3 = this.getS3Client(destination)

		for await (const keys of this.listFileKeys(s3, destination)) {
			if (!keys.length) continue

			const { Errors } = await s3.send(
				new DeleteObjectsCommand({
					Bucket: destination.bucketName,
					Delete: { Objects: keys.map((Key) => ({ Key })), Quiet: true },
				}),
				{ abortSignal: AbortSignal.timeout(30_000) },
			)
			if (Errors?.length) throw new Error('Could not delete all temporary YouTube files')
		}
	}

	private async *listFileKeys(s3: S3Client, destination: DownloadDestination) {
		const prefix = `${destination.objectPrefix}/`
		for await (const { Contents } of paginateListObjectsV2(
			{ client: s3 },
			{ Bucket: destination.bucketName, Prefix: prefix },
			{ abortSignal: AbortSignal.timeout(30_000) },
		)) {
			yield (Contents ?? []).flatMap(({ Key }) => (Key?.startsWith(prefix) ? [Key] : []))
		}
	}

	private getS3Client(destination: DownloadDestination): S3Client {
		this.s3 ??= new S3Client({
			endpoint: destination.endpointUrl,
			region: destination.region,
			credentials: { accessKeyId: destination.accessKeyId, secretAccessKey: destination.secretAccessKey },
			forcePathStyle: true,
		})
		return this.s3
	}
}
