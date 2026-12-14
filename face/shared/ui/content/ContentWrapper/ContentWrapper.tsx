import { Fragment } from 'react'
import ContentHeader, { type ContentHeaderProps } from '../ContentHeader/ContentHeader'
import ContentList, { type ContentListProps } from '../ContentList/ContentList'
import ContentText, { type ContentTextProps } from '../ContentText/ContentText'

type ContentItem =
	| { type: 'header'; config: ContentHeaderProps }
	| { type: 'list'; config: ContentListProps }
	| { type: 'text'; config: ContentTextProps }

type ContentWrapperProps = {
	config: ContentItem[]
}

export default function ContentWrapper({ config }: ContentWrapperProps) {
	return (
		<div>
			{config.map((item, index) => {
				let content

				switch (item.type) {
					case 'header':
						content = <ContentHeader {...item.config} />
						break
					case 'list':
						content = <ContentList {...item.config} />
						break
					case 'text':
						content = <ContentText {...item.config} />
				}
				return <Fragment key={index}>{content}</Fragment>
			})}
		</div>
	)
}
