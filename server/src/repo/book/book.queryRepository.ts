import { Injectable } from '@nestjs/common'
import { Language } from 'utils/languages'
import { PrismaService } from 'db/prisma.service'
import CatchDbError from 'infrastructure/exceptions/CatchDBErrors'
import { S3AdapterService } from 'infrastructure/s3Adapter/S3Adapter.service'
import { BookOutModel } from 'models/book/book.out.model'
import { Prisma } from 'prisma/generated/client'

type BookWithChapters = Prisma.BookGetPayload<{ include: { BookChapter: true } }>

function getBookAbout(book: BookWithChapters, locale: Language) {
	const translations = book.about_translations

	if (book.type === 'public' && translations && typeof translations === 'object' && !Array.isArray(translations)) {
		const text = translations[locale]
		if (typeof text === 'string' && text.trim()) return text
		if (typeof translations.en === 'string' && translations.en.trim()) return translations.en
	}

	return book.about
}

@Injectable()
export class BookQueryRepository {
	constructor(
		private prisma: PrismaService,
		private s3Adapter: S3AdapterService,
	) {}

	@CatchDbError()
	async getBookById(id: number) {
		const book = await this.prisma.book.findUnique({
			where: { id },
			include: {
				BookChapter: {
					orderBy: { created_at: 'asc' },
				},
			},
		})

		if (!book) {
			return null
		}

		return this.mapDbBookToOutBook(book)
	}

	@CatchDbError()
	async getUserBooks(userId: number) {
		const books = await this.prisma.book.findMany({
			where: { user_id: userId, type: 'private' },
			include: { BookChapter: { orderBy: { created_at: 'asc' } } },
		})

		return Promise.all(books.map((book) => this.mapDbBookToOutBook(book)))
	}

	@CatchDbError()
	async getPublicBooks(locale: Language) {
		const books = await this.prisma.book.findMany({
			where: { type: 'public' },
			include: { BookChapter: { orderBy: { id: 'asc' } } },
		})

		return Promise.all(books.map((book) => this.mapDbBookToOutBook(book, locale)))
	}

	@CatchDbError()
	async getPublicBookById(bookId: number, locale: Language) {
		const book = await this.prisma.book.findUnique({
			where: { id: bookId, type: 'public' },
			include: { BookChapter: { orderBy: { created_at: 'asc' } } },
		})

		if (!book) return null

		return this.mapDbBookToOutBook(book, locale)
	}

	async mapDbBookToOutBook(dbBook: BookWithChapters, locale: Language = 'en'): Promise<BookOutModel> {
		const coverUrl = dbBook.cover_file_s3_key ? await this.s3Adapter.getFileUrl(dbBook.cover_file_s3_key) : null

		return {
			id: dbBook.id,
			type: dbBook.type,
			author: dbBook.author,
			name: dbBook.name,
			about: getBookAbout(dbBook, locale),
			userId: dbBook.user_id,
			languageCode: dbBook.source_language_code,
			coverUrl,
			uploadCoverUrl: null,
			coverFileName: dbBook.cover_file_name,
			coverFileS3Key: dbBook.cover_file_s3_key,
			isCoverFileUploaded: dbBook.is_cover_file_uploaded,
			chapters: dbBook.BookChapter.map((chapter) => {
				return {
					id: chapter.id,
					bookId: dbBook.id,
					name: chapter.name,
					header: chapter.header,
					note: chapter.note,
				}
			}),
		}
	}
}
