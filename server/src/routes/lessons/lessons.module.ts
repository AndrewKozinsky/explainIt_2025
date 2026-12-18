import { Module } from '@nestjs/common'
import { CqrsModule } from '@nestjs/cqrs'
import { LessonRepository } from 'repo/lesson.repository'
import { LessonLibraryRepository } from 'repo/lessonLibrary.repository'
import { UserRepository } from 'repo/user.repository'
import { PrismaService } from 'db/prisma.service'
import { CreateLessonHandler } from 'features/lessons/CreateLesson.command'
import { CheckSessionCookieGuard } from 'infrastructure/guards/checkSessionCookie.guard'
import { LessonsController } from './lessons.controller'

@Module({
	imports: [CqrsModule],
	controllers: [LessonsController],
	providers: [
		PrismaService,
		UserRepository,
		CheckSessionCookieGuard,
		LessonRepository,
		LessonLibraryRepository,
		CreateLessonHandler,
	],
})
export class LessonsModule {}
