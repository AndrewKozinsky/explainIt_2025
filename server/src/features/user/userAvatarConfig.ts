import { getS3EnvironmentPrefix } from 'infrastructure/s3Adapter/environmentPrefix'

export const USER_AVATAR_MAX_UPLOAD_BYTES = 30 * 1024 * 1024
export const USER_AVATAR_MAX_INPUT_PIXELS = 80_000_000
export const USER_AVATAR_SHORT_SIDE = 512

export function getUserAvatarUploadPrefix(config: { mode?: string }) {
	return getS3EnvironmentPrefix('user-avatars/uploads', config.mode)
}

export function isUserAvatarUploadKey(key: string, prefix: string) {
	if (!key.startsWith(prefix)) return false

	return /^[1-9]\d*\/[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.webp$/.test(
		key.slice(prefix.length),
	)
}
