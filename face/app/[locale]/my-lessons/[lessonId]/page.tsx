import { notFound } from 'next/navigation'
import LessonPage from '_pages/myLessons/LessonPage/LessonPage'

export default async function Page({ params }: { params: Promise<{ lessonId: string }> }) {
	const { lessonId } = await params

	if (!/^[1-9]\d*$/.test(lessonId) || !Number.isSafeInteger(Number(lessonId))) {
		notFound()
	}

	return <LessonPage lessonId={Number(lessonId)} />
}
