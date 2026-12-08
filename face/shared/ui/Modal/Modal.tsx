'use client'

import { type ReactNode, useLayoutEffect, useRef } from 'react'
import cn from 'classnames'
import CloseButton from '../formRelated/buttons/CloseButton/CloseButton'
import { useFixBodyScrolling } from './fn/fixBodyScrolling'
import './Modal.scss'

type ModalProps = {
	children: ReactNode
	isOpen: boolean
	close: () => void
	extraClass?: string
	'aria-label'?: string
	closeButtonLabel?: string
}

function Modal(props: ModalProps) {
	const { children, isOpen, close, extraClass, 'aria-label': ariaLabel, closeButtonLabel } = props
	const dialogRef = useRef<HTMLDialogElement>(null)

	useFixBodyScrolling(isOpen)

	useLayoutEffect(() => {
		const dialog = dialogRef.current
		if (!isOpen || !dialog) return

		const previousFocus = document.activeElement
		dialog.showModal()
		return () => {
			dialog.close()
			// React can remove the dialog before the browser restores focus.
			if (document.activeElement === document.body && previousFocus instanceof HTMLElement) {
				previousFocus.focus({ preventScroll: true })
			}
		}
	}, [isOpen])

	if (!isOpen) return null

	return (
		<dialog
			ref={dialogRef}
			className='modal'
			aria-label={ariaLabel}
			onCancel={(event) => {
				event.preventDefault()
				close()
			}}
			onClick={close}
		>
			<div
				className={cn('modal__body', extraClass)}
				onClick={(e) => {
					e.stopPropagation()
				}}
			>
				<div className='modal__close-button-wrapper'>
					<CloseButton onClick={close} extraClass='modal__close-button' aria-label={closeButtonLabel} />
				</div>
				{children}
			</div>
		</dialog>
	)
}

export default Modal
