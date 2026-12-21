import InlineMarkdownOrChildren from '@/shared/ui/content/InlineMarkdownOrChildren/InlineMarkdownOrChildren'
import './ContentTable.scss'

export type ContentTableProps = { columns: string[]; rows: string[][] }

export default function ContentTable({ columns, rows }: ContentTableProps) {
	return (
		<div className='content-table'>
			<table>
				<thead>
					<tr>
						{columns.map((column, index) => (
							<th key={index} scope='col'>
								<InlineMarkdownOrChildren>{column}</InlineMarkdownOrChildren>
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row, index) => (
						<tr key={index}>
							{row.map((cell, i) => (
								<td key={i}>
									<InlineMarkdownOrChildren>{cell}</InlineMarkdownOrChildren>
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}
