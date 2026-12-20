import { ReactNode } from 'react'
import Header from '@/shared/ui/Header/Header'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import './MediaPageContentWrapper.scss'

type MediaPageContentWrapperProps = {
	breadCrumbs: ReactNode
	header?: null | string
	subHeader?: null | number | string
	children: ReactNode
}

function MediaPageContentWrapper(props: MediaPageContentWrapperProps) {
	const { breadCrumbs, header, subHeader, children } = props

	return (
		<PageContentWrapper>
			{breadCrumbs}
			<div className='media-page-content-wrapper__header'>
				{subHeader && <p className='media-page-content-wrapper__sub-header'>{subHeader}</p>}
				{header && <Header>{header}</Header>}
			</div>
			<div className='media-page-content-wrapper__content'>{children}</div>
		</PageContentWrapper>
	)
}

export default MediaPageContentWrapper
