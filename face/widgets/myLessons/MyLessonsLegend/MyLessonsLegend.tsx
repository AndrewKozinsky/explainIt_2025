import ContentWrapper from '@/shared/ui/content/ContentWrapper/ContentWrapper'

export default function MyLessonsLegend() {
	return (
		<ContentWrapper
			config={[
				{ type: 'header', config: { title: 'Мои уроки', hTag: 3 } },
				{ type: 'text', config: { children: 'Тут будут мои уроки' } },
				{
					type: 'list',
					config: {
						type: 'numbers',
						children: (
							<>
								<li>Первый урок</li>
								<li>Второй урок</li>
							</>
						),
					},
				},
				{
					type: 'list',
					config: {
						type: 'dots',
						children: (
							<>
								<li>Практика</li>
								<li>Повторение</li>
							</>
						),
					},
				},
			]}
		/>
	)
}
