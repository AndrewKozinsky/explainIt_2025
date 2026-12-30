import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
import { chapter_2 } from './chapter_2'
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'
import { chapter_8 } from './chapter_8'
import { chapter_9 } from './chapter_9'
import { chapter_10 } from './chapter_10'
import { chapter_11 } from './chapter_11'
import { chapter_12 } from './chapter_12'
import { chapter_13 } from './chapter_13'
import { chapter_14 } from './chapter_14'

export function theCaptainsDaughterBookData(s3FolderName: string) {
	const coverFileName = 'the_captains_daughter.webp'

	return {
		author: 'Александр Пушкин',
		name: 'Капитанская дочка',
		about: `По дороге к месту службы молодой Пётр Гринёв попадает в снежную бурю. Незнакомец помогает ему найти дорогу, и Пётр дарит ему свой тёплый тулуп. Через несколько месяцев от этого человека будет зависеть жизнь самого Гринёва и Маши Мироновой, дочери капитана.

Гринёв вспоминает свою первую любовь и события восстания Емельяна Пугачёва. В четырнадцати главах вы встретите выражения, которые помогут рассказать о прошлом, объяснить свой выбор и передать чужие слова.

Сокращённый учебный пересказ произведения Александра Пушкина. Уровень B1.`,
		languageCode: languages.ru.code,
		coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const theCaptainsDaughterChapters = [
	chapter_1,
	chapter_2,
	chapter_3,
	chapter_4,
	chapter_5,
	chapter_6,
	chapter_7,
	chapter_8,
	chapter_9,
	chapter_10,
	chapter_11,
	chapter_12,
	chapter_13,
	chapter_14,
]
