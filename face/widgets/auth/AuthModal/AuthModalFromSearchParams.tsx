'use client'

import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useAuthModal } from '@/shared/api/auth/AuthModalContext'

export default function AuthModalFromSearchParams() {
	const searchParams = useSearchParams()
	const { openAuthModal } = useAuthModal()

	useEffect(() => {
		const url = new URL(window.location.href)
		const mode = url.searchParams.get('auth')
		if (mode !== 'login' && mode !== 'register') return

		openAuthModal(mode)
		url.searchParams.delete('auth')
		window.history.replaceState(null, '', url.href)
	}, [searchParams, openAuthModal])

	return null
}
