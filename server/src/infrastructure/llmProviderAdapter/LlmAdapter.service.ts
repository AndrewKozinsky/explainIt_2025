import { Injectable } from '@nestjs/common'
import { AiModel, AIProviderName, getProviderFromModel } from 'types/AIModels'
import { withTimeout } from 'utils/withTimeout'
import { CustomError } from 'infrastructure/exceptions/customErrors'
import { errorMessage } from 'infrastructure/exceptions/errorMessage'
import { ErrorStatusCode } from 'infrastructure/exceptions/errorStatusCode'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { ChatGptLlmProvider } from './ChatGptLlmProvider.service'
import { DeepSeekLlmProvider } from './DeepSeekLlmProvider.service'
import { GeminiLlmProvider } from './GeminiLlmProvider.service'
import { createLlmProfiles, LlmProfiles } from './llmProfiles'
import { LlmGenerateInput, LlmGenerateOutput, LlmProvider, LlmStreamInput } from './LlmProvider.interface'
import { MimoLlmProvider } from './MimoLlmProvider.service'
import { ZaiLlmProvider } from './ZaiLlmProvider.service'
import type { LlmTokenUsage } from './llmTokenUsage'

export type LlmRequest = Omit<LlmGenerateInput, 'model' | 'reasoningEffort'> & {
	profile: Exclude<keyof LlmProfiles, 'sentenceChat'>
}

export type LlmStreamUsage = LlmTokenUsage & { model: AiModel }
type StreamRequest = Omit<LlmStreamInput, 'onUsage'> & {
	profile: 'sentenceChat'
	onUsage?: (usage: LlmStreamUsage | null) => void
}

@Injectable()
export class LlmAdapterService {
	/**
	 * Дефолтный таймаут синхронной генерации — намеренно очень большой.
	 *
	 * Фоновые задачи (например, генерация субтитров) могут идти долго, и клиент
	 * их не ждёт, поэтому по умолчанию запрос к LLM не должен обрываться.
	 * Там, где нужен жёсткий лимит (например, синхронный перевод фразы, который
	 * должен уложиться в proxy_read_timeout nginx) — передаётся явный timeoutMs.
	 */
	private static readonly GENERATE_TIMEOUT_MS = 60 * 60 * 1000 // 1 час

	private readonly profiles: LlmProfiles
	private readonly providerMap: Record<AIProviderName, LlmProvider>

	constructor(
		gemini: GeminiLlmProvider,
		chatGpt: ChatGptLlmProvider,
		deepSeek: DeepSeekLlmProvider,
		zai: ZaiLlmProvider,
		mimo: MimoLlmProvider,
		config: MainConfigService,
	) {
		this.profiles = createLlmProfiles(config.get().region)
		this.providerMap = {
			gemini,
			chatgpt: chatGpt,
			deepseek: deepSeek,
			zai,
			mimo,
		}
	}

	/** Возвращает ответ, токены и модель, которая на самом деле ответила (нужна для расчёта стоимости). */
	async generate({ profile, ...input }: LlmRequest): Promise<LlmGenerateOutput & { model: AiModel }> {
		const settings = this.profiles[profile]
		const { model } = settings
		const provider = getProviderFromModel(model)

		const output = await withTimeout(
			this.providerMap[provider].generate({ ...input, ...settings }),
			input.timeoutMs ?? LlmAdapterService.GENERATE_TIMEOUT_MS,
			() => new CustomError(errorMessage.llm.llmTimeout, ErrorStatusCode.GatewayTimeout_504),
		)

		return { ...output, model }
	}

	async *stream({ profile, model: requested, onUsage, ...input }: StreamRequest): AsyncGenerator<string, void, void> {
		const settings = this.profiles[profile]
		const model = settings.allowModelOverride && requested ? requested : settings.model
		const provider = getProviderFromModel(model)
		yield* this.providerMap[provider].stream({
			...input,
			model,
			onUsage: (usage) => onUsage?.(usage && { ...usage, model }),
		})
	}
}
