import { useState } from 'react'
import { useTranslations } from 'next-intl'
import type { LessonSentence } from '@/shared/api/generated/models'
import BaseButton from '@/shared/ui/formRelated/buttons/BaseButton/BaseButton'
import type { LanguageCode } from '@/shared/utils/languages'
import ExerciseTrainer from '@/widgets/exercises/ExerciseTrainer/ExerciseTrainer'
import './LessonExercise.scss'

export default function LessonExercise({
	sentences,
	language,
}: {
	sentences: LessonSentence[]
	language: LanguageCode
}) {
	const t = useTranslations('pageUrls')
	const [open, setOpen] = useState(false)

	if (!open) {
		return (
			<BaseButton
				theme='outline'
				extraClass='lesson-exercise lesson-exercise--closed'
				onClick={() => setOpen(true)}
			>
				<span>
					<span className='lesson-exercise__title'>{t('exercises')}</span>
					{sentences.map((sentence) => sentence.text).join('  ✦  ')}
				</span>
				<span className='lesson-exercise__plus' aria-hidden='true'>
					+
				</span>
			</BaseButton>
		)
	}

	return (
		<section className='lesson-exercise lesson-exercise--opened'>
			<h3 className='lesson-exercise__title'>{t('exercises')}</h3>
			<ExerciseTrainer mode='lesson' sentences={sentences} language={language} />
		</section>
	)
}
