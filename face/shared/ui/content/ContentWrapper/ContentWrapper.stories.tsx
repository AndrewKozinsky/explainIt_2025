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
