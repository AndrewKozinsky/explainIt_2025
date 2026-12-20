'use client'

import { useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import BaseButton from '@/shared/ui/formRelated/buttons/BaseButton/BaseButton'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import { AutoGrowingInput } from '@/shared/ui/formRelated/UnderlinedInput/UnderlinedInput'
import { pageUrls } from '@/shared/utils/pageUrls'
import ExerciseFeedback from '../ExerciseFeedback/ExerciseFeedback'
import { type TrainerProps, useExerciseTrainer } from './fn/useExerciseTrainer'
import './ExerciseTrainer.scss'

export default function ExerciseTrainer(props: TrainerProps) {
	const t = useTranslations('exercises')

	const { index, sentence, answer, action, pending, waitingToFinish, edit, select, submit, showAnswers } =
		useExerciseTrainer(props)

	const input = useRef<HTMLTextAreaElement>(null)
	const list = useRef<HTMLUListElement>(null)
	const review = props.mode === 'review' ? props.sentences[index] : null

	useEffect(() => {
		const menu = list.current!
		const item = menu.children[index] as HTMLElement

		if (
			item.offsetTop < menu.scrollTop ||
			item.offsetTop + item.offsetHeight > menu.scrollTop + menu.clientHeight
		) {
			menu.scrollTop = item.offsetTop
		}

		input.current?.focus({ preventScroll: true })
	}, [index, pending])

	return (
		<div className='exercise-trainer'>
			<ul className='exercise-trainer__list' ref={list}>
				{props.sentences.map((item, i) => (
					<li key={item.id}>
						<BaseButton
							theme='plain'
							extraClass='exercise-trainer__sentence'
							current={index === i}
							aria-pressed={index === i}
							onClick={() => select(i)}
						>
							{item.text}
						</BaseButton>
					</li>
				))}
			</ul>
			<div className='exercise-trainer__panel'>
				{review && (
					<p className='exercise-trainer__lesson'>
						<Link href={pageUrls.myLessons.lesson(review.lessonId).path} className='link'>
							{review.lessonTitle}
						</Link>
					</p>
				)}
				{sentence.guidance && <p className='exercise-trainer__guidance'>{sentence.guidance}</p>}
				<p className='exercise-trainer__source'>{sentence.text}</p>
				<AutoGrowingInput
					inputRef={input}
					lang={props.language}
					aria-label={t('translation')}
					placeholder={t('placeholder')}
					maxLength={500}
					spellCheck={false}
					autoComplete='off'
					autoCorrect='off'
					value={answer.text}
					readOnly={pending}
					className={`exercise-trainer__input exercise-trainer__input--${answer.result?.verdict ?? 'editing'}`}
					onChange={(event) => edit(event.target.value)}
					onKeyDown={(event) => {
						if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
						event.preventDefault()
						if (!event.repeat) void submit()
					}}
				/>
				<div aria-live='polite'>
					{(answer.revealed || answer.result) && (
						<ExerciseFeedback
							result={answer.result}
							translations={answer.translations}
							showAnswers={answer.showAnswers}
							onSwitch={showAnswers}
						/>
					)}
					{answer.error && (
						<p role='alert' className='exercise-trainer__error'>
							{t(answer.error)}
						</p>
					)}
				</div>
				<div className='exercise-trainer__controls'>
					<Button loading={pending || waitingToFinish} onClick={() => void submit()}>
						{t(action)}
					</Button>
				</div>
			</div>
		</div>
	)
}
