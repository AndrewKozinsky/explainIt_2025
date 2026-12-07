import type { ButtonIconProps } from '@/shared/ui/icons/buttonIcons/standard/buttonProps'

export function WarningButtonIcon({ extraClass }: ButtonIconProps) {
	return (
		<svg
			className={extraClass}
			aria-hidden='true'
			width='20px'
			height='20px'
			viewBox='0 0 20 20'
			xmlns='http://www.w3.org/2000/svg'
		>
			<rect fill='#D8D8D8' opacity='0.1' x='0' y='0' width='20' height='20' />
			<path
				d='M10,1 C14.9705627,1 19,5.02943725 19,10 C19,14.9705627 14.9705627,19 10,19 C5.02943725,19 1,14.9705627 1,10 C1,5.02943725 5.02943725,1 10,1 Z M10,2 C5.581722,2 2,5.581722 2,10 C2,14.418278 5.581722,18 10,18 C14.418278,18 18,14.418278 18,10 C18,5.581722 14.418278,2 10,2 Z'
				fill='currentColor'
				fillRule='nonzero'
			/>
			<path
				d='M11.087118,14.0935262 C11.087118,14.697464 10.597515,15.1870523 9.99355902,15.1870523 C9.38960305,15.1870523 8.9,14.697464 8.9,14.0935262 C8.9,13.4895883 9.38960305,13 9.99355902,13 C10.5958927,13.0038986 11.0832193,13.4912106 11.087118,14.0935262 Z'
				fill='currentColor'
				fillRule='nonzero'
			/>
			<path
				d='M10,5 C10.3589851,5 10.65,5.29101491 10.65,5.65 L10.65,10.85 C10.65,11.2089851 10.3589851,11.5 10,11.5 C9.64101491,11.5 9.35,11.2089851 9.35,10.85 L9.35,5.65 C9.35,5.29101491 9.64101491,5 10,5 Z'
				fill='currentColor'
				fillRule='evenodd'
			/>
		</svg>
	)
}
