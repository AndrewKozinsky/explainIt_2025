import StyledMarkdown from '@/shared/ui/StyledMarkdown/StyledMarkdown'

type Props = {
	content: string
	className?: string
}

export default function AiDialogueScenarioArticleContent({ content, className }: Props) {
	return <StyledMarkdown content={content} className={className} />
}
