import { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import type { LessonListItem } from '@/shared/api/generated/models/lessonListItem'
import DotSeparator from '@/shared/ui/content/DotSeparator/DotSeparator'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import { TrashButtonIcon } from '@/shared/ui/icons/buttonIcons/standard/TrashButtonIcon'
import Modal from '@/shared/ui/Modal/Modal'
import ModalHeaderAndContent from '@/shared/ui/Modal/ModalHeaderAndContent'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import { getLocalizedLanguageName } from '@/shared/utils/languages'
import { pageUrls } from '@/shared/utils/pageUrls'
import './LessonList.scss'

type Props = { lessons: LessonListItem[]; removing: boolean; onRemove: (id: number) => Promise<unknown> }
const badges = { en: 'eng', de: 'deu', es: 'spa', fr: 'fra', it: 'ita', tr: 'tur', ru: 'rus' }

export default function LessonList({ lessons, removing, onRemove }: Props) {
	const t = useTranslations('myLessons')
	const locale = useLocale()
	const date = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' })
	const [selected, setSelected] = useState<LessonListItem | null>(null)
	const [failed, setFailed] = useState(false)

	async function confirm() {
		if (!selected || removing) return
		setFailed(false)
		try {
			await onRemove(selected.id)
			setSelected(null)
		} catch {
			setFailed(true)
		}
	}

	return (
		<>
			<ul className='lesson-list'>
				{lessons.map((lesson) => (
					<LessonCard
						key={lesson.id}
						lesson={lesson}
						date={date}
						onDelete={() => {
							setFailed(false)
							setSelected(lesson)
						}}
					/>
				))}
			</ul>
			<Modal
				isOpen={!!selected}
				close={() => {
					if (!removing) setSelected(null)
				}}
				aria-label={t('confirm')}
				closeButtonLabel={t('cancel')}
			>
				<ModalHeaderAndContent header={t('confirm')}>
					<p className='lesson-list__confirmation'>{t('confirmation', { title: selected?.title ?? '' })}</p>
					{failed && <StatusMessage type='error' text={t('deleteError')} />}
					<div className='lesson-list__actions'>
						<Button theme='outline' disabled={removing} onClick={() => setSelected(null)}>
							{t('cancel')}
						</Button>
						<Button theme='danger' loading={removing} onClick={confirm}>
							{t('delete')}
						</Button>
					</div>
				</ModalHeaderAndContent>
			</Modal>
		</>
	)
}

function LessonCard({
	lesson,
	date,
	onDelete,
}: {
	lesson: LessonListItem
	date: Intl.DateTimeFormat
	onDelete: () => void
}) {
	const t = useTranslations('myLessons')
	const locale = useLocale()
	const { id, title, learningLanguageCode: lang, addedAt, status, sentenceCount, masteredCount } = lesson
	const percent = sentenceCount ? Math.floor((masteredCount * 100) / sentenceCount) : 0
	return (
		<li className='lesson-list__card'>
			<div className='lesson-list__info'>
				{status === 'ready' ? (
					<Link className='lesson-list__title' href={pageUrls.myLessons.lesson(id).path} prefetch={false}>
						{title}
					</Link>
				) : (
					<span>{title}</span>
				)}
				<div className='lesson-list__meta'>
					<span className='lesson-list__language' title={getLocalizedLanguageName(lang, locale)}>
						{badges[lang]}
					</span>
					<DotSeparator />
					<time dateTime={addedAt}>{date.format(new Date(addedAt))}</time>
					<span className='lesson-list__separator'>
						<DotSeparator />
					</span>
					{status === 'ready' ? (
						<>
							<span>{t('sentences', { count: sentenceCount })}</span>
							<span className='lesson-list__separator'>
								<DotSeparator />
							</span>
							{percent === 100 ? (
								<span className='lesson-list__mastered'>{t('mastered')}</span>
							) : (
								<span className='lesson-list__progress'>
									<progress aria-label={t('progress')} max={100} value={percent} />
									{percent}%
								</span>
							)}
						</>
					) : (
						<span>{t(status === 'failed' ? 'failed' : 'generating')}</span>
					)}
				</div>
			</div>
			<Button
				theme='plain'
				icon={<TrashButtonIcon />}
				aria-label={t('deleteTitle', { title })}
				title={t('delete')}
				onClick={onDelete}
			/>
		</li>
	)
}
