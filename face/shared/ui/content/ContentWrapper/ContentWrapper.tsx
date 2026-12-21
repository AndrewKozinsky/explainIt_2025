import { Fragment, type ReactNode } from 'react'
import ContentCorrection, { type ContentCorrectionProps } from '../ContentCorrection/ContentCorrection'
import ContentDialogue, { type ContentDialogueProps } from '../ContentDialogue/ContentDialogue'
import ContentDivider from '../ContentDivider/ContentDivider'
import ContentExamples, { type ContentExamplesProps } from '../ContentExamples/ContentExamples'
import ContentFormula, { type ContentFormulaProps } from '../ContentFormula/ContentFormula'
import ContentHeader, { type ContentHeaderProps } from '../ContentHeader/ContentHeader'
import ContentList, { type ContentListProps } from '../ContentList/ContentList'
import ContentNote from '../ContentNote/ContentNote'
import ContentTable, { type ContentTableProps } from '../ContentTable/ContentTable'
import ContentText, { type ContentTextProps } from '../ContentText/ContentText'
import './ContentWrapper.scss'

type ArticleBlock =
	| { type: 'header'; config: ContentHeaderProps }
	| { type: 'list'; config: ContentListProps }
	| { type: 'text'; config: ContentTextProps }
	| { type: 'formula'; config: ContentFormulaProps }
	| { type: 'examples'; config: ContentExamplesProps }
	| { type: 'correction'; config: ContentCorrectionProps }
	| { type: 'table'; config: ContentTableProps }
	| { type: 'dialogue'; config: ContentDialogueProps }
	| { type: 'divider'; config: Record<string, never> }

export type ContentItem =
	| ArticleBlock
	| { type: 'note'; config: { blocks: ArticleBlock[] } }
	| { type: 'exercise'; config: { exerciseKey: string } }

type ContentWrapperProps = {
	config: ContentItem[]
	renderExercise?: (exerciseKey: string) => ReactNode
}

export default function ContentWrapper({ config, renderExercise }: ContentWrapperProps) {
	return (
		<div className='content-wrapper'>
			{config.map((item, index) => (
				<Fragment key={item.type === 'exercise' ? item.config.exerciseKey : index}>
					{renderBlock(item, renderExercise)}
				</Fragment>
			))}
		</div>
	)
}

function renderBlock(item: ContentItem, renderExercise: ContentWrapperProps['renderExercise']) {
	if (item.type === 'header') return <ContentHeader {...item.config} />
	if (item.type === 'list') return <ContentList {...item.config} />
	if (item.type === 'text') return <ContentText {...item.config} />
	if (item.type === 'formula') return <ContentFormula {...item.config} />
	if (item.type === 'examples') return <ContentExamples {...item.config} />
	if (item.type === 'correction') return <ContentCorrection {...item.config} />
	if (item.type === 'table') return <ContentTable {...item.config} />
	if (item.type === 'dialogue') return <ContentDialogue {...item.config} />
	if (item.type === 'divider') return <ContentDivider />
	if (item.type === 'note')
		return (
			<ContentNote>
				<ContentWrapper config={item.config.blocks} />
			</ContentNote>
		)
	if (item.type === 'exercise') return renderExercise?.(item.config.exerciseKey)
}
