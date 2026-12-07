import { mkdir, rm, stat } from 'fs/promises'
import { join } from 'path'
import { Injectable, Logger } from '@nestjs/common'
import { CommandBus } from '@nestjs/cqrs'
import { DelayedError, Job, UnrecoverableError } from 'bullmq'
import { VideoRepository } from 'repo/video/video.repository'
import { Language } from 'utils/languages'
import { UpdateVideoCommand } from 'features/video/UpdateVideo.command'
import { DeepgramSttService } from 'infrastructure/deepgramStt/deepgramStt.service'
import { CustomError } from 'infrastructure/exceptions/customErrors'
import { errorMessage } from 'infrastructure/exceptions/errorMessage'
import { ErrorStatusCode } from 'infrastructure/exceptions/errorStatusCode'
import {
	FlashDataYouTubeDownloaderHttpError,
	FlashDataYouTubeDownloaderService,
} from 'infrastructure/flashdataYouTubeDownloader/flashdataYouTubeDownloader.service'
import { FlashDataYouTubeDownloaderStorageService } from 'infrastructure/flashdataYouTubeDownloader/flashdataYouTubeDownloaderStorage.service'
import { LlmAdapterService } from 'infrastructure/llmProviderAdapter/LlmAdapter.service'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import {
	SubtitlesGenerationJobData,
	SubtitlesGenerationJobResult,
} from 'infrastructure/queues/subtitlesGeneration.types'
import { SubtitlesService } from 'infrastructure/subtitles/SubtitlesService'
import { SubtitlesStatus } from 'prisma/generated/client'
import { analyzeVideoMetadata } from '../shared/analyzeVideoMetadata'
import { extractMonoWav16k, probeDurationSec } from '../shared/ffmpeg.utils'
import { classifyError } from '../utils/classifyError'
import { saveStreamToFile } from '../utils/saveStreamToFile'

// ─── Types ────────────────────────────────────────────────────────────────────

type YoutubeVideoState = {
	youtubeVideoId: string
	languageCode: Language
	status: SubtitlesStatus
}

type YoutubeSubtitlesJob = Job<SubtitlesGenerationJobData, SubtitlesGenerationJobResult>

const flashDataPollIntervalMs = 5_000
const flashDataRetryIntervalMs = 30_000
const flashDataDownloadTimeoutMs = 30 * 60_000

/**
 * YouTube subtitles generation flow:
 *   1. Download the audio track, transcribe via Deepgram, and convert utterances → SRT.
 *   2. Persist the resulting SRT to the database.
 *   3. Analyze the subtitles via LLM and save video metadata.
 *
 * Tmp artifacts from the Deepgram path are always cleaned up in a finally block.
 */
@Injectable()
export class YoutubeSubtitlesStrategy {
	private readonly logger = new Logger(YoutubeSubtitlesStrategy.name)

	constructor(
		private readonly videoRepository: VideoRepository,
		private readonly downloader: FlashDataYouTubeDownloaderService,
		private readonly downloadStorage: FlashDataYouTubeDownloaderStorageService,
		private readonly deepgramSttService: DeepgramSttService,
		private readonly subtitlesService: SubtitlesService,
		private readonly mainConfig: MainConfigService,
		private readonly commandBus: CommandBus,
		private readonly llmAdapter: LlmAdapterService,
	) {}

	async process(job: YoutubeSubtitlesJob, token?: string): Promise<SubtitlesGenerationJobResult> {
		const { videoId } = job.data
		const downloadId = job.id
		if (!downloadId) throw new UnrecoverableError('YouTube subtitles job requires an ID')

		let videoExists = false
		let deferred = false
		let checkingDownload = false
		let srt: string

		try {
			const state = await this.validateYoutubeVideoState(videoId)
			videoExists = true
			if (state.status === SubtitlesStatus.done) return { videoId, status: 'done' }
			if (state.status !== SubtitlesStatus.processing) {
				await this.videoRepository.setSubtitlesStatus(videoId, SubtitlesStatus.processing, { errorCode: null })
			}

			checkingDownload = true
			await this.waitForFlashDataAudio(job, downloadId, state.youtubeVideoId, token)
			checkingDownload = false
			srt = await this.transcribeViaDeepgram(videoId, state, downloadId)
			await this.saveVideoSubtitles(videoId, srt)
		} catch (err) {
			if (err instanceof DelayedError) {
				deferred = true
				throw err
			}

			const message = err instanceof Error ? err.message : String(err)
			const errorCode = checkingDownload
				? errorMessage.youtube.audioDownloadFailed.code
				: err instanceof CustomError
					? err.errorMessage.code
					: classifyError(message)
			this.logger.error(`YouTube subtitles job ${downloadId} for video ${videoId} failed: ${message}`, err)

			if (videoExists) {
				await this.videoRepository.setSubtitlesStatus(videoId, SubtitlesStatus.failed, { errorCode })
			}
			// A terminal attempt releases the audio, so an automatic retry cannot reuse it.
			if (job.data.flashdataAudio) throw new UnrecoverableError(message)
			throw err
		} finally {
			if (!deferred && job.data.flashdataAudio) {
				await this.downloadStorage.deleteFiles(downloadId).catch((error: unknown) => {
					const message = error instanceof Error ? error.message : String(error)
					this.logger.warn(`Could not delete FlashData files for job ${downloadId}: ${message}`)
				})
			}
		}

		await this.analyzeAndSaveMetadata(videoId, srt)
		this.logger.log(`Finished YouTube subtitles job ${downloadId} for video ${videoId}`)
		return { videoId, status: 'done' }
	}

	// ─── Step 0: State validation ────────────────────────────────────────────

	private async validateYoutubeVideoState(videoId: number): Promise<YoutubeVideoState> {
		const state = await this.videoRepository.getSubtitlesState(videoId)

		if (!state) throw new Error('Video not found')
		if (!state.youtubeVideoId) throw new Error('Video has no youtube_video_id')
		if (!state.languageCode) throw new Error('Video has no language code')

		return {
			youtubeVideoId: state.youtubeVideoId,
			languageCode: state.languageCode as Language,
			status: state.status,
		}
	}

	private async waitForFlashDataAudio(
		job: YoutubeSubtitlesJob,
		downloadId: string,
		youtubeVideoId: string,
		token?: string,
	): Promise<void> {
		const download = job.data.flashdataAudio
		const startedAt = download?.startedAt ?? Date.now()
		if (Date.now() - startedAt >= flashDataDownloadTimeoutMs) {
			throw new Error('FlashData audio download timed out')
		}
		if (download?.phase === 'submitting') {
			throw new Error(
				'FlashData audio submission may have succeeded. Check the FlashData job history before retrying.',
			)
		}
		if (download?.phase !== 'submitted') {
			// Persist before the POST so a stalled worker cannot submit a second billable download.
			await job.updateData({ ...job.data, flashdataAudio: { phase: 'submitting', startedAt } })
			let flashDataJobId: string
			try {
				flashDataJobId = await this.downloader.startAudioDownload(youtubeVideoId, downloadId)
			} catch (err) {
				if (!(err instanceof FlashDataYouTubeDownloaderHttpError) || err.statusCode !== 429) throw err
				await job.updateData({ ...job.data, flashdataAudio: { phase: 'readyToSubmit', startedAt } })
				return this.deferFlashDataPoll(job, startedAt, err.retryAfterMs ?? flashDataRetryIntervalMs, token)
			}
			await job.updateData({
				...job.data,
				flashdataAudio: { phase: 'submitted', startedAt, jobId: flashDataJobId },
			})
			return this.deferFlashDataPoll(job, startedAt, flashDataPollIntervalMs, token)
		}

		let status
		try {
			status = await this.downloader.getDownloadStatus(download.jobId)
		} catch (err) {
			if (
				err instanceof FlashDataYouTubeDownloaderHttpError &&
				(err.statusCode === undefined ||
					err.statusCode === 429 ||
					err.statusCode >= 500 ||
					(err.operation === 'result' && err.statusCode === 409))
			) {
				return this.deferFlashDataPoll(job, startedAt, err.retryAfterMs ?? flashDataRetryIntervalMs, token)
			}
			throw err
		}
		if (status.status === 'pending' || status.status === 'processing') {
			return this.deferFlashDataPoll(job, startedAt, status.retryAfterMs ?? flashDataPollIntervalMs, token)
		}
		if (status.status !== 'completed' || status.file.format !== 'm4a') {
			throw new Error(`FlashData job ${download.jobId} did not deliver YouTube audio`)
		}
	}

	private async deferFlashDataPoll(
		job: YoutubeSubtitlesJob,
		startedAt: number,
		delayMs: number,
		token?: string,
	): Promise<never> {
		const nextPollAt = Math.min(Date.now() + Math.max(1_000, delayMs), startedAt + flashDataDownloadTimeoutMs)
		await job.moveToDelayed(nextPollAt, token)
		throw new DelayedError()
	}

	// ─── Step 1: Deepgram transcription ─── ──────────────────────────────────

	/**
	 * Download YouTube audio, transcribe via Deepgram, and convert utterances to SRT.
	 * Tmp artifacts are cleaned up on both success and failure.
	 */
	private async transcribeViaDeepgram(videoId: number, state: YoutubeVideoState, jobId: string): Promise<string> {
		const { tmpDir } = this.mainConfig.get().generateSubtitles
		const jobTmpDir = join(tmpDir, `video-youtube-${videoId}-${jobId}`)

		try {
			await mkdir(jobTmpDir, { recursive: true })
			const audioPath = join(jobTmpDir, 'audio.wav')

			await this.downloadAndConvertAudio(jobTmpDir, jobId)

			this.logger.log(`Job ${jobId}: sending audio to Deepgram`)
			const result = await this.deepgramSttService.transcribe({
				audioUrlOrStream: audioPath,
				languageCode: state.languageCode,
				contentType: 'audio/wav',
			})

			if (result.utterances.length === 0) {
				throw new Error(
					'Deepgram returned no transcribed content ' +
						`(duration=${result.durationSec}s, language=${state.languageCode}). ` +
						'Audio may be silent, in a different language, or corrupted.',
				)
			}

			const srt = this.subtitlesService.utterancesToSrt(result.utterances)
			this.logger.log(`Job ${jobId}: built SRT with ${result.utterances.length} utterance(s)`)

			return srt
		} finally {
			await rm(jobTmpDir, { recursive: true, force: true }).catch((cleanupErr) => {
				this.logger.warn(`Failed to cleanup tmp dir ${jobTmpDir}: ${cleanupErr?.message ?? cleanupErr}`)
			})
		}
	}

	/**
	 * Download YouTube audio stream, save to disk, validate, and convert to
	 * mono 16kHz WAV. Validates both the raw audio and the converted WAV.
	 */
	private async downloadAndConvertAudio(tmpDir: string, jobId: string): Promise<void> {
		const rawAudioPath = join(tmpDir, 'raw_audio.m4a')
		const audioPath = join(tmpDir, 'audio.wav')

		// Download
		this.logger.log(`Job ${jobId}: downloading YouTube audio`)
		try {
			const audioStream = await this.downloadStorage.openFile(jobId, 'm4a')
			await saveStreamToFile(audioStream, rawAudioPath)
		} catch (err) {
			const message = err instanceof Error ? err.message : String(err)
			this.logger.error(`Failed to read FlashData audio for job ${jobId}: ${message}`)
			throw new CustomError(errorMessage.youtube.audioDownloadFailed, ErrorStatusCode.InternalServerError_500)
		}

		// Validate raw audio
		const rawStat = await stat(rawAudioPath)
		this.logger.log(`Job ${jobId}: raw audio saved (${(rawStat.size / 1024).toFixed(0)} KB)`)

		const rawDuration = await probeDurationSec(rawAudioPath).catch(() => null)
		if (rawDuration === null || rawDuration <= 0) {
			throw new Error(
				`Downloaded audio file has no detectable audio stream (size=${(rawStat.size / 1024).toFixed(0)} KB). ` +
					'The YouTube video may be silent, music-only, or region-restricted.',
			)
		}
		this.logger.log(`Job ${jobId}: raw audio duration=${rawDuration.toFixed(1)}s`)

		// Convert to mono 16kHz WAV
		this.logger.log(`Job ${jobId}: converting audio to 16kHz mono WAV`)
		await extractMonoWav16k(rawAudioPath, audioPath)

		// Validate WAV
		const wavStat = await stat(audioPath)
		const wavDuration = await probeDurationSec(audioPath).catch(() => null)
		this.logger.log(
			`Job ${jobId}: WAV ready (${(wavStat.size / 1024).toFixed(0)} KB, ` +
				`duration=${wavDuration?.toFixed(1) ?? '?'}s)`,
		)

		if (wavDuration === null || wavDuration <= 0) {
			throw new Error(
				'Converted WAV file has no detectable audio stream. ' +
					`Raw audio duration was ${rawDuration?.toFixed(1) ?? '?'}s. ffmpeg may have failed silently.`,
			)
		}
	}

	// ─── Shared: persist subtitles ───────────────────────────────────────────

	/**
	 * Save subtitles content to the video via {@link UpdateVideoCommand}.
	 */
	private async saveVideoSubtitles(videoId: number, content: string): Promise<void> {
		await this.commandBus.execute(
			new UpdateVideoCommand(undefined, {
				id: videoId,
				originalContent: content,
				subtitlesSource: 'llm',
				subtitlesStatus: 'done',
			}),
		)
	}

	// ─── Metadata analysis ─────────────────────────────────────────────────

	/**
	 * Analyze subtitle text via LLM and persist the resulting metadata
	 * (proficiency level, topic, learnability score, summary).
	 *
	 * Failures are caught and logged — they never fail the parent job.
	 */
	private async analyzeAndSaveMetadata(videoId: number, srtContent: string): Promise<void> {
		try {
			const metadata = await analyzeVideoMetadata(this.llmAdapter, srtContent, this.subtitlesService)
			if (!metadata) return

			await this.commandBus.execute(
				new UpdateVideoCommand(undefined, {
					id: videoId,
					proficiencyLevel: metadata.proficiencyLevel,
					topic: metadata.topic,
					learnabilityScore: metadata.learnabilityScore,
					languageCode: metadata.language,
				}),
			)

			this.logger.log(
				`Metadata saved for video ${videoId}: ` +
					`level=${metadata.proficiencyLevel}, topic=${metadata.topic}, ` +
					`learnability=${metadata.learnabilityScore}`,
			)
		} catch (err) {
			const message = err instanceof Error ? err.message : String(err)
			this.logger.warn(`Metadata analysis failed for video ${videoId}: ${message}`)
		}
	}
}
