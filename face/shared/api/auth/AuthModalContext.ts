'use client'

import { createContext, useContext } from 'react'

export type AuthModalMode = 'login' | 'register'

type AuthModalControls = {
	openAuthModal: (mode: AuthModalMode) => void
}

export const AuthModalContext = createContext<AuthModalControls | null>(null)

export function useAuthModal() {
	const controls = useContext(AuthModalContext)
	if (!controls) {
		throw new Error('useAuthModal requires AuthModalProvider')
	}

	return controls
}
