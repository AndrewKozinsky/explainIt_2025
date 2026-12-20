import { Module } from '@nestjs/common'
import { APP_FILTER } from '@nestjs/core'
import { CqrsModule } from '@nestjs/cqrs'
import { ScheduleModule } from '@nestjs/schedule'
import { AiDialogueModule } from 'routes/aiDialogue/aiDialogue.module'
import { AiDialogueScenarioArticleModule } from 'routes/aiDialogueScenarioArticle/aiDialogueScenarioArticle.module'
import { AiDialogueScenarioGroupModule } from 'routes/aiDialogueScenarioGroup/aiDialogueScenarioGroup.module'
import { AuthModule } from 'routes/auth/auth.module'
import { BookModule } from 'routes/book/book.module'
import { BookChapterModule } from 'routes/bookChapter/bookChapter.module'
import { DbModule } from 'routes/db/db.module'
import { ExercisesModule } from 'routes/exercises/exercises.module'
import { LanguageModule } from 'routes/language/language.module'
import { LessonsModule } from 'routes/lessons/lessons.module'
import { SentenceChatModule } from 'routes/sentenceChat/sentenceChat.module'
import { TranslateRouteModule } from 'routes/translate/translate.module'
import { UniversalPhraseModule } from 'routes/universalPhrase/universalPhrase.module'
import { UniversalPhraseAudioModule } from 'routes/universalPhraseAudio/universalPhraseAudio.module'
import { UniversalPhraseTranscriptionModule } from 'routes/universalPhraseTranscription/universalPhraseTranscription.module'
import { UniversalPhraseTranslationModule } from 'routes/universalPhraseTranslation/universalPhraseTranslation.module'
import { UserModule } from 'routes/user/user.module'
import { VideoModule } from 'routes/video/video.module'
import { YoutubeRouteModule } from 'routes/youtube/youtube.module'
import { BillingModule } from 'features/billing/billing.module'
import { DailyBalanceRefillModule } from 'features/billing/dailyBalanceRefill.module'
import { CloudflareS3Module } from 'infrastructure/cloudflareS3/cloudflareS3.module'
import { CloudRuS3Module } from 'infrastructure/cloudRuS3/cloudRuS3.module'
import { DeepgramSttModule } from 'infrastructure/deepgramStt/deepgramStt.module'
import { DeepSeekModule } from 'infrastructure/deepSeek/deepSeek.module'
import { EmailAdapterModule } from 'infrastructure/emailAdapter/email-adapter.module'
import { GlobalExceptionFilter } from 'infrastructure/exceptions/global-exception.filter'
import { GoogleGeminiModule } from 'infrastructure/googleGemini/googleGemini.module'
import { GoogleTtsModule } from 'infrastructure/googleTts/googleTts.module'
import { HashAdapterModule } from 'infrastructure/hashAdapter/hash-adapter.module'
import { MainConfigModule } from 'infrastructure/mainConfig/mainConfig.module'
import { MimoModule } from 'infrastructure/mimo/mimo.module'
import { OpenAIModule } from 'infrastructure/openAI/openAI.module'
import { PosthogModule } from 'infrastructure/posthog/posthog.module'
import { QueuesModule } from 'infrastructure/queues/queues.module'
import { RedisModule } from 'infrastructure/redis/redis.module'
import { SonioxSttModule } from 'infrastructure/sonioxStt/sonioxStt.module'
import { StartServerTasksRunner } from 'infrastructure/StartServerTasksRunner'
import { SubtitlesModule } from 'infrastructure/subtitles/subtitles.module'
import { TelegramModule } from 'infrastructure/telegram/telegram.module'
import { YandexCloudS3Module } from 'infrastructure/yandexCloudS3/yandexCloudS3.module'
import { YoutubeModule } from 'infrastructure/youtube/youtube.module'
import { ZaiModule } from 'infrastructure/zai/zai.module'

@Module({
	imports: [
		ScheduleModule.forRoot(),
		CqrsModule,
		HashAdapterModule,
		MainConfigModule,
		EmailAdapterModule,
		AuthModule,
		UserModule,
		TelegramModule,
		PosthogModule,
		OpenAIModule,
		DeepSeekModule,
		ZaiModule,
		MimoModule,
		DeepgramSttModule,
		SonioxSttModule,
		SubtitlesModule,
		GoogleGeminiModule,
		GoogleTtsModule,
		CloudRuS3Module,
		CloudflareS3Module,
		YandexCloudS3Module,
		DbModule,
		RedisModule,
		QueuesModule,
		BillingModule,
		DailyBalanceRefillModule,
		AiDialogueScenarioArticleModule,
		AiDialogueScenarioGroupModule,
		AiDialogueModule,
		BookModule,
		BookChapterModule,
		VideoModule,
		YoutubeModule,
		YoutubeRouteModule,
		TranslateRouteModule,
		SentenceChatModule,
		UniversalPhraseModule,
		UniversalPhraseTranscriptionModule,
		UniversalPhraseTranslationModule,
		UniversalPhraseAudioModule,
		LessonsModule,
		ExercisesModule,
		LanguageModule,
	],
	providers: [StartServerTasksRunner, { provide: APP_FILTER, useClass: GlobalExceptionFilter }],
})
export class AppModule {}
