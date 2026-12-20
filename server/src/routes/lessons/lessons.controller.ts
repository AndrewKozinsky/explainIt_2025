import {
	Body,
	Controller,
	Delete,
	Get,
	Header,
	Param,
	ParseIntPipe,
	HttpCode,
	HttpStatus,
	Post,
	Req,
	UseGuards,
} from '@nestjs/common'
import { CommandBus } from '@nestjs/cqrs'
import { ApiTags } from '@nestjs/swagger'
import { Request } from 'express'
import { CreatedLesson, CreateLessonInput } from 'routes/lessons/input/createLesson.input'
import { CreateLessonCommand } from 'features/lessons/CreateLesson.command'
import { DeleteLessonCommand } from 'features/lessons/DeleteLesson.command'
import { GetLessonCommand } from 'features/lessons/GetLesson.command'
import { GetUserLessonsCommand } from 'features/lessons/GetUserLessons.command'
import { CheckSessionCookieGuard } from 'infrastructure/guards/checkSessionCookie.guard'
import type { LessonListItem, LessonOutModel } from 'models/lessons/lesson.out.model'
import { ApiCreateLesson, ApiDeleteLesson, ApiGetLesson, ApiGetLessons } from './openAPI.decorators'

@ApiTags('Lessons')
@Controller('lessons')
@UseGuards(CheckSessionCookieGuard)
export class LessonsController {
	constructor(private readonly commands: CommandBus) {}

	@ApiGetLessons()
	@Header('Cache-Control', 'private, no-store')
	@Get()
	list(@Req() request: Request): Promise<LessonListItem[]> {
		return this.commands.execute(new GetUserLessonsCommand(request.user!.id))
	}

	@ApiGetLesson()
	@Header('Cache-Control', 'private, no-store')
	@Get(':id')
	getLesson(@Req() request: Request, @Param('id', ParseIntPipe) id: number): Promise<LessonOutModel> {
		return this.commands.execute(new GetLessonCommand(request.user!.id, id))
	}

	@ApiDeleteLesson()
	@HttpCode(HttpStatus.NO_CONTENT)
	@Delete(':id')
	remove(@Req() request: Request, @Param('id', ParseIntPipe) id: number): Promise<void> {
		return this.commands.execute(new DeleteLessonCommand(request.user!.id, id))
	}

	@ApiCreateLesson()
	@HttpCode(HttpStatus.ACCEPTED)
	@Post()
	create(@Req() request: Request, @Body() input: CreateLessonInput): Promise<CreatedLesson> {
		return this.commands.execute(new CreateLessonCommand(request.user!.id, input))
	}
}
