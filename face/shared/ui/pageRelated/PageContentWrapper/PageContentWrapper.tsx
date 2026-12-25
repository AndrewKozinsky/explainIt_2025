import React from 'react'
import './PageContentWrapper.scss'

type PageContentWrapperProps = {
	children: React.ReactNode[]
}

export function PageContentWrapper(props: PageContentWrapperProps) {
	const { children } = props

	const breadCrumbs = children[0] || 'BreadCrumbs is required'
	const header = children[1] || 'Header is required'
	const content = children[2] || 'Content is required'

	return (
		<article className='page-content-wrapper'>
			<div className='page-content-wrapper__top'>
				{/*{breadCrumbs}*/}
				{header}
			</div>
			{content}
		</article>
	)
}
