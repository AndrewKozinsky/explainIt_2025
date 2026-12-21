import { NextIntlClientProvider } from 'next-intl'
import exercises from '@/messages/ru/exercises.json'
import pageUrls from '@/messages/ru/pageUrls.json'
import LessonExercise from '@/widgets/myLessons/LessonExercise/LessonExercise'
import ContentWrapper from './ContentWrapper'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'

const meta = {
	title: 'Shared/UI/Content/Lesson',
	component: ContentWrapper,
	args: {
		config: [
			{ type: 'header', config: { title: 'Как сказать, что вы не против' } },
			{ type: 'text', config: { children: 'Используйте **I don’t mind** и глагол с окончанием **-ing**.' } },
			{ type: 'list', config: { items: ['I don’t mind waiting.', 'I don’t mind walking home.'] } },
		],
	},
} satisfies Meta<typeof ContentWrapper>
export default meta
type Story = StoryObj<typeof meta>
export const Article: Story = {}
export const Mobile: Story = {
	decorators: [
		(Story) => (
			<div style={{ maxWidth: '32rem' }}>
				<Story />
			</div>
		),
	],
}

export const Legacy: Story = {
	render: () => (
		<ContentWrapper
			config={[
				{ type: 'header', config: { title: <em>Пример JSX</em> } },
				{
					type: 'text',
					config: {
						children: (
							<>
								Текст с <strong>выделением</strong>
							</>
						),
					},
				},
				{
					type: 'list',
					config: {
						type: 'numbers',
						children: (
							<>
								<li>Первый</li>
								<li>Второй</li>
							</>
						),
					},
				},
			]}
		/>
	),
}

export const AllBlocks: Story = {
	args: {
		config: [
			{ type: 'header', config: { title: 'Как сказать по-английски «я не против»' } },
			{
				type: 'text',
				config: {
					children:
						'Если предложение вас устраивает, ответьте **I don’t mind**. Чтобы уточнить, на что вы согласны, добавьте действие.',
				},
			},
			{ type: 'header', config: { hTag: 4, title: 'Как построить фразу' } },
			{
				type: 'list',
				config: {
					type: 'numbers',
					items: [
						'Назовите того, кто не против.',
						'Добавьте **don’t mind** или **doesn’t mind**.',
						'Поставьте глагол в форму с окончанием **-ing**.',
					],
				},
			},
			{
				type: 'formula',
				config: {
					parts: [
						{ text: 'I', caption: 'кто' },
						{ text: 'don’t mind', caption: 'не против' },
						{ text: 'waiting', caption: 'действие' },
					],
					translation: 'Я не против подождать.',
				},
			},
			{
				type: 'examples',
				config: {
					items: [
						{ original: 'I don’t mind **walking**.', translation: 'Я не против пройтись пешком.' },
						{
							original: 'She doesn’t mind **taking** the next train.',
							translation: 'Она не против поехать на следующем поезде.',
						},
					],
				},
			},
			{
				type: 'note',
				config: {
					blocks: [
						{ type: 'header', config: { hTag: 5, title: 'Частая ошибка' } },
						{
							type: 'text',
							config: { size: 'small', children: 'После **mind** не ставьте инфинитив с **to**.' },
						},
						{
							type: 'correction',
							config: {
								incorrect: 'I don’t mind **to wait** here.',
								correct: 'I don’t mind **waiting** here.',
							},
						},
					],
				},
			},
			{
				type: 'table',
				config: {
					columns: ['Кто', 'Форма', 'Действие', 'Перевод'],
					rows: [
						['We', 'don’t mind', 'sharing a taxi', 'Мы не против поехать вместе на такси.'],
						['He', 'doesn’t mind', 'driving', 'Он не против сесть за руль.'],
					],
				},
			},
			{ type: 'divider', config: {} },
			{ type: 'header', config: { hTag: 4, title: 'Разговор на вокзале' } },
			{
				type: 'dialogue',
				config: {
					lines: [
						{ speaker: 'a', text: 'The next train leaves in half an hour. Should we take a taxi instead?' },
						{ speaker: 'b', text: 'I don’t mind waiting. Let’s get some coffee.' },
					],
				},
			},
			{ type: 'list', config: { items: ['**instead** — вместо этого', '**half an hour** — полчаса'] } },
			{ type: 'header', config: { hTag: 5, title: 'Проверьте себя' } },
			{
				type: 'list',
				config: {
					type: 'checkMarks',
					size: 'small',
					items: ['Выберите форму отрицания.', 'Проверьте окончание глагола.'],
				},
			},
			{ type: 'exercise', config: { exerciseKey: 'mind' } },
		],
	},
	render: (args) => (
		<NextIntlClientProvider locale='ru' messages={{ pageUrls, exercises }}>
			<ContentWrapper
				{...args}
				renderExercise={() => (
					<LessonExercise
						language='en'
						sentences={[
							{
								id: -1,
								text: 'Я не против подождать.',
								guidance: null,
								translations: [
									{ text: 'I do not mind waiting', verdict: 'correct', explanation: null },
								],
							},
							{
								id: -2,
								text: 'Мы не против пройтись пешком.',
								guidance: null,
								translations: [
									{ text: 'We do not mind walking', verdict: 'correct', explanation: null },
								],
							},
						]}
					/>
				)}
			/>
		</NextIntlClientProvider>
	),
}
