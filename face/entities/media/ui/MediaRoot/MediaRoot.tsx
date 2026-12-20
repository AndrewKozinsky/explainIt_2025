import Header from '@/shared/ui/Header/Header'
import { BreadCrumbs, BreadCrumbsItem } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import './MediaRoot.scss'

type MediaRootProps = {
	breadCrumbsConfig: BreadCrumbsItem[]
	header?: React.ReactNode
	subHeader?: null | string
	leftBlock: React.ReactElement
	rightBlock: React.ReactElement
	footer?: React.ReactNode
}

function MediaRoot(props: MediaRootProps) {
	const { breadCrumbsConfig, subHeader, header, leftBlock, rightBlock, footer } = props

	return (
		<PageContentWrapper>
			<BreadCrumbs items={breadCrumbsConfig} />
			<div className='media-root__header-row'>
				{subHeader && <p className='media-root__subheader'>{subHeader}</p>}
				{header && <Header>{header}</Header>}
			</div>
			<div className='media-root__body'>
				<div className='media-root__content'>
					<div className='reading-root__left-part'>{leftBlock}</div>
					<div className='reading-root__right-part'>{rightBlock}</div>
				</div>
				{footer}
			</div>
		</PageContentWrapper>
	)
}

export default MediaRoot
