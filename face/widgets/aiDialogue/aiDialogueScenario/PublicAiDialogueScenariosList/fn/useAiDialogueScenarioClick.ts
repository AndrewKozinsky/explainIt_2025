'use client'

import { useCallback, useContext, useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useLocale } from 'next-intl'
import { aiDialogueQueryKeys } from '@/entities/aiDialogue/AiDialogueQueryFacade'
import { aiDialogueService } from '@/entities/aiDialogue/AiDialogueService'
import { useAiDialogueLearningLanguage } from '@/entities/aiDialogueScenario/lib/useAiDialogueLearningLanguage'
import { useRouter } from '@/i18n/routing'
import { useAuthModal } from '@/shared/api/auth/AuthModalContext'
import { useUser } from '@/shared/api/auth/UserProvider'
import { capturePosthogEvent } from '@/shared/posthog/posthogEvents'
import { NotificationContext } from '@/shared/ui/Notification/fn/context'
import { LanguageCode } from '@/shared/utils/languages'
import { pageUrls } from '@/shared/utils/pageUrls'
import type { StartDialogueOptions } from './useStartDialogueOptions'

/**
 * Хук клика по карточке сценария диалога.
 *
 * Клик открывает окно входа для гостя или окно запуска для авторизованного пользователя.
 * При запуске хук повторно проверяет вход, создаёт диалог и переходит к нему.
 */
export function useAiDialogueScenarioClick() {
	const router = useRouter()
	const { openAuthModal } = useAuthModal()
	const user = useUser()
	const locale = useLocale()
	const { language: practiceLanguage } = useAiDialogueLearningLanguage()
	const { notify } = useContext(NotificationContext)
	const queryClient = useQueryClient()

	const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
	const [selectedScenarioId, setSelectedScenarioId] = useState<number | null>(null)
	const [creatingScenarioId, setCreatingScenarioId] = useState<number | null>(null)
	const isCreating = useRef(false)

	const closeLoginModal = useCallback(function () {
		setIsLoginModalOpen(false)
	}, [])

	const onScenarioClick = useCallback(
		function (scenarioId: number) {
			if (isCreating.current) return

			if (!user) {
				setIsLoginModalOpen(true)
				return
			}

			setSelectedScenarioId(scenarioId)
			capturePosthogEvent({ name: 'scenario_opened', scenario_id: scenarioId })
		},
		[user],
	)

	const closeScenarioModal = useCallback(function () {
		if (!isCreating.current) setSelectedScenarioId(null)
	}, [])

	const onStartDialogue = useCallback(
		async function (options: StartDialogueOptions) {
			if (isCreating.current || selectedScenarioId === null) return

			if (!user) {
				setSelectedScenarioId(null)
				setIsLoginModalOpen(true)
				return
			}

			isCreating.current = true
			setCreatingScenarioId(selectedScenarioId)

			try {
				const result = await aiDialogueService.createDialogue({
					scenarioId: selectedScenarioId,
					sourceLanguageCode: practiceLanguage,
					cefrLevel: options.cefrLevel,
					mode: options.mode,
					illustrationStyleId: options.illustrationStyleId,
					userScenarioAmendment: options.userScenarioAmendment,
					targetLanguageCode: locale as LanguageCode,
				})

				if (result.error) {
					notify({ type: 'error', message: result.error })
					return
				}

				if (result.errors && result.errors.length > 0) {
					const text = result.errors.map((e) => `${e.field}: ${e.messages.join(', ')}`).join('; ')
					notify({ type: 'error', message: text })
					return
				}

				if (result.data) {
					capturePosthogEvent({
						name: 'dialogue_started',
						dialogue_id: result.data.id,
						scenario_id: selectedScenarioId,
						practice_language: practiceLanguage,
						cefr_level: options.cefrLevel ?? null,
						illustration_style_id: options.illustrationStyleId,
						has_scenario_amendment: Boolean(options.userScenarioAmendment?.trim()),
					})

					await queryClient.invalidateQueries({ queryKey: aiDialogueQueryKeys.list() })

					setSelectedScenarioId(null)
					router.push(pageUrls.aiDialogues.dialog(result.data.id).path)
				}
			} finally {
				isCreating.current = false
				setCreatingScenarioId(null)
			}
		},
		[selectedScenarioId, user, locale, practiceLanguage, notify, queryClient, router],
	)

	const onLoginClick = useCallback(
		function () {
			closeLoginModal()
			openAuthModal('login')
		},
		[closeLoginModal, openAuthModal],
	)

	const onRegisterClick = useCallback(
		function () {
			closeLoginModal()
			openAuthModal('register')
		},
		[closeLoginModal, openAuthModal],
	)

	return {
		practiceLanguage,
		onScenarioClick,
		selectedScenarioId,
		closeScenarioModal,
		onStartDialogue,
		creatingScenarioId,
		isLoginModalOpen,
		closeLoginModal,
		onLoginClick,
		onRegisterClick,
	}
}
