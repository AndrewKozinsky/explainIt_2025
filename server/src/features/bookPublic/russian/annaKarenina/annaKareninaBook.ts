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
import { chapter_15 } from './chapter_15'
import { chapter_16 } from './chapter_16'
import { chapter_17 } from './chapter_17'
import { chapter_18 } from './chapter_18'
import { chapter_19 } from './chapter_19'
import { chapter_20 } from './chapter_20'
import { chapter_21 } from './chapter_21'
import { chapter_22 } from './chapter_22'
import { chapter_23 } from './chapter_23'
import { chapter_24 } from './chapter_24'

export function annaKareninaBookData(s3FolderName: string) {
	const coverFileName = 'anna_karenina.webp'

	return {
		author: 'Лев Толстой',
		name: 'Анна Каренина',
		about: `Анна приезжает в Москву, чтобы помирить брата с женой. На вокзале она знакомится с графом Вронским. Через несколько дней Анна возвращается в Петербург к мужу и сыну, но привычная жизнь кажется ей чужой.

В то же время Константин Левин решается сделать предложение Кити Щербацкой. Он давно знает, с кем хочет провести жизнь. Кити же уверена, что скоро её позовёт замуж Вронский.

Сокращённый учебный пересказ романа Льва Толстого. Каждая из восьми частей разделена на три главы. В диалогах и размышлениях героев вы встретите выражения, которые помогут передать сомнение, объяснить мотивы поступка и понять, что собеседник оставил невысказанным.

Уровень B2.`,
		languageCode: languages.ru.code,
		coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const annaKareninaChapters = [
	// Часть 1
	chapter_1,
	chapter_2,
	chapter_3,
	// Часть 2
	chapter_4,
	chapter_5,
	chapter_6,
	// Часть 3
	chapter_7,
	chapter_8,
	chapter_9,
	// Часть 4
	chapter_10,
	chapter_11,
	chapter_12,
	// Часть 5
	chapter_13,
	chapter_14,
	chapter_15,
	// Часть 6
	chapter_16,
	chapter_17,
	chapter_18,
	// Часть 7
	chapter_19,
	chapter_20,
	chapter_21,
	// Часть 8
	chapter_22,
	chapter_23,
	chapter_24,
]
