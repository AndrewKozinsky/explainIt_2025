'use client'

import { type ReactNode, useCallback, useMemo, useState } from 'react'
import { useRouter } from '@/i18n/routing'
import { AuthModalContext, type AuthModalMode } from '@/shared/api/auth/AuthModalContext'
import { useUser } from '@/shared/api/auth/UserProvider'
import AuthModal from './AuthModal'

export default function AuthModalProvider({ children }: { children: ReactNode }) {
	const [mode, setMode] = useState<AuthModalMode | null>(null)
	const user = useUser()
	const router = useRouter()

	const controls = useMemo(
		() => ({
			openAuthModal(mode: AuthModalMode) {
				if (!user) setMode(mode)
			},
		}),
		[user],
	)

	const closeModal = useCallback(() => setMode(null), [])

	function onLogin() {
		closeModal()
		router.refresh()
	}

	return (
		<AuthModalContext.Provider value={controls}>
			{children}
			{mode && !user && <AuthModal mode={mode} onModeChange={setMode} onClose={closeModal} onLogin={onLogin} />}
		</AuthModalContext.Provider>
	)
}
