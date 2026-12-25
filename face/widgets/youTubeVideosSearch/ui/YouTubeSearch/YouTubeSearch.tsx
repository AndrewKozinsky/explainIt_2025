'use client'

import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import UnderlinedInput from '@/shared/ui/formRelated/UnderlinedInput/UnderlinedInput'
import './YouTubeSearch.scss'

type YouTubeSearchBarProps = {
	query: string
	onQueryChange: (value: string) => void
	onSearch: () => void
	loading: boolean
}

function YouTubeSearch(props: YouTubeSearchBarProps) {
	const { query, onQueryChange, onSearch, loading } = props

	const isEmptyQuery = !query.trim()
	const isSearchDisabled = isEmptyQuery || loading

	return (
		<div className='youtube-search'>
			<div className='youtube-search__input'>
				<UnderlinedInput
					value={query}
					onChange={onQueryChange}
					onEnter={() => {
						if (!isSearchDisabled) onSearch()
					}}
					placeholder='Название или адрес видео на youtube.com'
					autoFocus
				/>
			</div>
			<Button theme='outline' size='big' onClick={() => onSearch()} disabled={isSearchDisabled} loading={loading}>
				Найти
			</Button>
		</div>
	)
}

export default YouTubeSearch
