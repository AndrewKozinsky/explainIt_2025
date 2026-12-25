import { type ReactNode, useState } from 'react'
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query'
import { NextIntlClientProvider } from 'next-intl'
import AiDialoguePage from '@/_pages/aiDialogue/AiDialoguePage/AiDialoguePage'
import AiDialoguesPage from '@/_pages/aiDialogues/AiDialoguesPage/AiDialoguesPage'
import { userQueries } from '@/entities/user/UserQueryFacade'
import type { UserModel } from '@/entities/user/UserService'
import enAiDialogueMessages from '@/messages/en/aiDialogue.json'
import enaiDialogueForm from '@/messages/en/aiDialogueForm.json'
import enaiDialogueMessages from '@/messages/en/aiDialogueMessages.json'
import enaiDialoguePage from '@/messages/en/aiDialoguePage.json'
import enaiDialogueScenariosList from '@/messages/en/aiDialogueScenariosList.json'
import enaiDialogueSettings from '@/messages/en/aiDialogueSettings.json'
import enaiDialoguesPage from '@/messages/en/aiDialoguesPage.json'
import enauth from '@/messages/en/auth.json'
import enbalanceExhaustedNotice from '@/messages/en/balanceExhaustedNotice.json'
import endictionary from '@/messages/en/dictionary.json'
import enfileDropzone from '@/messages/en/fileDropzone.json'
import enmePage from '@/messages/en/mePage.json'
import enpageUrls from '@/messages/en/pageUrls.json'
import enuserAiDialogues from '@/messages/en/userAiDialogues.json'
import ruAiDialogueMessages from '@/messages/ru/aiDialogue.json'
import ruaiDialogueForm from '@/messages/ru/aiDialogueForm.json'
import ruaiDialogueMessages from '@/messages/ru/aiDialogueMessages.json'
import ruaiDialoguePage from '@/messages/ru/aiDialoguePage.json'
import ruaiDialogueScenariosList from '@/messages/ru/aiDialogueScenariosList.json'
import ruaiDialogueSettings from '@/messages/ru/aiDialogueSettings.json'
import ruaiDialoguesPage from '@/messages/ru/aiDialoguesPage.json'
import ruauth from '@/messages/ru/auth.json'
import rubalanceExhaustedNotice from '@/messages/ru/balanceExhaustedNotice.json'
import rudictionary from '@/messages/ru/dictionary.json'
import rufileDropzone from '@/messages/ru/fileDropzone.json'
import rumePage from '@/messages/ru/mePage.json'
import rupageUrls from '@/messages/ru/pageUrls.json'
import ruuserAiDialogues from '@/messages/ru/userAiDialogues.json'
import { UserProvider } from '@/shared/api/auth/UserProvider'
import { NotificationContext, type NotifyArg } from '@/shared/ui/Notification/fn/context'
import AuthModalProvider from '@/widgets/auth/AuthModal/AuthModalProvider'

// Переводы настоящей страницы сценариев и её модального окна.
const enMessages = {
	aiDialoguePage: enaiDialoguePage,
	aiDialogueForm: enaiDialogueForm,
	aiDialogueSettings: enaiDialogueSettings,
	aiDialogueMessages: enaiDialogueMessages,
	dictionary: endictionary,
	fileDropzone: enfileDropzone,
	mePage: enmePage,

	aiDialogue: enAiDialogueMessages,
	aiDialogueScenariosList: enaiDialogueScenariosList,
	aiDialoguesPage: enaiDialoguesPage,
	pageUrls: enpageUrls,
	userAiDialogues: enuserAiDialogues,
	balanceExhaustedNotice: enbalanceExhaustedNotice,
	auth: enauth,
}
const ruMessages = {
	aiDialoguePage: ruaiDialoguePage,
	aiDialogueForm: ruaiDialogueForm,
	aiDialogueSettings: ruaiDialogueSettings,
	aiDialogueMessages: ruaiDialogueMessages,
	dictionary: rudictionary,
	fileDropzone: rufileDropzone,
	mePage: rumePage,

	aiDialogue: ruAiDialogueMessages,
	aiDialogueScenariosList: ruaiDialogueScenariosList,
	aiDialoguesPage: ruaiDialoguesPage,
	pageUrls: rupageUrls,
	userAiDialogues: ruuserAiDialogues,
	balanceExhaustedNotice: rubalanceExhaustedNotice,
	auth: ruauth,
}

const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } })
const user: UserModel = {
	id: 7,
	email: 'fixture@example.test',
	isUserConfirmed: true,
	balance: 100,
	gender: 'MALE',
	avatarPresetId: 'male-1',
	avatarUrl: '',
	uploadedAvatarUrl: null,
	preferences: {},
}

/** Настоящая страница и её клиентские слои; HTTP подменяет Playwright. */
export default function ScenarioPageFixture() {
	const [notification, notify] = useState<NotifyArg | null>(null)

	return (
		<FixtureProviders>
			<NotificationContext.Provider value={{ notify }}>
				<main style={{ maxWidth: 1200, margin: '40px auto', padding: '0 20px' }}>
					{notification && <p role='alert'>{notification.message}</p>}
					{new URLSearchParams(location.search).has('exam-page') ? (
						<AiDialoguePage dialogueId='42' />
					) : (
						<AiDialoguesPage />
					)}
				</main>
			</NotificationContext.Provider>
		</FixtureProviders>
	)
}

function FixtureProviders({ children }: { children: ReactNode }) {
	const locale = new URLSearchParams(location.search).get('locale') === 'en' ? 'en' : 'ru'

	return (
		<NextIntlClientProvider
			locale={locale}
			messages={locale === 'en' ? enMessages : ruMessages}
			timeZone='Asia/Yekaterinburg'
		>
			<QueryClientProvider client={client}>
				<FixtureUserProvider>{children}</FixtureUserProvider>
			</QueryClientProvider>
		</NextIntlClientProvider>
	)
}

function FixtureUserProvider({ children }: { children: ReactNode }) {
	const params = new URLSearchParams(location.search)
	const authenticated = params.has('authenticated')
	const loadProfile = authenticated && params.has('user-preferences')
	const profile = useQuery({ ...userQueries.getMe(), enabled: loadProfile })
	if (loadProfile && !profile.data) return null

	return (
		<UserProvider user={loadProfile ? (profile.data ?? null) : authenticated ? user : null}>
			<AuthModalProvider>{children}</AuthModalProvider>
		</UserProvider>
	)
}
