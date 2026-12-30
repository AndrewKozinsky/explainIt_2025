import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
import { chapter_2 } from './chapter_2'
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'

export function kashtankaBookData(s3FolderName: string) {
	const coverFileName = 'kashtanka.webp'

	return {
		author: 'Антон Чехов',
		name: 'Каштанка',
		about: `Рыжая собака Каштанка потеряла хозяина. На улице уже темно, идёт снег. Незнакомый человек зовёт её к себе домой. Там Каштанку ждут вкусный ужин, новое имя и очень странные соседи. Один из них умеет звонить в колокол, хотя у него нет рук.

Учебный пересказ рассказа Антона Чехова. В семи главах вы встретите слова и выражения, которые помогут описать свой дом, рассказать о животных и сказать, что вы чувствуете.

Уровень A2.`,
		languageCode: languages.ru.code,
		coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const kashtankaChapters = [chapter_1, chapter_2, chapter_3, chapter_4, chapter_5, chapter_6, chapter_7]
