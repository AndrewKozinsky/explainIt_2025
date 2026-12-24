'use client'

import { useState } from 'react'
import { MediaStoreProvider } from '@/entities/media/store/MediaStoreContext'
import ChapterColumns from './ChapterColumns'
import { createPreparedChapterStore, type PreparedChapterData } from './createPreparedChapterStore'

export default function PreparedChapter({ chapter }: { chapter: PreparedChapterData }) {
	const [store] = useState(() => createPreparedChapterStore(chapter))

	return (
		<MediaStoreProvider store={store}>
			<ChapterColumns languageCode={chapter.languageCode} sentences={chapter.sentences} />
		</MediaStoreProvider>
	)
}
