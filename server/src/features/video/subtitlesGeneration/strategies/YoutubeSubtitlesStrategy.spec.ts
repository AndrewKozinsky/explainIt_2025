jest.mock('@nestjs/common', () => ({
	Injectable: () => (target: unknown) => target,
	Logger: class {
		log = jest.fn()
		warn = jest.fn()
		error = jest.fn()
	},
}))
jest.mock('@nestjs/cqrs', () => ({ CommandBus: class {} }))
jest.mock('repo/video/video.repository', () => ({ VideoRepository: class {} }))
jest.mock('features/video/UpdateVideo.command', () => ({
	UpdateVideoCommand: class {
		constructor(
			readonly userId: unknown,
			readonly input: unknown,
		) {}
	},
}))
jest.mock('infrastructure/deepgramStt/deepgramStt.service', () => ({ DeepgramSttService: class {} }))
jest.mock('infrastructure/llmProviderAdapter/LlmAdapter.service', () => ({ LlmAdapterService: class {} }))
jest.mock('infrastructure/mainConfig/mainConfig.service', () => ({ MainConfigService: class {} }))
jest.mock('infrastructure/flashdataYouTubeDownloader/flashdataYouTubeDownloaderStorage.service', () => ({
	FlashDataYouTubeDownloaderStorageService: class {},
}))
jest.mock('infrastructure/subtitles/SubtitlesService', () => ({ SubtitlesService: class {} }))
jest.mock('prisma/generated/client', () => ({
	SubtitlesStatus: { pending: 'pending', processing: 'processing', done: 'done', failed: 'failed' },
}))
jest.mock('../shared/analyzeVideoMetadata', () => ({ analyzeVideoMetadata: jest.fn() }))
jest.mock('../shared/ffmpeg.utils', () => ({ probeDurationSec: jest.fn(), extractMonoWav16k: jest.fn() }))

import { access, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
import { DelayedError, Job, UnrecoverableError } from 'bullmq'
import { FlashDataYouTubeDownloaderHttpError } from 'infrastructure/flashdataYouTubeDownloader/flashdataYouTubeDownloader.service'
import {
	SubtitlesGenerationJobData,
	SubtitlesGenerationJobResult,
} from 'infrastructure/queues/subtitlesGeneration.types'
import { analyzeVideoMetadata } from '../shared/analyzeVideoMetadata'
import { extractMonoWav16k, probeDurationSec } from '../shared/ffmpeg.utils'
import { YoutubeSubtitlesStrategy } from './YoutubeSubtitlesStrategy'

const videoId = 123
const youtubeVideoId = '6gTda-OvE9c'
const queueJobId = 'video-youtube-123-456'
const flashDataJobId = 'job_audio'
const completed = {
	status: 'completed',
	file: { url: 's3://temporary-youtube-media/audio.m4a', sizeBytes: 5, format: 'm4a' },
}

describe(YoutubeSubtitlesStrategy.name, () => {
	let tempDir: string

	beforeEach(async () => {
		tempDir = await mkdtemp(join(tmpdir(), 'youtube-subtitles-test-'))
		jest.mocked(probeDurationSec).mockResolvedValue(60)
		jest.mocked(extractMonoWav16k).mockImplementation(async (_input, output) => writeFile(output, 'audio'))
	})

	afterEach(async () => {
		jest.clearAllMocks()
		await rm(tempDir, { recursive: true, force: true })
	})

	function setup(flashdataAudio?: SubtitlesGenerationJobData['flashdataAudio']) {
		const repository = {
			getSubtitlesState: jest.fn().mockResolvedValue({ youtubeVideoId, languageCode: 'en', status: 'pending' }),
			setSubtitlesStatus: jest.fn().mockResolvedValue(undefined),
		}
		const downloader = {
			startAudioDownload: jest.fn().mockResolvedValue(flashDataJobId),
			getDownloadStatus: jest.fn().mockResolvedValue(completed),
		}
		const storage = {
			openFile: jest.fn().mockImplementation(async () => Readable.from('audio')),
			deleteFiles: jest.fn().mockResolvedValue(undefined),
		}
		const deepgram = { transcribe: jest.fn().mockResolvedValue({ utterances: [{}] }) }
		const subtitles = { utterancesToSrt: jest.fn().mockReturnValue('srt contents') }
		const config = { get: () => ({ generateSubtitles: { tmpDir: tempDir } }) }
		const commandBus = { execute: jest.fn().mockResolvedValue(undefined) }
		const dependencies = [repository, downloader, storage, deepgram, subtitles, config, commandBus, {}]
		const strategy = new YoutubeSubtitlesStrategy(
			...(dependencies as unknown as ConstructorParameters<typeof YoutubeSubtitlesStrategy>),
		)
		const queueJob = {
			id: queueJobId,
			data: { videoId, source: 'youTube', flashdataAudio } as SubtitlesGenerationJobData,
			updateData: jest.fn(async (data: SubtitlesGenerationJobData) => {
				queueJob.data = data
			}),
			moveToDelayed: jest.fn().mockResolvedValue(undefined),
		}
		const process = () =>
			strategy.process(
				queueJob as unknown as Job<SubtitlesGenerationJobData, SubtitlesGenerationJobResult>,
				'lock',
			)

		return { process, queueJob, repository, downloader, storage, deepgram, commandBus }
	}

	it('submits once, resumes the same download, and removes the audio before metadata analysis', async () => {
		const { process, queueJob, repository, downloader, storage, deepgram, commandBus } = setup()

		await expect(process()).rejects.toBeInstanceOf(DelayedError)
		expect(queueJob.updateData).toHaveBeenNthCalledWith(
			1,
			expect.objectContaining({ flashdataAudio: { phase: 'submitting', startedAt: expect.any(Number) } }),
		)
		expect(queueJob.data.flashdataAudio).toMatchObject({ phase: 'submitted', jobId: flashDataJobId })
		expect(queueJob.moveToDelayed).toHaveBeenCalledWith(expect.any(Number), 'lock')

		downloader.getDownloadStatus.mockResolvedValueOnce({ status: 'processing', retryAfterMs: 2000 })
		await expect(process()).rejects.toBeInstanceOf(DelayedError)
		expect(storage.deleteFiles).not.toHaveBeenCalled()
		expect(repository.setSubtitlesStatus).not.toHaveBeenCalledWith(videoId, 'failed', expect.anything())

		await expect(process()).resolves.toEqual({ videoId, status: 'done' })
		expect(downloader.startAudioDownload).toHaveBeenCalledTimes(1)
		expect(downloader.startAudioDownload).toHaveBeenCalledWith(youtubeVideoId, queueJobId)
		expect(downloader.getDownloadStatus.mock.calls).toEqual([[flashDataJobId], [flashDataJobId]])
		expect(storage.openFile).toHaveBeenCalledWith(queueJobId, 'm4a')
		expect(deepgram.transcribe).toHaveBeenCalledWith(
			expect.objectContaining({ audioUrlOrStream: expect.stringMatching(/audio\.wav$/), languageCode: 'en' }),
		)
		expect(commandBus.execute).toHaveBeenCalledWith(
			expect.objectContaining({
				input: expect.objectContaining({ originalContent: 'srt contents', subtitlesStatus: 'done' }),
			}),
		)
		expect(storage.deleteFiles).toHaveBeenCalledWith(queueJobId)
		expect(storage.deleteFiles.mock.invocationCallOrder[0]).toBeLessThan(
			jest.mocked(analyzeVideoMetadata).mock.invocationCallOrder[0],
		)
		await expect(access(join(tempDir, `video-youtube-${videoId}-${queueJobId}`))).rejects.toMatchObject({
			code: 'ENOENT',
		})
	})

	it('cleans up a FlashData job that failed without delivering audio', async () => {
		const { process, repository, downloader, storage } = setup({
			phase: 'submitted',
			startedAt: Date.now(),
			jobId: flashDataJobId,
		})
		downloader.getDownloadStatus.mockResolvedValue({ status: 'failed' })

		await expect(process()).rejects.toBeInstanceOf(UnrecoverableError)
		expect(repository.setSubtitlesStatus).toHaveBeenCalledWith(videoId, 'failed', {
			errorCode: 'YOUTUBE_AUDIO_DOWNLOAD_FAILED',
		})
		expect(storage.deleteFiles).toHaveBeenCalledWith(queueJobId)
		expect(storage.openFile).not.toHaveBeenCalled()
	})

	it('cleans up local and remote files after a transcription error', async () => {
		const { process, repository, downloader, storage, deepgram } = setup({
			phase: 'submitted',
			startedAt: Date.now(),
			jobId: flashDataJobId,
		})
		deepgram.transcribe.mockRejectedValue(new Error('Deepgram failure'))

		await expect(process()).rejects.toBeInstanceOf(UnrecoverableError)
		expect(repository.setSubtitlesStatus).toHaveBeenCalledWith(videoId, 'failed', {
			errorCode: 'VIDEO_SUBTITLES_ASR_FAILED',
		})
		expect(storage.deleteFiles).toHaveBeenCalledWith(queueJobId)
		expect(downloader.startAudioDownload).not.toHaveBeenCalled()
		await expect(access(join(tempDir, `video-youtube-${videoId}-${queueJobId}`))).rejects.toMatchObject({
			code: 'ENOENT',
		})
	})

	it('does not resubmit a job left in an ambiguous submission state after a restart', async () => {
		const { process, downloader, storage } = setup({ phase: 'submitting', startedAt: Date.now() })

		await expect(process()).rejects.toThrow('Check the FlashData job history')
		expect(downloader.startAudioDownload).not.toHaveBeenCalled()
		expect(storage.deleteFiles).toHaveBeenCalledWith(queueJobId)
	})

	it('defers a throttled status check without discarding its job ID or audio', async () => {
		const { process, queueJob, downloader, storage } = setup({
			phase: 'submitted',
			startedAt: Date.now(),
			jobId: flashDataJobId,
		})
		downloader.getDownloadStatus.mockRejectedValue(new FlashDataYouTubeDownloaderHttpError('status', 429, 3000))

		await expect(process()).rejects.toBeInstanceOf(DelayedError)
		expect(queueJob.data.flashdataAudio).toMatchObject({ phase: 'submitted', jobId: flashDataJobId })
		expect(queueJob.moveToDelayed).toHaveBeenCalledTimes(1)
		expect(downloader.startAudioDownload).not.toHaveBeenCalled()
		expect(storage.deleteFiles).not.toHaveBeenCalled()
	})
})
