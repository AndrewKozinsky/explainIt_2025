'use client'

import { useLayoutEffect, useRef, type RefObject, type TextareaHTMLAttributes } from 'react'
import cn from 'classnames'
import './UnderlinedInput.scss'

type UnderlinedInputProps = Omit<
	TextareaHTMLAttributes<HTMLTextAreaElement>,
	'rows' | 'value' | 'defaultValue' | 'onKeyDown' | 'onChange'
> & {
	inputRef?: RefObject<HTMLTextAreaElement | null>
	value: string
	onChange: (value: string) => void
	onEnter: () => void
}

function resize(field: HTMLTextAreaElement) {
	field.style.height = 'auto'
	field.style.height = field.scrollHeight + field.offsetHeight - field.clientHeight + 'px'
}

/** Поле растёт по высоте при переносе текста. Enter выполняет действие без вставки новой строки. */
export default function UnderlinedInput(props: UnderlinedInputProps) {
	const localRef = useRef<HTMLTextAreaElement>(null)
	const { inputRef = localRef, value, onChange, onEnter, className, ...rest } = props

	useLayoutEffect(() => {
		resize(inputRef.current!)
	}, [inputRef, value, rest.placeholder])

	useLayoutEffect(() => {
		const field = inputRef.current!
		let width = field.clientWidth
		const observer = new ResizeObserver(() => {
			if (width === field.clientWidth) return
			width = field.clientWidth
			resize(field)
		})
		observer.observe(field)
		return () => observer.disconnect()
	}, [inputRef])

	return (
		<textarea
			{...rest}
			ref={inputRef}
			rows={1}
			className={cn('underlined-input', className)}
			value={value}
			onChange={(event) => onChange(event.target.value.replace(/[\r\n]+/g, ' '))}
			onKeyDown={(event) => {
				if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
				event.preventDefault()
				if (!event.repeat) onEnter()
			}}
		/>
	)
}
