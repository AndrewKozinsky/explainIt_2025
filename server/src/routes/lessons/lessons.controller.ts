import { Body, Controller, HttpCode, HttpStatus, Post, Req, UseGuards } from '@nestjs/common'
import { CommandBus } from '@nestjs/cqrs'
import { ApiAcceptedResponse, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { Request } from 'express'
import { CreatedLesson, CreateLessonInput } from 'routes/lessons/input/createLesson.input'
import { CreateLessonCommand } from 'features/lessons/CreateLesson.command'
import { CheckSessionCookieGuard } from 'infrastructure/guards/checkSessionCookie.guard'

@ApiTags('Lessons')
@Controller('lessons')
@UseGuards(CheckSessionCookieGuard)
export class LessonsController {
	constructor(private readonly commands: CommandBus) {}

	@Post()
	@HttpCode(HttpStatus.ACCEPTED)
	@ApiOperation({ summary: 'Запустить фоновую генерацию урока и упражнений' })
	@ApiAcceptedResponse({ type: CreatedLesson })
	@ApiResponse({ status: 402, description: 'Баланс исчерпан' })
	create(@Req() request: Request, @Body() input: CreateLessonInput): Promise<CreatedLesson> {
		return this.commands.execute(new CreateLessonCommand(request.user!.id, input))
	}
}
