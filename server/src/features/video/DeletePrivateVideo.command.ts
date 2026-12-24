import { CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import { VideoRepository } from 'repo/video/video.repository'
import { CustomError } from 'infrastructure/exceptions/customErrors'
import { errorMessage } from 'infrastructure/exceptions/errorMessage'
import { ErrorStatusCode } from 'infrastructure/exceptions/errorStatusCode'
import { S3AdapterService } from 'infrastructure/s3Adapter/S3Adapter.service'

type DeletePrivateVideoInput = {
	id: number
}

export class DeletePrivateVideoCommand implements ICommand {
	constructor(
		public userId: number,
		public deleteVideoInput: DeletePrivateVideoInput,
	) {}
}

@CommandHandler(DeletePrivateVideoCommand)
export class DeletePrivateVideoHandler implements ICommandHandler<DeletePrivateVideoCommand> {
	constructor(
		private videoRepository: VideoRepository,
		private s3Adapter: S3AdapterService,
	) {}

	async execute(command: DeletePrivateVideoCommand) {
		const { userId, deleteVideoInput } = command

		const video = await this.videoRepository.getVideoOwnerAndUrlByVideoId(deleteVideoInput.id)
		if (!video) {
			throw new CustomError(errorMessage.video.notFound, ErrorStatusCode.NotFound_404)
		}

		if (video.userId !== userId) {
			throw new CustomError(errorMessage.user.isNotOwner, ErrorStatusCode.Forbidden_403)
		}

		if (video.fileS3Key) {
			try {
				await this.s3Adapter.deleteFile(video.fileS3Key)
			} catch {
				throw new CustomError(errorMessage.unknownError, ErrorStatusCode.InternalServerError_500)
			}
		}

		await this.videoRepository.deleteVideoById(deleteVideoInput.id)

		return true
	}
}
