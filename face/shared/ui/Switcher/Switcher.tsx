import type { ReactNode } from 'react'
import cn from 'classnames'
import BaseButton from '@/shared/ui/formRelated/buttons/BaseButton/BaseButton'
import LabelWithField from '@/shared/ui/formRelated/LabelWithField/LabelWithField'
import './Switcher.scss'

export type SwitcherItem = {
	content: ReactNode
	ariaLabel?: string
	onClick: () => void
	isCurrent: boolean
}

type SwitcherProps = {
	label?: string
	className?: string
	type: 'fit' | 'block'
	orientation: 'horizontal' | 'vertical'
	size?: 'small' | 'medium' | 'big'
	widePaddings?: boolean
	items: SwitcherItem[]
	disabled?: boolean
}

function Switcher(props: SwitcherProps) {
	const { label, className, type, orientation, size = 'medium', widePaddings, items, disabled } = props

	return (
		<LabelWithField label={label}>
			<div
				role={label ? 'group' : undefined}
				aria-label={label}
				className={cn(
					'switcher',
					`switcher--size-${size}`,
					'switcher--' + orientation,
					'switcher--' + type,
					widePaddings && 'switcher--wide-paddings',
					className,
				)}
			>
				{items.map((item, i) => {
					return <SwitcherButton item={item} disabled={disabled} key={i} />
				})}
			</div>
		</LabelWithField>
	)
}

export default Switcher

type SwitcherButtonProps = {
	item: SwitcherItem
	disabled?: boolean
}

function SwitcherButton(props: SwitcherButtonProps) {
	const { item, disabled } = props

	return (
		<BaseButton
			extraClass={cn('switcher__button', item.isCurrent && 'switcher__button--current')}
			onClick={item.onClick}
			theme='plain'
			disabled={disabled || item.isCurrent}
			aria-label={item.ariaLabel}
			aria-pressed={item.isCurrent}
		>
			{item.content}
		</BaseButton>
	)
}
