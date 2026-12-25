import { PageWrapper } from '@/shared/ui/pageRelated/PageWrapper/PageWrapper'
import LessonArticle from '@/widgets/myLessons/LessonArticle/LessonArticle'

export default function LessonPage({ lessonId }: { lessonId: number }) {
	return (
		<PageWrapper withTop withBottom>
			<LessonArticle lessonId={lessonId} />
		</PageWrapper>
	)
}
