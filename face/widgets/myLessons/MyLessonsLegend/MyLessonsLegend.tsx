import ContentWrapper, { type ContentItem } from '@/shared/ui/content/ContentWrapper/ContentWrapper'
import './MyLessonsLegend.scss'

const blocks: ContentItem[] = [
	{
		type: 'text',
		config: {
			children:
				'Когда мы говорим «я не против», по-английски часто используем **I don’t mind**. Глагол **mind** в этом контексте означает «возражать». Как добавить к этой фразе действие?',
		},
	},
	{ type: 'header', config: { title: 'Конструкция don’t mind + глагол с окончанием ‑ing' } },
	{
		type: 'formula',
		config: {
			parts: [
				{ text: 'I', caption: 'Подлежащее' },
				{ text: 'don’t mind', caption: 'не возражаю' },
				{ text: 'waiting', caption: 'глагол + ing' },
			],
			translation: 'Я не против подождать.',
		},
	},
	{
		type: 'examples',
		config: {
			items: [
				{ original: 'I don’t mind walking.', translation: 'Я не против пройтись пешком.' },
				{ original: 'She doesn’t mind driving.', translation: 'Она не против сесть за руль.' },
			],
		},
	},
	{
		type: 'note',
		config: {
			blocks: [
				{ type: 'text', config: { children: 'После **mind** не используйте инфинитив с **to**.' } },
				{
					type: 'correction',
					config: { incorrect: 'I don’t mind to wait.', correct: 'I don’t mind waiting.' },
				},
			],
		},
	},
	{ type: 'exercise', config: { exerciseKey: 'action' } },
	{ type: 'divider', config: {} },
	{ type: 'header', config: { title: 'Если действие выполняет другой человек' } },
	{
		type: 'text',
		config: {
			children: 'Поставьте между **mind** и глаголом местоимение, которое указывает на исполнителя действия.',
		},
	},
	{
		type: 'table',
		config: {
			columns: ['Кто', 'После mind'],
			rows: [
				['I', 'me'],
				['you', 'you'],
				['he', 'him'],
				['she', 'her'],
				['we', 'us'],
				['they', 'them'],
			],
		},
	},
	{
		type: 'examples',
		config: {
			items: [
				{ original: 'I don’t mind you staying here.', translation: 'Я не против, чтобы ты остался здесь.' },
				{
					original: 'He doesn’t mind me using his car.',
					translation: 'Он не против, чтобы я пользовался его машиной.',
				},
			],
		},
	},
	{ type: 'exercise', config: { exerciseKey: 'person' } },
	{ type: 'divider', config: {} },
	{ type: 'header', config: { title: 'Как ответить на вопрос Do you mind…?' } },
	{
		type: 'dialogue',
		config: {
			lines: [
				{ speaker: 'a', text: 'Do you mind me opening the window? It’s a bit warm in here.' },
				{ speaker: 'b', text: 'No, not at all. Go ahead!' },
			],
		},
	},
	{
		type: 'list',
		config: {
			type: 'dots',
			items: ['**Do you mind…?** — Вы не против…?', '**No, not at all.** — Нет, совсем не против.'],
		},
	},
	{ type: 'header', config: { title: 'Как построить вопрос', hTag: 4 } },
	{
		type: 'list',
		config: {
			type: 'numbers',
			items: [
				'Начните с **Do you mind**.',
				'Укажите, кто выполнит действие, например **me**.',
				'Добавьте действие в форме на **-ing**.',
			],
		},
	},
]

const exercises: Record<string, string> = {
	action: 'Я не против приготовить ужин.',
	person: 'Она не против, чтобы мы остались здесь.',
}

export default function MyLessonsLegend() {
	return (
		<div className='my-lessons-legend'>
			<ContentWrapper
				config={blocks}
				renderExercise={(key) => (
					<div className='my-lessons-legend__exercise'>
						<strong>Переведите на английский</strong>
						<p>{exercises[key]}</p>
					</div>
				)}
			/>
		</div>
	)
}
