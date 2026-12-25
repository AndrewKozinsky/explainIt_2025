import { CustomError } from 'infrastructure/exceptions/customErrors'
import { errorMessage } from 'infrastructure/exceptions/errorMessage'
import { ErrorStatusCode } from 'infrastructure/exceptions/errorStatusCode'
import { getS3EnvironmentPrefix, isS3EnvironmentSegment } from 'infrastructure/s3Adapter/environmentPrefix'

/** Ключ готовой обложки публичного сценария в текущем окружении. */
export function getPublicScenarioCoverKey(mode: string | undefined, slug: string): string {
	if (!isS3EnvironmentSegment(mode) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
		throw new CustomError(errorMessage.aiDialogue.invalidScenarioCoverKey, ErrorStatusCode.InternalServerError_500)
	}

	return `${getS3EnvironmentPrefix('ai-dialogue-public-scenarios-covers', mode)}${slug}.webp`
}
