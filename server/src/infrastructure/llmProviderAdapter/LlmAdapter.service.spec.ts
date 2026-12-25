jest.mock('@nestjs/common', () => ({ Injectable: () => (target: unknown) => target }))
jest.mock('infrastructure/mainConfig/mainConfig.service', () => ({ MainConfigService: class {} }))
jest.mock('./ChatGptLlmProvider.service', () => ({ ChatGptLlmProvider: class {} }))
jest.mock('./GeminiLlmProvider.service', () => ({ GeminiLlmProvider: class {} }))
jest.mock('./DeepSeekLlmProvider.service', () => ({ DeepSeekLlmProvider: class {} }))
jest.mock('./ZaiLlmProvider.service', () => ({ ZaiLlmProvider: class {} }))
jest.mock('./MimoLlmProvider.service', () => ({ MimoLlmProvider: class {} }))

import { DeepSeekModels, OpenAIModels } from 'types/AIModels'
import { Region } from 'types/region'
import { LlmAdapterService } from './LlmAdapter.service'
import { createLlmProfiles } from './llmProfiles'
import type { LlmStreamInput } from './LlmProvider.interface'

const usage = { inputTokens: 10, cachedInputTokens: 3, outputTokens: 5 }
function provider() {
	return {
		generate: jest.fn().mockResolvedValue({ ...usage, content: 'ok' }),
		stream: jest.fn(async function* (input: LlmStreamInput) {
			yield 'ok'
			input.onUsage?.(usage)
		}),
	}
}

function harness(region: Region) {
	const openai = provider()
	const deepseek = provider()
	const adapter = new LlmAdapterService(
		provider() as never,
		openai as never,
		deepseek as never,
		provider() as never,
		provider() as never,
		{ get: () => ({ region }) } as never,
	)
	return { adapter, openai, deepseek }
}

it.each([
	['dialogueMessageCheck', OpenAIModels.Nano],
	['dictionaryWriter', OpenAIModels.Mini],
	['dictionaryDeepSections', OpenAIModels.Mini],
	['lessonGeneration', OpenAIModels.Mini],
	['exerciseTranslationCheck', OpenAIModels.Mini],
] as const)('routes %s and reports the selected model for billing', async (profile, intlModel) => {
	for (const region of [Region.Intl, Region.Ru]) {
		const { adapter, openai, deepseek } = harness(region)
		const model = region === Region.Intl ? intlModel : DeepSeekModels.Pro
		const active = region === Region.Intl ? openai : deepseek
		const inactive = region === Region.Intl ? deepseek : openai
		const input = { messages: [], responseFormat: 'json_object' as const, timeoutMs: 1200, lowPriority: true }
		const output = await adapter.generate({ ...input, profile })
		expect(active.generate).toHaveBeenCalledWith({ ...input, model, reasoningEffort: 'low' })
		expect(inactive.generate).not.toHaveBeenCalled()
		expect(output).toEqual({ ...usage, content: 'ok', model })
	}
})

it.each([Region.Intl, Region.Ru])('preserves shared models in %s', (region) => {
	const profiles = createLlmProfiles(region)
	expect(profiles.dialogueExam).toEqual({ model: DeepSeekModels.Pro })
	for (const profile of [
		profiles.dialogueTurn,
		profiles.dialogueSummary,
		profiles.dictionaryRouter,
		profiles.translatePhrase,
		profiles.translateSentence,
		profiles.phraseTranscription,
		profiles.videoMetadata,
		profiles.subtitleGrouping,
	])
		expect(profile).toEqual({ model: DeepSeekModels.Flash })
})

it.each([
	[Region.Intl, undefined, DeepSeekModels.Flash],
	[Region.Intl, OpenAIModels.Standard, OpenAIModels.Standard],
	[Region.Ru, OpenAIModels.Standard, DeepSeekModels.Flash],
] as const)('uses the actual streamed model for %s with request %s', async (region, requested, model) => {
	const { adapter, openai, deepseek } = harness(region)
	const onUsage = jest.fn()
	const chunks = []
	for await (const chunk of adapter.stream({ profile: 'sentenceChat', model: requested, messages: [], onUsage })) {
		chunks.push(chunk)
	}
	expect(chunks).toEqual(['ok'])
	const active = model === DeepSeekModels.Flash ? deepseek : openai
	expect(active.stream).toHaveBeenCalledWith(expect.objectContaining({ model }))
	expect(onUsage).toHaveBeenCalledWith({ ...usage, model })
})
