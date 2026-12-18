import {
	Body,
	Controller,
	Delete,
	Get,
	Header,
	NotFoundException,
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
import { LessonLibraryRepository } from 'repo/lessonLibrary.repository'
import { CreatedLesson, CreateLessonInput } from 'routes/lessons/input/createLesson.input'
import { CreateLessonCommand } from 'features/lessons/CreateLesson.command'
import { CheckSessionCookieGuard } from 'infrastructure/guards/checkSessionCookie.guard'
import { ApiCreateLesson, ApiDeleteLesson, ApiGetLessons } from './openAPI.decorators'

@ApiTags('Lessons')
@Controller('lessons')
@UseGuards(CheckSessionCookieGuard)
export class LessonsController {
	constructor(
		private readonly commands: CommandBus,
		private readonly library: LessonLibraryRepository,
	) {}

	@ApiGetLessons()
	@Header('Cache-Control', 'private, no-store')
	@Get()
	list(@Req() request: Request) {
		return this.library.list(request.user!.id)
	}

	@ApiDeleteLesson()
	@HttpCode(HttpStatus.NO_CONTENT)
	@Delete(':id')
	async remove(@Req() request: Request, @Param('id', ParseIntPipe) id: number) {
		if (!(await this.library.remove(request.user!.id, id))) throw new NotFoundException()
	}

	@ApiCreateLesson()
	@HttpCode(HttpStatus.ACCEPTED)
	@Post()
	create(@Req() request: Request, @Body() input: CreateLessonInput): Promise<CreatedLesson> {
		return this.commands.execute(new CreateLessonCommand(request.user!.id, input))
	}
}
