import { ReactNode } from 'react'
import MePage from '@/_pages/me/MePage/MePage'
import { getCurrentUser } from '@/shared/api/auth/getCurrentUser'

type LayoutProps = {
	children: ReactNode
}

async function Layout({ children }: LayoutProps) {
	const user = await getCurrentUser()
	return user ? children : <MePage isGuest />
}

export default Layout
