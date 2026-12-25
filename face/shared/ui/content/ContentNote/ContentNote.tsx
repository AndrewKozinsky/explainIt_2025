import type { ReactNode } from 'react'
import './ContentNote.scss'

export default function ContentNote({ children }: { children: ReactNode }) {
	return <aside className='content-note'>{children}</aside>
}
