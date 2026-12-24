import './PageColumns.scss'

type PageColumnsProps = {
	leftBlock: React.ReactElement
	rightBlock: React.ReactElement
	footer?: React.ReactNode
}

export function PageColumns(props: PageColumnsProps) {
	const { leftBlock, rightBlock, footer } = props

	return (
		<div className='page-columns'>
			<div className='page-columns__content'>
				<div className='page-columns__left'>{leftBlock}</div>
				<div className='page-columns__right'>{rightBlock}</div>
			</div>
			{footer}
		</div>
	)
}
