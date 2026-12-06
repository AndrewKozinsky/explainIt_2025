import StyledMarkdown from '@/shared/ui/StyledMarkdown/StyledMarkdown'

type Props = {
	content: string
}

export default function AiDialogueScenarioArticleContent({ content }: Props) {
	return <StyledMarkdown content={content} />
}
