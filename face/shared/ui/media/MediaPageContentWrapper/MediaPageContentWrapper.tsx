import { ReactNode } from 'react'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import { PageHeader } from '@/shared/ui/pageRelated/PageHeader/PageHeader'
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
			<PageHeader header={header} subHeader={subHeader} />
			<div className='media-page-content-wrapper__content'>{children}</div>
		</PageContentWrapper>
	)
}

export default MediaPageContentWrapper
