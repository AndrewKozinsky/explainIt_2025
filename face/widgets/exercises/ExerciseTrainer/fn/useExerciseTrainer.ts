import { useRef, useState } from 'react'
import { exercisesControllerCheck, exercisesControllerReveal } from '@/shared/api/generated/exercises/exercises'
import type { LessonSentence, LessonTranslation, ReviewSentence } from '@/shared/api/generated/models'
import { ApiError } from '@/shared/api/mutator'
import type { LanguageCode } from '@/shared/utils/languages'
import { normalizeTranslation } from './normalizeTranslation'

export type TrainerProps = { language: LanguageCode } & (
	| { mode: 'lesson'; sentences: LessonSentence[] }
	| { mode: 'review'; sentences: ReviewSentence[]; onComplete: () => void }
)

type Answer = {
	text: string
	translations: LessonTranslation[]
	pending?: boolean
	result?: LessonTranslation
	revealed?: boolean
	attempted?: boolean
	showAnswers?: boolean
	error?: 'failed' | 'balance' | 'saveError'
}

export function useExerciseTrainer(props: TrainerProps) {
	const [index, setIndex] = useState(0)

	const [answers, setAnswers] = useState<Answer[]>(() =>
		props.sentences.map(({ translations }) => ({ text: '', translations })),
	)

	const inFlight = useRef(new Set<number>())
	const sentence = props.sentences[index]
	const answer = answers[index]
	const last = index === answers.length - 1
	const normalized = normalizeTranslation(answer.text)
	const done = !!answer.result || answer.revealed
	// Перед сменой подборки нужно дождаться сохранения остальных ответов.
	const waitingToFinish = last && !!done && !answer.error && answers.some((item) => item.pending)

	function getAction() {
		if (answer.error) return 'retry'
		if (done) return last && props.mode === 'lesson' ? 'restart' : 'next'
		return normalized ? 'check' : 'reveal'
	}

	function update(patch: Partial<Answer>) {
		setAnswers((previous) => previous.map((item, i) => (i === index ? { ...item, ...patch } : item)))
	}

	function edit(value: string) {
		if (inFlight.current.has(sentence.id)) return
		update({
			text: value.replace(/[\r\n]+/g, ' '),
			revealed: false,
			result: undefined,
			showAnswers: false,
			error: undefined,
		})
	}

	async function submit() {
		if (inFlight.current.has(sentence.id)) return

		if (done && !answer.error) {
			if (!last) return setIndex(index + 1)
			if (inFlight.current.size) return
			if (props.mode === 'review') return props.onComplete()
			setAnswers((previous) => previous.map(({ translations }) => ({ text: '', translations })))

			return setIndex(0)
		}

		const revision = props.mode === 'review' && !answer.attempted ? props.sentences[index].revision : undefined
		const known = answer.translations.find((item) => item.text === normalized)
		inFlight.current.add(sentence.id)
		update({ error: undefined, pending: true })

		try {
			if (!normalized) {
				if (revision !== undefined) await exercisesControllerReveal(sentence.id, { revision })
				update({ revealed: true, attempted: true })
				return
			}

			if (known) update({ result: known })
			if (known && revision === undefined) return

			const response = await exercisesControllerCheck(sentence.id, { text: normalized, revision })
			if (response.status !== 200) {
				throw new Error('Translation check failed')
			}

			const result = response.data

			update({
				result,
				attempted: true,
				translations: known ? answer.translations : [...answer.translations, result],
			})
		} catch (error) {
			update({
				error:
					error instanceof ApiError && error.status === 402
						? 'balance'
						: known || !normalized
							? 'saveError'
							: 'failed',
			})
		} finally {
			inFlight.current.delete(sentence.id)
			update({ pending: false })
		}
	}

	return {
		index,
		sentence,
		answer,
		action: getAction(),
		pending: !!answer.pending,
		waitingToFinish,
		edit,
		select: setIndex,
		submit,
		showAnswers: (value: boolean) => update({ showAnswers: value }),
	}
}
