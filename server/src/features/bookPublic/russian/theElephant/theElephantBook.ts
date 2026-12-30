import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
import { chapter_2 } from './chapter_2'
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'

export function theElephantBookData(s3FolderName: string) {
	const coverFileName = 'the_elephant.webp'

	return {
		author: 'Александр Куприн',
		name: 'Слон',
		about: `Шестилетняя Надя заболела. Ей не хочется ни играть, ни есть, ни даже разговаривать. Но однажды утром она просит привести к ней настоящего слона. Папа готов попробовать. Осталось решить одну задачу. Как поднять слона на второй этаж?

Учебный пересказ рассказа Александра Куприна. В шести главах вы узнаете, как по-русски рассказать о своём самочувствии, попросить об услуге и предложить гостю угощение.

Уровень A2.`,
		languageCode: languages.ru.code,
		coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const theElephantChapters = [chapter_1, chapter_2, chapter_3, chapter_4, chapter_5, chapter_6]
