import { BreadCrumbs, BreadCrumbsItem } from '@/shared/ui/pageRelated/BreadCrumbs/BreadCrumbs'
import { PageColumns } from '@/shared/ui/pageRelated/PageColumns/PageColumns'
import { PageContentWrapper } from '@/shared/ui/pageRelated/PageContentWrapper/PageContentWrapper'
import { PageHeader } from '@/shared/ui/pageRelated/PageHeader/PageHeader'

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
			<PageHeader header={header} subHeader={subHeader} />
			<PageColumns leftBlock={leftBlock} rightBlock={rightBlock} footer={footer} />
		</PageContentWrapper>
	)
}

export default MediaRoot
