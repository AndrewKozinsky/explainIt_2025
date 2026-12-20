'use client'

import React, { useLayoutEffect } from 'react'
import './UnderlinedInput.scss'

type AutoGrowingInputProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
	inputRef: React.RefObject<HTMLTextAreaElement | null>
}

export function AutoGrowingInput({ inputRef, ...props }: AutoGrowingInputProps) {
	useLayoutEffect(() => {
		const field = inputRef.current!

		function resize() {
			field.style.height = 'auto'
			field.style.height = field.scrollHeight + field.offsetHeight - field.clientHeight + 'px'
		}

		resize()

		let width = field.clientWidth

		const observer = new ResizeObserver(() => {
			if (width === field.clientWidth) return
			width = field.clientWidth
			resize()
		})

		observer.observe(field)
		return () => observer.disconnect()
	}, [inputRef, props.value])

	return (
		<textarea
			{...props}
			ref={inputRef}
			rows={1}
			className={`underlined-input underlined-input--auto ${props.className ?? ''}`}
		/>
	)
}

type UnderlinedInputProps = {
	inputProps?: React.InputHTMLAttributes<HTMLInputElement>
}

/** Однострочное поле крупным шрифтом без рамки: границу поля обозначает только линия снизу. */
function UnderlinedInput({ inputProps }: UnderlinedInputProps) {
	return <input className='underlined-input' {...inputProps} />
}

export default UnderlinedInput
