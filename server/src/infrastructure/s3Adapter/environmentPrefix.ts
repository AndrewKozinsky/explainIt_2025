import { CustomError } from 'infrastructure/exceptions/customErrors'
import { errorMessage } from 'infrastructure/exceptions/errorMessage'
import { ErrorStatusCode } from 'infrastructure/exceptions/errorStatusCode'

export function isS3EnvironmentSegment(mode: string | undefined): mode is string {
	return !!mode && /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(mode)
}

export function getS3EnvironmentPrefix(basePath: string, mode: string | undefined): string {
	if (!isS3EnvironmentSegment(mode)) {
		throw new CustomError(errorMessage.unknownError, ErrorStatusCode.InternalServerError_500)
	}

	return `${basePath}/${mode}/`
}
