import Header from '@/shared/ui/Header/Header'
import './PageHeader.scss'

type PageHeaderProps = {
	header?: React.ReactNode
	subHeader?: null | number | string
}

export function PageHeader(props: PageHeaderProps) {
	const { header, subHeader } = props

	return (
		<div className='page-header'>
			{subHeader && <p className='page-header__subheader'>{subHeader}</p>}
			{header && <Header>{header}</Header>}
		</div>
	)
}
