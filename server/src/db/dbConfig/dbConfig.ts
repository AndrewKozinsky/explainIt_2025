import { languages } from 'utils/languages'
import { AI_DIALOGUE_MODES, AI_DIALOGUE_CEFR_LEVELS } from 'features/aiDialogue/aiDialogueLanguageLevel'
import { BdConfig } from './dbConfigType'

const languagesArr: string[] = Object.keys(languages)
const s3ProviderName = ['cloudRu'] // https://s3.cloud.ru/explain/videoDev/c8b0aead-b6c3-4621-89fe-8be460185b3f-2025-11-03 18-56-49.mp4

/**
 * Database structure.
 * With help of this structure, it is formed schema.prisma and class-validator set of decorators to check fields in DTO.
 */
export const bdConfig = {
	User: {
		dtoProps: {
			password: {
				type: 'string',
				minLength: 6,
				maxLength: 30,
				match: /[0-9A-Za-z!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/,
				matchErrorMessage:
					'Password must have min length is 6 and max length is 30 and contains letters, numbers and other symbols',
				description: 'User password',
				example: '$1Hn[595n8]T',
				required: false,
			},
			codeToGetUserDataFromOAuthProvider: {
				type: 'string',
				required: true,
			},
			avatarUrl: {
				type: 'string',
				required: true,
				description: 'URL of the selected avatar. Public for a preset and temporary for a custom photo.',
				example: 'https://storage.example.com/avatar.webp',
			},
			uploadedAvatarUrl: {
				type: 'string',
				required: false,
				description: 'Temporary URL of the saved custom photo, including when a preset is selected',
				example: 'https://storage.example.com/photo.webp',
			},
			avatarPresetId: {
				type: 'enum',
				enumName: 'AvatarPresetId',
				variants: ['male-1', 'female-1'],
				required: true,
				description: 'ID of a prepared avatar; null selects the saved custom photo',
				example: 'female-1',
			},
			avatarFile: {
				type: 'string',
				required: true,
				description: 'JPEG, PNG or WebP photo, up to 30 MiB and 80 million pixels; no animation',
				example: 'photo.jpg',
			},
		},
		dbFields: {
			id: {
				type: 'index',
				description: 'User ID',
				example: 1,
			},
			email: {
				type: 'email',
				unique: true,
				description: 'User-s email',
				example: 'user@example.com',
				required: true,
			},
			password: {
				type: 'string',
				description: 'Hashed user-s password',
				example: 'z151JPS16jz151JPS16j',
				required: false,
			},
			email_confirmation_code: {
				type: 'string',
				required: false,
				minLength: 3,
				maxLength: 100,
				description: 'The code with which the user must confirm his email',
				example: '1836',
			},
			email_confirmation_code_expiration_date: {
				type: 'string',
				required: false,
				description: 'The date when email confirmation code will be expired',
				example: '2024-08-30T08:43:48.596Z',
			},
			is_email_confirmed: {
				type: 'boolean',
				default: false,
				description: 'Is user-s email confirmed',
				example: true,
				required: true,
			},
			is_user_confirmed: {
				type: 'boolean',
				default: false,
				description: 'Is user account confirmed with a social network',
				example: true,
				required: true,
			},
			balance: {
				type: 'number',
				default: 0,
				description:
					'User balance in microdollars (millionths of a US dollar). Restored every day; can be negative after the last request',
				example: 100000,
				required: true,
			},
			gender: {
				type: 'enum',
				enumName: 'UserGender',
				variants: ['MALE', 'FEMALE'],
				default: 'MALE',
				required: true,
				description: 'User gender; selecting an avatar preset also sets its gender',
				example: 'MALE',
			},
			avatar_preset_id: {
				type: 'string',
				default: 'male-1',
				required: false,
				description: 'Selected avatar preset ID; null when a custom photo is selected',
				example: 'male-1',
			},
			avatar_s3_key: {
				type: 'string',
				required: false,
				description: 'S3 key of the last uploaded user photo, retained when a preset is selected',
				example: 'user-avatars/uploads/localdev/1/uuid.webp',
			},
			preferences: {
				type: 'json',
				required: true,
				default: '{}',
			},
			Book: {
				type: 'oneToMany',
			},
			Video: {
				type: 'oneToMany',
			},
			SentenceChatThread: {
				type: 'oneToMany',
			},
			AiDialogueScenario: {
				type: 'oneToMany',
			},
			AiDialogue: {
				type: 'oneToMany',
			},
			Lesson: { type: 'oneToMany' },
			UserLesson: { type: 'oneToMany' },
			ExerciseSentenceProgress: { type: 'oneToMany' },
			created_at: {
				type: 'createdAt',
			},
		},
	},
	Book: {
		dtoProps: {
			coverFileName: {
				type: 'string',
				description: 'File name of the book cover',
				required: false,
				maxLength: 255,
			},
			coverFileMimeType: {
				type: 'string',
				description: 'File Mime Type of the book cover',
				required: false,
				maxLength: 50,
			},
			coverUrl: {
				type: 'string',
				description: 'URL to the book cover image',
				example: 'https://s3.example.com/private-books-covers/localdev/cover.jpg',
				required: false,
			},
			uploadCoverUrl: {
				type: 'string',
				description: 'Pre-signed S3 upload URL for the book cover',
				example: 'https://s3.example.com/presigned-url',
				required: false,
			},
		},
		dbFields: {
			id: {
				type: 'index',
				description: 'Book ID',
				example: 1,
			},
			type: {
				type: 'enum',
				enumName: 'MediaType',
				variants: ['public', 'private'],
				description: 'Media type: public or private',
				example: 'private',
				required: true,
			},
			user_id: {
				type: 'manyToOne',
				thisField: 'user_id',
				foreignTable: 'User',
				foreignField: 'id',
				description: 'User ID who owns the book (null for public books)',
				example: 1,
				required: false,
			},
			author: {
				type: 'string',
				description: 'Author of the book',
				example: 'J.K. Rowling',
				required: false,
				maxLength: 255,
			},
			name: {
				type: 'string',
				description: 'Name of the book',
				example: 'Harry Potter',
				required: false,
				maxLength: 255,
			},
			source_language_code: {
				type: 'enum',
				enumName: 'LanguageCode',
				variants: languagesArr,
				description: 'Language code of the book',
				example: 'en',
				required: true,
			},
			about: {
				type: 'string',
				description: 'Text about the book',
				example: 'This book is great for learning new vocabulary',
				required: false,
				maxLength: 2000,
			},
			about_translations: {
				type: 'json',
				required: false,
			},
			cover_file_name: {
				type: 'string',
				description: 'Name of the book cover file',
				required: false,
				maxLength: 200,
				example: 'cover.jpg',
			},
			cover_file_s3_key: {
				type: 'string',
				description: 'S3 key of the book cover',
				required: false,
				maxLength: 1000,
				example: 'private-books-covers/localdev/cover.jpg',
			},
			cover_file_s3_provider_name: {
				type: 'enum',
				enumName: 'S3ProviderName',
				variants: s3ProviderName,
				description: 'S3 provider name',
				required: false,
			},
			is_cover_file_uploaded: {
				type: 'boolean',
				default: false,
				description: 'Is cover file was uploaded',
				example: true,
				required: true,
			},
			BookChapter: {
				type: 'oneToMany',
			},
			created_at: {
				type: 'createdAt',
			},
		},
	},
	BookChapter: {
		dtoProps: {},
		dbFields: {
			id: {
				type: 'index',
				description: 'Book chapter ID',
				example: 1,
			},
			book_id: {
				type: 'manyToOne',
				thisField: 'book_id',
				foreignTable: 'Book',
				foreignField: 'id',
				required: true,
			},
			name: {
				type: 'string',
				description: 'Name of the chapter. For example: Chapter 1.',
				example: 'Chapter 1',
				required: false,
				maxLength: 255,
			},
			header: {
				type: 'string',
				description: 'Header of the chapter',
				example: 'The Boy Who Lived',
				required: false,
				maxLength: 255,
			},
			original_content: {
				type: 'string',
				description: 'Original content of the chapter',
				example: 'Mr. and Mrs. Dursley, of number four, Privet Drive...',
				required: false,
				maxLength: 900000,
			},
			processed_content: {
				type: 'string',
				description: 'Processed content of the chapter (flattened)',
				required: false,
			},
			note: {
				type: 'string',
				description: 'Note about the book',
				example: 'This chapter introduces the main character.',
				required: false,
				minLength: 0,
				maxLength: 1000,
			},
			Sentence: {
				type: 'oneToMany',
			},
			created_at: {
				type: 'createdAt',
			},
		},
	},
	Video: {
		dtoProps: {
			fileName: {
				type: 'string',
				description: 'File name of the video',
				example: 'Zootopia-2016.mp4',
				required: false,
				maxLength: 255,
			},
			fileMimeType: {
				type: 'string',
				description: 'File Mime Type of the video',
				example: 'video/mp4',
				required: false,
				maxLength: 50,
			},
			fileUrl: {
				type: 'string',
				description: 'Downloadable URL for the video file',
				example: 'https://s3.example.com/video_dev/Zootopia-2016.mp4',
				required: false,
			},
			uploadUrl: {
				type: 'string',
				description: 'Pre-signed S3 upload URL for the video file',
				example: 'https://s3.example.com/presigned-url',
				required: false,
			},
			coverFileName: {
				type: 'string',
				description: 'File name of the video cover',
				required: false,
				maxLength: 255,
			},
			coverFileMimeType: {
				type: 'string',
				description: 'File Mime Type of the video cover',
				required: false,
				maxLength: 50,
			},
			coverUrl: {
				type: 'string',
				description: 'URL to the cover image of the video',
				example: 'https://s3.example.com/privateVideoCoversDev/cover.jpg',
				required: false,
			},
			uploadCoverUrl: {
				type: 'string',
				description: 'Pre-signed S3 upload URL for the video cover',
				example: 'https://s3.example.com/presigned-url',
				required: false,
			},
			sortBy: {
				type: 'enum',
				enumName: 'VideoSortBy',
				variants: ['created_at', 'learnability_score'],
				description: 'Field to sort saved YouTube videos by. If omitted, results are not sorted',
				example: 'learnability_score',
				required: false,
			},
			sortDirection: {
				type: 'enum',
				enumName: 'SortDirection',
				variants: ['asc', 'desc'],
				description: 'Sort direction. Defaults to "desc" when sortBy is provided',
				example: 'desc',
				required: false,
			},
		},
		dbFields: {
			id: {
				type: 'index',
				description: 'Video ID',
				example: 1,
			},
			type: {
				type: 'enum',
				enumName: 'MediaType',
				variants: ['public', 'private'],
				description: 'Media type: public or private',
				example: 'private',
				required: true,
			},
			user_id: {
				type: 'manyToOne',
				thisField: 'user_id',
				foreignTable: 'User',
				foreignField: 'id',
				description: 'User ID who owns the video (null for public videos)',
				example: 1,
				required: false,
			},
			name: {
				type: 'string',
				description: 'Name of the video',
				example: 'Zootopia',
				required: false,
				maxLength: 255,
			},
			about: {
				type: 'string',
				description: 'Text about the video',
				example: 'A great animated movie about animals.',
				required: false,
				maxLength: 4000,
			},
			source_language_code: {
				type: 'enum',
				enumName: 'LanguageCode',
				variants: languagesArr,
				description: 'Language code of the video',
				example: 'en',
				required: true,
			},
			youtube_video_id: {
				type: 'string',
				description: 'YouTube video ID for videos hosted on YouTube',
				required: false,
				unique: true,
				minLength: 11,
				maxLength: 20,
				example: 'dQw4w9WgXcQ',
			},
			file_name: {
				type: 'string',
				description: 'File name of the video file',
				required: false,
				maxLength: 200,
				example: 'Zootopia-2016.mp4',
			},
			file_s3_key: {
				type: 'string',
				description: 'S3 key of the video file',
				required: false,
				maxLength: 1000,
				example: 'video_dev/Zootopia-2016.mp4',
			},
			s3_provider_name: {
				type: 'enum',
				enumName: 'S3ProviderName',
				variants: s3ProviderName,
				description: 'S3 provider name',
				required: false,
			},
			is_file_uploaded: {
				type: 'boolean',
				default: false,
				description: 'Is video file was uploaded',
				example: true,
				required: false,
			},
			file_size_mb: {
				type: 'number',
				description: 'Size of the video file in megabytes',
				example: 100,
				required: true,
				default: 0,
			},
			duration_sec: {
				type: 'number',
				description: 'Duration of the video in seconds (from YouTube metadata or ffprobe)',
				example: 3600,
				required: true,
				default: 0,
			},
			original_content: {
				type: 'string',
				description: 'Original subtitles or text of the video',
				example: 'Some original content.',
				required: false,
			},
			processed_content: {
				type: 'string',
				description: 'Processed subtitles or text of the video (flattened)',
				example: 'Processed content.',
				required: false,
			},
			content_type: {
				type: 'enum',
				description: 'Type of content in the video: plain text or subtitles (SRT)',
				example: 'text',
				required: true,
				variants: ['text', 'subtitles'],
				default: 'text',
				enumName: 'VideoTextType',
			},
			cover_file_name: {
				type: 'string',
				description: 'Name of the video cover file',
				required: false,
				maxLength: 200,
				example: 'charade.jpg',
			},
			cover_file_s3_key: {
				type: 'string',
				description: 'S3 key of the video cover',
				required: false,
				maxLength: 1000,
				example: 'publicVideoCovers/english/charade.jpg',
			},
			cover_file_s3_provider_name: {
				type: 'enum',
				enumName: 'S3ProviderName',
				variants: s3ProviderName,
				description: 'S3 provider name',
				required: false,
			},
			is_cover_file_uploaded: {
				type: 'boolean',
				default: false,
				description: 'Is cover file was uploaded',
				example: true,
				required: true,
			},
			cover_url: {
				type: 'string',
				description: 'URL of the cover image (e.g. YouTube thumbnail or direct link)',
				required: false,
				maxLength: 2000,
				example: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
			},
			subtitles_source: {
				type: 'enum',
				enumName: 'SubtitlesSource',
				variants: ['user', 'youTube', 'llm'],
				default: 'user',
				description: 'Who created the subtitles: user-uploaded, from YouTube, or LLM-generated',
				required: true,
			},
			subtitles_status: {
				type: 'enum',
				enumName: 'SubtitlesStatus',
				variants: ['idle', 'pending', 'processing', 'done', 'failed'],
				default: 'idle',
				description: 'Status of subtitles processing',
				required: true,
			},
			subtitles_error_code: {
				type: 'string',
				description: 'Machine-readable error code if status is failed',
				required: false,
				maxLength: 200,
			},
			subtitles_job_id: {
				type: 'string',
				description: 'BullMQ job id of the current subtitles task',
				required: false,
				maxLength: 200,
			},
			proficiency_level: {
				type: 'number',
				description: 'CEFR-based language difficulty: 1=A1, 2=A2, 3=B1, 4=B2, 5=C1, 6=C2',
				required: false,
			},
			topic: {
				type: 'string',
				description: 'Predefined topic category (e.g. Travel & Geography)',
				required: false,
				maxLength: 100,
			},
			learnability_score: {
				type: 'number',
				description: 'How suitable the video is for language learners (1-10)',
				required: false,
			},
			Subtitle: {
				type: 'oneToMany',
			},
			Sentence: {
				type: 'oneToMany',
			},
			created_at: {
				type: 'createdAt',
			},
			updated_at: {
				type: 'updatedAt',
			},
		},
	},
	Sentence: {
		dtoProps: {},
		dbFields: {
			id: {
				type: 'index',
				description: 'Sentence ID',
				example: 1,
			},
			book_chapter_id: {
				type: 'manyToOne',
				thisField: 'book_chapter_id', // Name of the column of this table that refers to another table
				relationField: 'bookChapter',
				foreignTable: 'BookChapter', // Name of the table that this column refers to
				foreignField: 'id',
				required: false,
			},
			video_id: {
				type: 'manyToOne',
				thisField: 'video_id',
				relationField: 'video',
				foreignTable: 'Video',
				foreignField: 'id',
				required: false,
			},
			start_offset: {
				type: 'number',
				description:
					'how many symbols it needs to offset from the beginning of the whole text where this sentence begins',
				example: 100,
				required: true,
			},
			length: {
				type: 'number',
				description: 'lenght of the sentence',
				example: 10,
				required: true,
			},
			order_index: {
				type: 'number',
				description: 'the serial number of this sentence',
				example: 10,
				required: true,
			},
			SubtitleSentenceInit: {
				type: 'oneToMany',
			},
			SentenceTranslation: {
				type: 'oneToMany',
			},
			SentencePhraseTranslation: {
				type: 'oneToMany',
			},
			SentenceChatThread: {
				type: 'oneToMany',
			},
		},
	},
	SentenceTranslation: {
		dtoProps: {
			text: {
				type: 'string',
				description: 'Sentence for translation',
				required: true,
				minLength: 1,
				maxLength: 500,
			},
			isPublicMedia: {
				type: 'boolean',
				description: 'Is sentence related to public media (public book/video)',
				required: true,
			},
			sourceLanguageCode: {
				type: 'string',
				description: 'Source language code',
				required: false,
				minLength: 2,
				maxLength: 2,
			},
			bookName: {
				type: 'string',
				description: 'Name of the book',
				required: false,
			},
			bookAuthor: {
				type: 'string',
				description: 'Author of the book',
				required: false,
			},
			videoName: {
				type: 'string',
				description: 'Name of the video',
				required: false,
			},
			videoYear: {
				type: 'number',
				description: 'Year of video release',
				required: false,
			},
		},
		indexes: [{ fields: ['sentence_id'] }, { fields: ['sentence_id', 'target_language_code'] }],
		dbFields: {
			id: {
				type: 'index',
				description: 'Sentence translation ID',
				example: 1,
			},
			sentence_id: {
				type: 'manyToOne',
				thisField: 'sentence_id',
				foreignTable: 'Sentence',
				foreignField: 'id',
				required: true,
			},
			target_language_code: {
				type: 'enum',
				enumName: 'LanguageCode',
				variants: languagesArr,
				required: true,
			},
			translation: {
				type: 'string',
				description: 'Translation of the sentence',
				required: true,
			},
			created_at: {
				type: 'createdAt',
			},
		},
	},
	SentencePhraseTranslation: {
		dtoProps: {
			phrase: {
				type: 'string',
				description: 'Phrase in source language',
				required: true,
				minLength: 1,
				maxLength: 500,
			},
			translate: {
				type: 'string',
				description: 'Phrase translation',
				required: false,
			},
		},
		indexes: [
			{ fields: ['sentence_id'] },
			{ fields: ['sentence_id', 'target_language_code'] },
			{ fields: ['sentence_id', 'phrase_start_offset', 'phrase_end_offset'] },
			{ fields: ['sentence_id', 'target_language_code', 'phrase_start_offset', 'phrase_end_offset'] },
		],
		dbFields: {
			id: {
				type: 'index',
				description: 'Sentence phrase translation ID',
				example: 1,
			},
			sentence_id: {
				type: 'manyToOne',
				thisField: 'sentence_id',
				foreignTable: 'Sentence',
				foreignField: 'id',
				required: true,
			},
			target_language_code: {
				type: 'enum',
				enumName: 'LanguageCode',
				variants: languagesArr,
				required: true,
			},
			phrase: {
				type: 'string',
				required: true,
				maxLength: 500,
			},
			phrase_start_offset: {
				type: 'number',
				required: true,
			},
			phrase_end_offset: {
				type: 'number',
				required: true,
			},
			translate: {
				type: 'string',
				required: false,
			},
			examples: {
				type: 'array',
				arrayItemType: 'string',
				required: true,
			},
			status: {
				type: 'enum',
				required: true,
				variants: ['pending', 'ready', 'error'],
				enumName: 'SentencePhraseTranslationStatus',
			},
			error_code: {
				type: 'string',
				required: false,
			},
			created_at: {
				type: 'createdAt',
			},
			updated_at: {
				type: 'updatedAt',
			},
		},
	},
	Subtitle: {
		dtoProps: {},
		dbFields: {
			id: {
				type: 'index',
				description: 'Subtitle ID',
				example: 1,
			},
			start_time_ms: {
				type: 'number',
				description: 'Start time of subtitle in milliseconds',
				example: 10,
				required: true,
			},
			end_time_ms: {
				type: 'number',
				description: 'time when subtitle ends',
				example: 110,
				required: true,
			},
			start_offset: {
				type: 'number',
				description:
					'how many symbols it needs to offset from the beginning of the whole text where this subtitle ends',
				example: 110,
				required: true,
			},
			length: {
				type: 'number',
				description: 'how many symbols subtitle has',
				example: 9,
				required: true,
			},
			order_index: {
				type: 'number',
				description: 'the serial number of this subtitle',
				example: 10,
				required: true,
			},
			video_id: {
				type: 'manyToOne',
				thisField: 'video_id',
				relationField: 'video',
				foreignTable: 'Video',
				foreignField: 'id',
				required: false,
			},
			SubtitleSentenceInit: {
				type: 'oneToMany',
			},
		},
	},
	SubtitleSentenceInit: {
		dtoProps: {},
		indexes: [{ fields: ['subtitle_id'] }, { fields: ['sentence_id'] }],
		dbFields: {
			id: {
				type: 'index',
				description: 'Subtitle sentence init ID',
				example: 1,
			},
			subtitle_id: {
				type: 'manyToOne',
				thisField: 'subtitle_id', // Name of the column of this table that refers to another table
				foreignTable: 'Subtitle', // Name of the table that this column refers to
				foreignField: 'id',
				required: true,
			},
			sentence_id: {
				type: 'manyToOne',
				thisField: 'sentence_id', // Name of the column of this table that refers to another table
				foreignTable: 'Sentence', // Name of the table that this column refers to
				foreignField: 'id',
				required: true,
			},
			start_offset: {
				type: 'number',
				description:
					'how many symbols it needs to offset from the beginning of this subtitle where this sentence begins',
				example: 100,
				required: true,
			},
			length: {
				type: 'number',
				description: 'length of this sentence in subtitle',
				example: 10,
				required: true,
			},
		},
	},
	// Слово, фраза или предложение. Используется для транскрипций, озвучки и грамматических конструкций
	UniversalPhrase: {
		dtoProps: {},
		indexes: [{ fields: ['source_language_code', 'text'], unique: true }],
		dbFields: {
			id: {
				type: 'index',
				description: 'Universal phrase ID',
				example: 1,
			},
			text: {
				type: 'string',
				description: 'Word, phrase or sentence in foreign language',
				required: true,
				maxLength: 2000,
				example: 'life',
			},
			source_language_code: {
				type: 'enum',
				enumName: 'LanguageCode',
				variants: languagesArr,
				description: 'Language code of the book or video',
				example: 'en',
				required: true,
			},
			UniversalTranscription: {
				type: 'parentOneToOne',
				required: false,
			},
			UniversalAudioPronunciation: {
				type: 'parentOneToOne',
				required: false,
			},
			UniversalPhraseTranslation: {
				type: 'oneToMany',
			},
			created_at: { type: 'createdAt' },
			updated_at: { type: 'updatedAt' },
		},
	},
	// Транскрипция слова или фразы
	UniversalTranscription: {
		dtoProps: {},
		dbFields: {
			id: {
				type: 'index',
				description: 'Universal transcription ID',
				example: 1,
			},
			universal_phrase_id: {
				type: 'childOneToOne',
				thisField: 'universal_phrase_id',
				foreignTable: 'UniversalPhrase',
				foreignField: 'id',
				required: true,
			},
			// Транскрипция в формате IPA
			ipa: {
				type: 'string',
				description: 'IPA transcription',
				required: false,
				maxLength: 500,
			},
			// Транскрипция в формате pinyin (для китайского)
			pinyin: {
				type: 'string',
				description: 'Pinyin transcription (for Chinese)',
				required: false,
				maxLength: 500,
			},
		},
	},
	// Озвучка слова
	UniversalAudioPronunciation: {
		dtoProps: {
			audioUrl: {
				type: 'string',
				description: 'Audio file URL',
				example: 'https://s3.example.com/pronunciations/en/abc.ogg',
				required: true,
			},
		},
		dbFields: {
			id: {
				type: 'index',
				description: 'Universal audio pronunciation ID',
				example: 1,
			},
			universal_phrase_id: {
				type: 'childOneToOne',
				thisField: 'universal_phrase_id',
				foreignTable: 'UniversalPhrase',
				foreignField: 'id',
				required: true,
			},
			s3_key: {
				type: 'string',
				description: 'S3 object key of the audio file',
				required: true,
				maxLength: 500,
			},
			created_at: {
				type: 'createdAt',
			},
		},
	},
	// Перевод фразы из UniversalPhrase на конкретный язык через LLM
	UniversalPhraseTranslation: {
		dtoProps: {},
		indexes: [
			{ fields: ['universal_phrase_id', 'target_language_code'], unique: true },
			{ fields: ['universal_phrase_id'] },
		],
		dbFields: {
			id: {
				type: 'index',
				description: 'Universal phrase translation ID',
				example: 1,
			},
			universal_phrase_id: {
				type: 'manyToOne',
				thisField: 'universal_phrase_id',
				relationField: 'universal_phrase',
				foreignTable: 'UniversalPhrase',
				foreignField: 'id',
				required: true,
			},
			target_language_code: {
				type: 'enum',
				enumName: 'LanguageCode',
				variants: languagesArr,
				required: true,
			},
			translation: {
				type: 'string',
				description: 'JSON with translation result from LLM',
				required: false,
			},
			status: {
				type: 'enum',
				description: 'Status of translation generation',
				required: true,
				variants: ['pending', 'ready', 'error'],
				default: 'pending',
				enumName: 'UniversalPhraseTranslationStatus',
			},
			error_code: {
				type: 'string',
				description: 'Error code if status is error',
				required: false,
			},
			non_existent_word: {
				type: 'boolean',
				description: 'Flag indicating that the word/phrase does not exist in the source language',
				required: true,
				default: false,
			},
			lemmas: {
				type: 'string',
				description: 'JSON array of dictionary headwords behind the phrase',
				required: false,
			},
			deep_sections: {
				type: 'string',
				description: 'JSON with optional article sections generated in the background',
				required: false,
			},
			created_at: {
				type: 'createdAt',
			},
		},
	},
	// Одно значение леммы. Значения общие для всех форм слова и языков интерфейса, к ним привязаны иллюстрации.
	WordSense: {
		dtoProps: {},
		indexes: [
			{ fields: ['source_language_code', 'lemma', 'gloss'], unique: true },
			{ fields: ['source_language_code', 'lemma'] },
		],
		dbFields: {
			id: {
				type: 'index',
				description: 'Word sense ID',
				example: 1,
			},
			source_language_code: {
				type: 'enum',
				enumName: 'LanguageCode',
				variants: languagesArr,
				required: true,
			},
			lemma: {
				type: 'string',
				description: 'Dictionary headword the sense belongs to',
				required: true,
				maxLength: 300,
			},
			gloss: {
				type: 'string',
				description: 'Short English description of the meaning',
				required: true,
				maxLength: 300,
			},
			visual_kind: {
				type: 'string',
				description: 'Kind of illustration: scene, contrast or comic',
				required: false,
				maxLength: 20,
			},
			visual_aspect: {
				type: 'string',
				description: 'Illustration format: square, landscape, portrait or strip',
				required: false,
				maxLength: 20,
			},
			visual_prompt: {
				type: 'string',
				description: 'English description of what the illustration shows',
				required: false,
				maxLength: 2000,
			},
			image_s3_key: {
				type: 'string',
				description: 'S3 object key of the illustration',
				required: false,
				maxLength: 500,
			},
			image_status: {
				type: 'enum',
				description: 'Illustration generation status',
				required: true,
				variants: ['none', 'pending', 'generating', 'ready', 'failed'],
				default: 'none',
				enumName: 'WordSenseImageStatus',
			},
			created_at: {
				type: 'createdAt',
			},
		},
	},
	// Тред чата с ИИ по конкретному выделенному предложению. У каждого пользователя не более одного треда на предложение.
	SentenceChatThread: {
		dtoProps: {},
		indexes: [{ fields: ['user_id', 'sentence_id'], unique: true }, { fields: ['user_id'] }],
		dbFields: {
			id: {
				type: 'index',
				description: 'Sentence chat thread ID',
				example: 1,
			},
			user_id: {
				type: 'manyToOne',
				thisField: 'user_id',
				relationField: 'user',
				foreignTable: 'User',
				foreignField: 'id',
				required: true,
			},
			sentence_id: {
				type: 'manyToOne',
				thisField: 'sentence_id',
				relationField: 'sentence',
				foreignTable: 'Sentence',
				foreignField: 'id',
				required: true,
			},
			SentenceChatMessage: {
				type: 'oneToMany',
			},
			created_at: {
				type: 'createdAt',
			},
			updated_at: {
				type: 'updatedAt',
			},
		},
	},
	// Отдельное сообщение в треде чата с ИИ.
	SentenceChatMessage: {
		dtoProps: {},
		indexes: [{ fields: ['thread_id'] }],
		dbFields: {
			id: {
				type: 'index',
				description: 'Sentence chat message ID',
				example: 1,
			},
			thread_id: {
				type: 'manyToOne',
				thisField: 'thread_id',
				relationField: 'thread',
				foreignTable: 'SentenceChatThread',
				foreignField: 'id',
				required: true,
			},
			role: {
				type: 'enum',
				description: 'Who sent this message',
				required: true,
				variants: ['user', 'assistant'],
				enumName: 'SentenceChatMessageRole',
			},
			content: {
				type: 'string',
				description: 'Markdown-formatted message content',
				required: true,
			},
			status: {
				type: 'enum',
				description: 'Lifecycle status of the message (mostly relevant for assistant messages)',
				required: true,
				variants: ['streaming', 'completed', 'canceled', 'failed'],
				default: 'completed',
				enumName: 'SentenceChatMessageStatus',
			},
			error_message: {
				type: 'string',
				description: 'Error description if status is failed',
				required: false,
			},
			created_at: {
				type: 'createdAt',
			},
			updated_at: {
				type: 'updatedAt',
			},
		},
	},
	// Группы только общедоступных сценариев. Пользовательские сценарии не группируются.
	AiDialogueScenarioGroup: {
		dtoProps: {},
		indexes: [{ fields: ['position', 'id'] }],
		dbFields: {
			id: {
				type: 'index',
				description: 'Public AI dialogue scenario group ID',
				example: 1,
			},
			slug: {
				type: 'string',
				required: true,
				unique: true,
				maxLength: 255,
				description: 'Stable unique key of the public scenario group',
				example: 'travel-abroad',
			},
			title: {
				type: 'string',
				required: true,
				description: 'Group title as a JSON string of translations',
				example: '{"en":"Travel abroad","ru":"Поездка за границу"}',
			},
			description: {
				type: 'string',
				required: true,
				maxLength: 2000,
				description: 'Why to choose a scenario from this group, as a JSON string of translations',
				example:
					'{"en":"Practise what you will need on a trip","ru":"Отработайте то, что пригодится в поездке"}',
			},
			position: {
				type: 'number',
				required: true,
				default: 0,
				description: 'Display order of the group: the order of its first scenario in the seed (ascending)',
				example: 0,
			},
			AiDialogueScenario: { type: 'oneToMany' },
			created_at: { type: 'createdAt' },
		},
	},
	// Сценарий диалога пользователя с ИИ (LLM играет роль NPC в сценке).
	AiDialogueScenario: {
		dtoProps: {
			publicSlug: {
				type: 'string',
				required: true,
				description: 'Stable unique key of the public scenario',
				example: 'passport-control',
			},
			coverUrl: {
				type: 'string',
				required: true,
				description: 'Temporary signed URL of the public scenario cover in S3',
				example: 'https://r2.example/passport-control.webp?signature=temporary',
			},
		},
		indexes: [{ fields: ['user_id'] }, { fields: ['group_id', 'position', 'id'] }],
		dbFields: {
			id: {
				type: 'index',
				description: 'AI dialogue scenario ID',
				example: 1,
			},
			slug: {
				type: 'string',
				description: 'Stable unique key of the scenario (null for user-created scenarios)',
				example: 'at-the-dentist',
				required: false,
				unique: true,
				maxLength: 255,
			},
			title: {
				type: 'string',
				description: 'Scenario title shown on the button',
				example: 'At the Dentist',
				required: true,
				maxLength: 255,
			},
			description: {
				type: 'string',
				description: 'Short description of the scenario',
				example: 'You visit the dentist and describe your symptoms',
				required: true,
				maxLength: 2000,
			},
			system_prompt: {
				type: 'string',
				description: 'System prompt with the scene and the role of the NPC',
				example: 'You are a friendly dentist named Dr. Collins...',
				required: true,
			},
			user_scenario_amendment_hint: {
				type: 'string',
				description:
					'Example of a user amendment to this scenario, shown as a placeholder in the dialogue start window (null when the scenario has no hint)',
				example: 'A little girl is knocking at the door',
				required: false,
				maxLength: 2000,
			},
			conversation_goals: {
				type: 'string',
				description:
					'Goals the participant can achieve in the conversation, as a JSON string of translated arrays; shown only to the user, never sent to the LLM (required for public scenarios, SQL CHECK)',
				example:
					'{"en":["Ask for a discount","Refuse and leave"],"ru":["Попросить скидку","Отказаться и уйти"]}',
				required: false,
			},
			medal_s3_keys: {
				type: 'string',
				required: false,
				description:
					'JSON object mapping all five levels A1–C1 to scenario medal S3 object keys; null when medals are not configured.',
				example: '{"A1":"ai-dialogue-scenario-medals/localdev/passport-control/A1.webp"}',
			},
			trained_skills: {
				type: 'string',
				description:
					'One line on what the scenario trains, as a JSON string of translations; shown only to the user, never sent to the LLM (required for public scenarios, SQL CHECK)',
				example: '{"en":"Ask about the rate and the fee","ru":"Спрашивать курс и комиссию"}',
				required: false,
				maxLength: 2000,
			},
			position: {
				type: 'number',
				required: true,
				default: 0,
				description:
					'Display order of a public scenario: its index in the seed (ascending); 0 for user scenarios',
				example: 0,
			},
			group_id: {
				type: 'manyToOne',
				thisField: 'group_id',
				relationField: 'group',
				foreignTable: 'AiDialogueScenarioGroup',
				foreignField: 'id',
				onDelete: 'Restrict',
				required: false,
				description: 'Group ID: required for public scenarios, null for user scenarios (SQL CHECK)',
				example: 1,
			},
			cover_s3_key: {
				type: 'string',
				required: false,
				description: 'S3 object key; required for public scenarios, optional for user scenarios (SQL CHECK)',
				example: 'ai-dialogue-public-scenarios-covers/localdev/passport-control.webp',
			},
			user_id: {
				type: 'manyToOne',
				thisField: 'user_id',
				relationField: 'user',
				foreignTable: 'User',
				foreignField: 'id',
				description: 'User ID who owns the scenario (null for public scenarios)',
				example: 1,
				required: false,
			},
			AiDialogue: {
				type: 'oneToMany',
			},
			created_at: {
				type: 'createdAt',
			},
		},
	},
	// Диалог пользователя с ИИ по сценарию (контейнер для будущих сообщений).
	AiDialogue: {
		dtoProps: {
			illustrationStyleTitleKey: {
				type: 'string',
				required: true,
				description: 'Client translation key for the illustration style title.',
				example: 'aiDialogue.illustrationStyles.realism',
			},
			illustrationStylePreviewUrl: {
				type: 'string',
				required: true,
				description: 'Public CDN URL for the illustration style preview.',
				example: 'https://files.immersia.site/ai-dialogue-styles/servermaster/style-1.preview.webp',
			},
			defaultIllustrationStyleId: {
				type: 'string',
				required: true,
				description: 'Default style ID from the current illustration style catalog.',
				example: 'realism',
			},
			lastMessageText: {
				type: 'string',
				required: true,
				description: 'Последняя непустая реплика в сообщении NPC или последнее действие при отсутствии речи.',
				example: 'Would you like a monthly membership?',
			},
			lastMessageTextType: {
				type: 'enum',
				enumName: 'AiDialogueLastMessageTextType',
				variants: ['speech', 'action'],
				required: false,
				description: 'Тип текста последнего сообщения NPC; null, если сообщение не содержит непустого текста.',
				example: 'speech',
			},
			lastMessageAvatarUrl: {
				type: 'string',
				required: false,
				description: 'Подписанный URL спрайта автора последнего сообщения NPC.',
				example: 'https://r2.example/avatar.webp?signature=temporary',
			},
			listSceneImageUrl: {
				type: 'string',
				required: false,
				description: 'Подписанный URL иллюстрации последней смены сцены.',
				example: 'https://r2.example/scene.webp?signature=temporary',
			},
			listExamStatus: {
				type: 'enum',
				enumName: 'AiDialogueListExamStatus',
				variants: ['inProgress', 'passed', 'failed'],
				required: true,
				description: 'Статус экзамена для карточки диалога.',
				example: 'passed',
			},
			listExamLevel: {
				type: 'enum',
				enumName: 'AiDialogueCefrLevel',
				variants: [...AI_DIALOGUE_CEFR_LEVELS],
				required: false,
				description: 'Уровень, подтверждённый в этой попытке экзамена.',
				example: 'B1',
			},
			listExamMedalUrl: {
				type: 'string',
				required: false,
				description: 'Публичный URL медали сценария за подтверждённый уровень.',
				example: 'https://files.immersia.site/ai-dialogue-scenario-medals/localdev/hotel-check-in/B1.webp',
			},
			checkUserMessageSpeechPart: {
				type: 'string',
				required: false,
				maxLength: 4_000,
				description:
					'Черновик реплики. Достаточно заполнить реплику и/или действие; пустые поля не проверяются.',
				example: 'Hey girls! There is a очередь.',
			},
			checkUserMessageActionPart: {
				type: 'string',
				required: false,
				maxLength: 4_000,
				description: 'Черновик действия. Необязателен, если заполнена реплика.',
				example: 'I opened the door.',
			},
			checkUserMessageIssueTitle: {
				type: 'string',
				required: true,
				description: 'Краткий заголовок критической ошибки на родном языке.',
				example: 'Слово на русском языке',
			},
			checkUserMessageIssueSentence: {
				type: 'string',
				required: true,
				description: 'Исходное предложение или фрагмент с выделенной через **bold** ошибкой (Markdown).',
				example: 'There is a **очередь**.',
			},
			checkUserMessageIssueExplanation: {
				type: 'string',
				required: true,
				description: 'Объяснение ошибки или рекомендации на родном языке в Markdown.',
				example: '«Очередь» по-английски — **queue**.',
			},
			checkUserMessageIssueExample: {
				type: 'string',
				required: true,
				description: 'Пример исправления для необязательной рекомендации на изучаемом языке.',
				example: 'Hey, girls!',
			},
			userAvatarUrl: {
				type: 'string',
				required: true,
				description:
					'Ссылка на выбранный портрет пользователя. Публичная для готового портрета и временная для своего фото.',
				example: 'https://r2.example/avatar.jpg?signature=temporary',
			},
		},
		indexes: [{ fields: ['user_id'] }, { fields: ['scenario_id'] }, { fields: ['user_id', 'created_at', 'id'] }],
		dbFields: {
			illustration_style_id: {
				type: 'string',
				required: true,
				default: 'realism',
				minLength: 1,
				maxLength: 64,
				match: /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/,
				description:
					'Stable illustration style ID selected once at creation. Existing dialogues default to realism.',
				example: 'realism',
			},
			user_scenario_amendment: {
				type: 'string',
				required: false,
				maxLength: 400,
				description:
					'Optional user-written amendment to the initial scenario prompt (who the NPCs are, country, place). Set once at dialogue creation and added after the scenario prompt on every turn.',
				example: 'The embassy of Canada; the consul is suspicious',
			},
			mode: {
				type: 'enum',
				enumName: 'AiDialogueMode',
				variants: [...AI_DIALOGUE_MODES],
				required: true,
				default: 'practice',
				description: 'Dialogue mode: assisted practice or independent exam attempt.',
				example: 'practice',
			},
			cefr_level: {
				type: 'enum',
				enumName: 'AiDialogueCefrLevel',
				variants: [...AI_DIALOGUE_CEFR_LEVELS],
				required: false,
				description:
					'Selected language complexity A1–C1. In practice, the user can change it; null means unrestricted speech. In exams, it is the initial reference: the model adapts speech using the conversation without overwriting this field.',
				example: 'A2',
			},
			id: {
				type: 'index',
				description: 'AI dialogue ID',
				example: 1,
			},
			scenario_id: {
				type: 'manyToOne',
				thisField: 'scenario_id',
				relationField: 'scenario',
				foreignTable: 'AiDialogueScenario',
				foreignField: 'id',
				onDelete: 'Cascade',
				description: 'ID of the scenario this dialogue follows',
				example: 1,
				required: true,
			},
			user_id: {
				type: 'manyToOne',
				thisField: 'user_id',
				relationField: 'user',
				foreignTable: 'User',
				foreignField: 'id',
				onDelete: 'Cascade',
				description: 'User ID who started this dialogue',
				example: 1,
				required: true,
			},
			source_language_code: {
				type: 'enum',
				enumName: 'LanguageCode',
				variants: languagesArr,
				description: 'Language of the dialogue (the language the learner practices)',
				example: 'en',
				required: true,
			},
			target_language_code: {
				type: 'enum',
				enumName: 'LanguageCode',
				variants: languagesArr,
				description: 'Language into which NPC lines are translated (the learner native language)',
				example: 'ru',
				required: true,
			},
			summary: {
				type: 'string',
				description:
					'Rolling summary of past dialogue events (JSON array of { state, history } blocks, serialized to text)',
				required: false,
			},
			// До какого сообщения было сделано summary
			summary_up_to: {
				type: 'number',
				default: 0,
				description: 'ID of the last message covered by the summary',
				required: true,
			},
			AiDialogueVoice: { type: 'oneToMany' },
			AiDialogueMessage: {
				type: 'oneToMany',
			},
			AiDialogueCharacter: {
				type: 'oneToMany',
			},
			created_at: {
				type: 'createdAt',
			},
			updated_at: {
				type: 'updatedAt',
			},
		},
	},
	// Отдельное сообщение в диалоге с ИИ (одно событие = одна строка).
	AiDialogueMessage: {
		dtoProps: {},
		indexes: [
			{ fields: ['dialogue_id'] },
			{ fields: ['character_id'] },
			{ fields: ['dialogue_id', 'id'] },
			{ fields: ['dialogue_id', 'type', 'id'] },
			{ fields: ['dialogue_id', 'request_id'], unique: true },
		],
		dbFields: {
			id: {
				type: 'index',
				description: 'AI dialogue message ID',
				example: 1,
			},
			dialogue_id: {
				type: 'manyToOne',
				thisField: 'dialogue_id',
				relationField: 'dialogue',
				foreignTable: 'AiDialogue',
				foreignField: 'id',
				onDelete: 'Cascade',
				description: 'ID of the dialogue this message belongs to',
				example: 1,
				required: true,
			},
			character_id: {
				type: 'manyToOne',
				thisField: 'character_id',
				foreignTable: 'AiDialogueCharacter',
				foreignField: 'id',
				onDelete: 'SetNull',
				description:
					'NPC, отправивший npcActions; у пользовательских и системных событий null. NPC принадлежит тому же диалогу.',
				required: false,
			},
			type: {
				type: 'enum',
				enumName: 'AiDialogueMessageType',
				variants: [
					'sceneUpdate',
					'help',
					'npcActions',
					'userActions',
					'userAvoidsNPC',
					'worldEvent',
					'examResult',
				],
				description: 'Type of the event stored in this message',
				required: true,
			},
			payload: {
				type: 'string',
				description: 'JSON payload of the event (event body without the type field)',
				required: true,
			},
			request_id: {
				type: 'string',
				description: 'Client request ID for retrying a user message.',
				required: false,
			},
			AiDialogueAudio: { type: 'oneToMany' },
			AiDialogueImage: { type: 'oneToMany' },
			ImageGenerationJob: { type: 'oneToMany' },
			created_at: {
				type: 'createdAt',
			},
		},
	},
	AiDialogueCharacter: {
		dtoProps: {
			generationStatus: {
				type: 'enum',
				enumName: 'ImageGenerationJobStatus',
				variants: ['queued', 'waitingDependencies', 'generating', 'ready', 'failed'],
				required: false,
				description: 'Статус генерации спрайта; null для NPC без задания.',
				example: 'generating',
			},
		},
		indexes: [{ fields: ['dialogue_id', 'npc_id'], unique: true }],
		dbFields: {
			id: { type: 'index' },
			dialogue_id: {
				description: 'Диалог, в котором существует NPC; одинаковые npc_id в разных диалогах независимы.',
				type: 'manyToOne',
				thisField: 'dialogue_id',
				foreignTable: 'AiDialogue',
				foreignField: 'id',
				required: true,
			},
			npc_id: {
				description: 'Стабильный идентификатор NPC из ответа ИИ, уникальный только внутри диалога.',
				type: 'string',
				required: true,
				maxLength: 255,
			},
			name: { type: 'string', required: false, maxLength: 255 },
			role: { type: 'string', required: false, maxLength: 255 },
			appearance: {
				description: 'Описание внешности при первом появлении; повторные встречи используют тот же образ.',
				type: 'string',
				required: true,
			},
			AiDialogueMessage: { type: 'oneToMany' },
			AiDialogueImage: { type: 'oneToMany' },
			ImageGenerationJob: { type: 'oneToMany' },
			created_at: { type: 'createdAt' },
			updated_at: { type: 'updatedAt' },
		},
	},
	AiDialogueImage: {
		dtoProps: {
			url: {
				type: 'string',
				required: true,
				description: 'Временная подписанная ссылка на готовое изображение в S3.',
				example: 'https://r2.example/image.png?signature=temporary',
			},
			generationStatus: {
				type: 'enum',
				enumName: 'ImageGenerationJobStatus',
				variants: ['queued', 'waitingDependencies', 'generating', 'ready', 'failed'],
				required: false,
				description: 'Статус генерации иллюстрации; null для старой сцены без задания.',
				example: 'waitingDependencies',
			},
		},
		indexes: [{ fields: ['character_id'] }, { fields: ['message_id'] }],
		dbFields: {
			id: { type: 'index' },
			character_id: {
				description:
					'NPC, которому принадлежит файл. Альтернатива message_id. Заполняется только одна ссылка владельца.',
				type: 'manyToOne',
				thisField: 'character_id',
				foreignTable: 'AiDialogueCharacter',
				foreignField: 'id',
				onDelete: 'Cascade',
				required: false,
			},
			message_id: {
				description:
					'Сообщение sceneUpdate, которому принадлежит иллюстрация. Альтернатива character_id. Заполняется только одна ссылка владельца.',
				type: 'manyToOne',
				thisField: 'message_id',
				foreignTable: 'AiDialogueMessage',
				foreignField: 'id',
				onDelete: 'Cascade',
				required: false,
			},
			type: {
				description: 'Содержимое файла: лист эмоций, лист ракурсов или иллюстрация сцены.',
				type: 'enum',
				enumName: 'AiDialogueImageType',
				variants: ['emotionSheet', 'angleSheet', 'scene'],
				required: true,
			},
			layout_version: {
				description: 'Код раскладки ячеек спрайта; для обычной иллюстрации сцены не нужен.',
				type: 'string',
				required: false,
				maxLength: 100,
			},
			s3_key: {
				description: 'Ключ объекта в S3, а не временная подписанная ссылка.',
				type: 'string',
				required: true,
				unique: true,
				maxLength: 1000,
			},
			mime_type: { type: 'string', required: true, maxLength: 100 },
			width: {
				description: 'Ширина всего сохранённого файла в пикселях, а не размер аватара в интерфейсе.',
				type: 'number',
				required: true,
			},
			height: {
				description: 'Высота всего сохранённого файла в пикселях, а не размер аватара в интерфейсе.',
				type: 'number',
				required: true,
			},
			created_at: { type: 'createdAt' },
		},
	},
	ImageGenerationJob: {
		dtoProps: {},
		indexes: [{ fields: ['status'] }],
		dbFields: {
			id: { type: 'index' },
			dedup_key: {
				description:
					'Уникальный ключ логического задания, предотвращающий повторное создание той же генерации.',
				type: 'string',
				required: true,
				unique: true,
				maxLength: 500,
			},
			type: {
				description: 'Что требуется сгенерировать: лист эмоций, лист ракурсов или сцену.',
				type: 'enum',
				enumName: 'ImageGenerationJobType',
				variants: ['emotionSheet', 'angleSheet', 'scene'],
				required: true,
			},
			status: {
				description:
					'Состояние генерации; waitingDependencies означает ожидание необходимых изображений-референсов.',
				type: 'enum',
				enumName: 'ImageGenerationJobStatus',
				variants: ['queued', 'waitingDependencies', 'generating', 'ready', 'failed'],
				default: 'queued',
				required: true,
			},
			character_id: {
				description: 'Целевой NPC; альтернатива message_id. Заполняется только одна ссылка цели.',
				type: 'manyToOne',
				thisField: 'character_id',
				foreignTable: 'AiDialogueCharacter',
				foreignField: 'id',
				onDelete: 'Cascade',
				required: false,
			},
			message_id: {
				description:
					'Целевое сообщение sceneUpdate; альтернатива character_id. Заполняется только одна ссылка цели.',
				type: 'manyToOne',
				thisField: 'message_id',
				foreignTable: 'AiDialogueMessage',
				foreignField: 'id',
				onDelete: 'Cascade',
				required: false,
			},
			input: {
				description:
					'JSON с описанием внешности или сцены и параметрами генерации, сохранёнными при создании задания.',
				type: 'string',
				required: true,
			},
			provider_request_id: {
				description:
					'Идентификатор асинхронного запроса у поставщика; позволяет продолжить уже начатую генерацию.',
				type: 'string',
				required: false,
				maxLength: 500,
			},
			provider_polling_url: {
				description: 'URL проверки готовности ранее отправленного запроса у поставщика.',
				type: 'string',
				required: false,
				maxLength: 2000,
			},
			attempts: {
				description: 'Количество попыток обработки задания генерации.',
				type: 'number',
				required: true,
				default: 0,
			},
			error: {
				description: 'Последняя ошибка обработки задания генерации.',
				type: 'string',
				required: false,
			},
			ImageGenerationOutbox: { type: 'parentOneToOne', required: false },
			created_at: { type: 'createdAt' },
			updated_at: { type: 'updatedAt' },
		},
	},
	ImageGenerationOutbox: {
		dtoProps: {},
		indexes: [{ fields: ['status'] }],
		dbFields: {
			id: { type: 'index' },
			job_id: {
				description:
					'Задание, которое нужно передать в BullMQ. Запись создаётся в одной транзакции с сообщениями и заданием.',
				type: 'childOneToOne',
				thisField: 'job_id',
				foreignTable: 'ImageGenerationJob',
				foreignField: 'id',
				required: true,
			},
			status: {
				description:
					'pending — ожидает передачи в очередь; published — передано. Это не статус генерации картинки.',
				type: 'enum',
				enumName: 'ImageGenerationOutboxStatus',
				variants: ['pending', 'published'],
				default: 'pending',
				required: true,
			},
			attempts: {
				description: 'Количество попыток передачи задания в очередь, а не вызовов генератора.',
				type: 'number',
				required: true,
				default: 0,
			},
			error: {
				description: 'Последняя ошибка передачи задания в очередь.',
				type: 'string',
				required: false,
			},
			published_at: {
				description: 'Момент успешной передачи задания в BullMQ.',
				type: 'dateTime',
				required: false,
			},
			created_at: { type: 'createdAt' },
			updated_at: { type: 'updatedAt' },
		},
	},

	AiDialogueVoice: {
		dtoProps: {},
		indexes: [{ fields: ['dialogue_id', 'npc_id'], unique: true }],
		dbFields: {
			id: { type: 'index' },
			dialogue_id: {
				type: 'manyToOne',
				thisField: 'dialogue_id',
				foreignTable: 'AiDialogue',
				foreignField: 'id',
				required: true,
				onDelete: 'Cascade',
			},
			npc_id: { type: 'string', required: true, maxLength: 255 },
			voice: { type: 'string', required: true, maxLength: 32 },
			instructions: { type: 'string', required: true },
			created_at: { type: 'createdAt' },
		},
	},
	// Озвучка одной реплики NPC или описания сцены. Создаётся по запросу клиента, одна на (message_id, action_index).
	AiDialogueAudio: {
		dtoProps: {
			url: {
				type: 'string',
				required: true,
				description: 'Временная ссылка на готовое аудио.',
				example: 'https://r2.example/audio.mp3',
			},
			mimeType: { type: 'string', required: true, description: 'MIME аудиофайла.', example: 'audio/mpeg' },
		},
		indexes: [{ fields: ['message_id', 'action_index'], unique: true }],
		dbFields: {
			id: { type: 'index' },
			message_id: {
				type: 'manyToOne',
				thisField: 'message_id',
				foreignTable: 'AiDialogueMessage',
				foreignField: 'id',
				required: true,
				onDelete: 'Cascade',
				description: 'ID сообщения сцены или NPC.',
				example: 10,
			},
			action_index: {
				type: 'number',
				required: true,
				min: -1,
				description: '-1 для описания сцены; иначе индекс реплики в actions сообщения NPC.',
				example: 1,
			},
			s3_key: { type: 'string', required: true, unique: true },
			status: {
				type: 'enum',
				enumName: 'AiDialogueAudioStatus',
				variants: ['generating', 'ready', 'failed'],
				required: true,
				default: 'generating',
			},
			created_at: { type: 'createdAt' },
			updated_at: { type: 'updatedAt' },
		},
	},
	Lesson: {
		dtoProps: {},
		indexes: [{ fields: ['author_id'] }],
		dbFields: {
			id: { type: 'index' },
			author_id: {
				type: 'manyToOne',
				thisField: 'author_id',
				foreignTable: 'User',
				foreignField: 'id',
				required: true,
				onDelete: 'Cascade',
			},
			prompt: { type: 'string', required: true },
			title: { type: 'string', required: false },
			native_language_code: { type: 'enum', enumName: 'LanguageCode', variants: languagesArr, required: true },
			learning_language_code: { type: 'enum', enumName: 'LanguageCode', variants: languagesArr, required: true },
			content: { type: 'json', required: false },
			schema_version: { type: 'number', required: true, default: 1 },
			visibility: {
				type: 'enum',
				enumName: 'LessonVisibility',
				variants: ['private', 'public'],
				required: true,
				default: 'private',
			},
			status: {
				type: 'enum',
				enumName: 'LessonStatus',
				variants: ['pending', 'generating', 'ready', 'failed'],
				required: true,
				default: 'pending',
			},
			UserLesson: { type: 'oneToMany' },
			LessonExercise: { type: 'oneToMany' },
			created_at: { type: 'createdAt' },
			updated_at: { type: 'updatedAt' },
		},
	},
	UserLesson: {
		dtoProps: {},
		primaryKey: ['user_id', 'lesson_id'],
		indexes: [{ fields: ['lesson_id'] }],
		dbFields: {
			user_id: {
				type: 'manyToOne',
				thisField: 'user_id',
				foreignTable: 'User',
				foreignField: 'id',
				required: true,
				onDelete: 'Cascade',
			},
			lesson_id: {
				type: 'manyToOne',
				thisField: 'lesson_id',
				foreignTable: 'Lesson',
				foreignField: 'id',
				required: true,
				onDelete: 'Cascade',
			},
			added_at: { type: 'createdAt' },
		},
	},
	LessonExercise: {
		dtoProps: {},
		indexes: [{ fields: ['lesson_id', 'key'], unique: true }],
		dbFields: {
			id: { type: 'index' },
			lesson_id: {
				type: 'manyToOne',
				thisField: 'lesson_id',
				foreignTable: 'Lesson',
				foreignField: 'id',
				required: true,
				onDelete: 'Cascade',
			},
			key: { type: 'string', required: true },
			order_index: { type: 'number', required: true },
			ExerciseSentence: { type: 'oneToMany' },
		},
	},
	ExerciseSentence: {
		dtoProps: {},
		indexes: [{ fields: ['exercise_id', 'order_index'], unique: true }],
		dbFields: {
			id: { type: 'index' },
			exercise_id: {
				type: 'manyToOne',
				thisField: 'exercise_id',
				foreignTable: 'LessonExercise',
				foreignField: 'id',
				required: true,
				onDelete: 'Cascade',
			},
			text: { type: 'string', required: true },
			guidance: { type: 'string', required: false },
			order_index: { type: 'number', required: true },
			ExerciseSentenceTranslation: { type: 'oneToMany' },
			ExerciseSentenceProgress: { type: 'oneToMany' },
		},
	},
	ExerciseSentenceTranslation: {
		dtoProps: {},
		indexes: [{ fields: ['sentence_id', 'text'], unique: true }],
		dbFields: {
			id: { type: 'index' },
			sentence_id: {
				type: 'manyToOne',
				thisField: 'sentence_id',
				foreignTable: 'ExerciseSentence',
				foreignField: 'id',
				required: true,
				onDelete: 'Cascade',
			},
			text: { type: 'string', required: true },
			verdict: {
				type: 'enum',
				enumName: 'TranslationVerdict',
				variants: ['correct', 'off_target', 'incorrect'],
				required: true,
			},
			explanation: { type: 'string', required: false },
		},
	},
	ExerciseSentenceProgress: {
		dtoProps: {},
		primaryKey: ['user_id', 'sentence_id'],
		indexes: [{ fields: ['user_id', 'next_review_at'] }, { fields: ['sentence_id'] }],
		dbFields: {
			user_id: {
				type: 'manyToOne',
				thisField: 'user_id',
				foreignTable: 'User',
				foreignField: 'id',
				required: true,
				onDelete: 'Cascade',
			},
			sentence_id: {
				type: 'manyToOne',
				thisField: 'sentence_id',
				foreignTable: 'ExerciseSentence',
				foreignField: 'id',
				required: true,
				onDelete: 'Cascade',
			},
			// Версия прогресса пользователя по этому предложению. До первой попытки равна 0.
			// Каждая учтённая попытка увеличивает её на 1. Повторный запрос с прежней версией
			// игнорируется, даже если после ошибки предложение уже доступно для повторения.
			revision: { type: 'number', required: true, default: 0 },
			correct_streak: { type: 'number', required: true, default: 0 },
			next_review_at: { type: 'dateTime', required: false },
		},
	},
} satisfies BdConfig.Root
