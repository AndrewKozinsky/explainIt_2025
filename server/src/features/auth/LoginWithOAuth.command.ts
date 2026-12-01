import { CommandBus, CommandHandler, ICommand, ICommandHandler } from '@nestjs/cqrs'
import axios from 'axios'
import { Request } from 'express'
import { UserQueryRepository } from 'repo/user.queryRepository'
import { UserRepository } from 'repo/user.repository'
import { OAuthProviderType } from 'routes/auth/inputs/loginWithOAuth.input'
import { getInitialBalanceInMicrodollars } from 'features/billing/initialBalance'
import { CustomError } from 'infrastructure/exceptions/customErrors'
import { errorMessage } from 'infrastructure/exceptions/errorMessage'
import { ErrorStatusCode } from 'infrastructure/exceptions/errorStatusCode'
import { MainConfigService } from 'infrastructure/mainConfig/mainConfig.service'
import { PosthogService } from 'infrastructure/posthog/posthog.service'
import { UserOutModel } from 'models/user/user.out.model'
const qs = require('qs')

type LoginWithOAuthInput = {
	providerType: OAuthProviderType
	code: string
}

type UserDataFromProvider = {
	email: string
	name: string
}

export class LoginWithOAuthCommand implements ICommand {
	constructor(
		public input: {
			request: Request
			loginWithOAuthInput: LoginWithOAuthInput
			clientIP: string
			clientName: string
			// I want to pass specified email and name for seeding a database
			overrideDataFromProvider?: UserDataFromProvider
		},
	) {}
}

@CommandHandler(LoginWithOAuthCommand)
export class LoginWithOAuthHandler implements ICommandHandler<LoginWithOAuthCommand> {
	constructor(
		private userRepository: UserRepository,
		private userQueryRepository: UserQueryRepository,
		private mainConfigService: MainConfigService,
		private commandBus: CommandBus,
		private posthogService: PosthogService,
	) {}

	async execute(command: LoginWithOAuthCommand) {
		const { request, loginWithOAuthInput, clientIP, clientName, overrideDataFromProvider } = command.input

		const { email } = await this.getUserDataFromOAuthCode(
			loginWithOAuthInput,
			overrideDataFromProvider,
			request.headers.origin,
		)

		const user = await this.userRepository.getUserByEmail(email)

		if (!user) {
			const createdUser = await this.userRepository.createUserByEmail(email)

			if (!createdUser) {
				throw new CustomError(errorMessage.unknownDbError, ErrorStatusCode.InternalServerError_500)
			}

			await this.userRepository.updateUser(createdUser.id, {
				balance: getInitialBalanceInMicrodollars(this.mainConfigService),
			})
			await this.posthogService.captureUserRegistered(createdUser.id, loginWithOAuthInput.providerType)
		} else {
			if (!user.isUserConfirmed) {
				await this.userRepository.updateUser(user.id, { is_user_confirmed: true })
				// Пользователь начал регистрацию по почте, но не подтвердил её, а вошёл через OAuth:
				// регистрация завершается здесь.
				await this.posthogService.captureUserRegistered(user.id, loginWithOAuthInput.providerType)
			}
		}

		const outUser = await this.userQueryRepository.getUserByEmail(email)
		if (!outUser) {
			throw new CustomError(errorMessage.unknownDbError, ErrorStatusCode.InternalServerError_500)
		}

		return await this.saveSession(request, outUser, clientIP, clientName)
	}

	async getUserDataFromOAuthCode(
		loginWithOAuthInput: LoginWithOAuthInput,
		overrideDataFromProvider?: UserDataFromProvider,
		requestOrigin?: string,
	): Promise<UserDataFromProvider> {
		if (overrideDataFromProvider) {
			return overrideDataFromProvider
		}

		const { code, providerType } = loginWithOAuthInput

		let accessToken = await this.getAccessToken(code, providerType, requestOrigin)

		if (!accessToken) {
			throw new CustomError(errorMessage.cannotGetAccessTokenForOAuthProvider, ErrorStatusCode.BadRequest_400)
		}

		let userData = await this.getUserDataFromOAuthProvider(accessToken, providerType)

		if (!userData) {
			throw new CustomError(
				errorMessage.cannotGetUserDataFromOAuthProvider,
				ErrorStatusCode.InternalServerError_500,
			)
		}

		return userData
	}

	async getAccessToken(code: string, providerType: OAuthProviderType, requestOrigin?: string) {
		const getAccessTokenMapper: Record<OAuthProviderType, (code: string) => Promise<null | string>> = {
			github: this.getAccessTokenForGitHub.bind(this),
			google: (code) => this.getAccessTokenForGoogle(code, requestOrigin),
			yandex: this.getAccessTokenForYandex.bind(this),
		}

		try {
			return await getAccessTokenMapper[providerType](code)
		} catch (error: unknown) {
			// console.log(error)
			return null
		}
	}

	async getAccessTokenForGitHub(code: string) {
		const { clientId, clientSecret } = this.mainConfigService.get().oauth.github
		const requestUrl = `https://github.com/login/oauth/access_token?client_id=${clientId}&client_secret=${clientSecret}&code=${code}`

		const getGitHubAccessTokenResp = await axios.post(
			requestUrl,
			{},
			{
				headers: {
					Accept: 'application/json',
				},
			},
		)

		return getGitHubAccessTokenResp.data.access_token
	}

	async getAccessTokenForGoogle(code: string, requestOrigin?: string) {
		const { oauth, site } = this.mainConfigService.get()
		const { clientId, clientSecret, redirectUrl } = oauth.google
		const redirectUri = this.getGoogleRedirectUri(site.domainRootWithProtocol, redirectUrl, requestOrigin)
		if (!redirectUri || !clientId || !clientSecret) return null

		const data = new URLSearchParams({
			client_id: clientId,
			client_secret: clientSecret,
			code,
			grant_type: 'authorization_code',
			redirect_uri: redirectUri,
		})
		const getGoogleAccessTokenResp = await axios.post('https://oauth2.googleapis.com/token', data)

		return getGoogleAccessTokenResp.data.access_token
	}

	private getGoogleRedirectUri(siteUrl: string, legacyRedirectUrl?: string, requestOrigin?: string) {
		const siteOrigin = new URL(siteUrl)
		const callbackPath = '/auth/oauth/google-verification-code'
		if (requestOrigin === undefined) {
			return legacyRedirectUrl || new URL(callbackPath, siteOrigin).href
		}

		const origin = URL.parse(requestOrigin)
		if (!origin || origin.origin !== requestOrigin || origin.protocol !== siteOrigin.protocol) return null

		const isLoopback = ['localhost', '127.0.0.1', '[::1]'].includes(siteOrigin.hostname)
		const validHost = isLoopback
			? origin.hostname === siteOrigin.hostname
			: origin.hostname === siteOrigin.hostname || origin.hostname === `www.${siteOrigin.hostname}`
		if (!validHost || (!isLoopback && origin.port !== siteOrigin.port)) return null

		return new URL(callbackPath, origin).href
	}

	async getAccessTokenForYandex(code: string) {
		const { clientId, clientSecret } = this.mainConfigService.get().oauth.yandex

		const data = qs.stringify({
			grant_type: 'authorization_code',
			code,
			client_id: clientId, // optional if using Basic Auth
			client_secret: clientSecret, // optional if using Basic Auth
		})

		const getYandexAccessTokenResp = await axios.post('https://oauth.yandex.ru/token', data, {
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded',
				'Content-Length': Buffer.byteLength(data),
			},
		})

		return getYandexAccessTokenResp.data.access_token
	}

	async getUserDataFromOAuthProvider(
		accessToken: string,
		providerType: OAuthProviderType,
	): Promise<null | UserDataFromProvider> {
		const getUserDataMapper: Record<
			OAuthProviderType,
			(accessToken: string) => Promise<null | UserDataFromProvider>
		> = {
			github: this.getUserDataFromGitHub,
			google: this.getUserDataFromGoogle,
			yandex: this.getUserDataFromYandex,
		}

		try {
			return await getUserDataMapper[providerType](accessToken)
		} catch (error: unknown) {
			console.log(error)
			return null
		}
	}

	async getUserDataFromGitHub(accessToken: string) {
		const getGitHubAccessTokenResp = await axios.get('https://api.github.com/user', {
			headers: {
				Accept: 'application/json',
				Authorization: `Bearer ${accessToken}`,
			},
		})

		const { name, email } = getGitHubAccessTokenResp.data
		if (!email) return null

		return {
			name,
			email: email.toLowerCase(),
		}
	}

	async getUserDataFromGoogle(accessToken: string) {
		const getGoogleAccessTokenResp = await axios.get('https://www.googleapis.com/oauth2/v2/userinfo', {
			headers: {
				Accept: 'application/json',
				Authorization: `Bearer ${accessToken}`,
			},
		})

		const { name, email } = getGoogleAccessTokenResp.data
		if (!email) return null

		return {
			name,
			email: email.toLowerCase(),
		}
	}

	async getUserDataFromYandex(accessToken: string) {
		const config = {
			oauthToken: accessToken,
			format: 'json', // optional - can be 'json', 'xml', or 'jwt'
		}

		const params = new URLSearchParams()
		if (config.format) params.append('format', config.format)

		const getYandexAccessTokenResp = await axios.get('https://login.yandex.ru/info', {
			params: params,
			headers: {
				Authorization: `OAuth ${config.oauthToken}`,
			},
		})

		// Emails is an array. There may be troubles ahead because I will take the first email
		const { real_name, emails } = getYandexAccessTokenResp.data
		if (!emails.length) return null

		return {
			name: real_name,
			email: emails[0].toLowerCase(),
		}
	}

	async saveSession(req: Request, user: UserOutModel, clientIP: string, clientName: string) {
		return new Promise((resolve, reject) => {
			if (!req.session) {
				throw new CustomError(errorMessage.noSessionObject, ErrorStatusCode.InternalServerError_500)
			}

			req.session.userId = user.id
			req.session.clientIP = clientIP
			req.session.clientName = clientName

			req.session.save((err) => {
				if (err) {
					console.log(err)

					return reject(
						new CustomError(errorMessage.cannotSaveSession, ErrorStatusCode.InternalServerError_500),
					)
				}

				resolve(user)
			})
		})
	}
}
