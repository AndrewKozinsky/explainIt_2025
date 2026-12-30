import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
import { chapter_2 } from './chapter_2'
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'
import { chapter_8 } from './chapter_8'

export function mumuBookData(s3FolderName: string) {
	const coverFileName = 'mumu.webp'

	return {
		author: 'Иван Тургенев',
		name: 'Муму',
		about: `Барыня забирает Герасима из родной деревни в Москву и назначает его дворником. В большом доме много людей, но Герасим чувствует себя одиноким. Однажды вечером он замечает у берега реки маленького щенка, который никак не может выбраться из воды.

Сокращённый учебный пересказ рассказа Ивана Тургенева. В восьми главах вы встретите слова и выражения, которые помогут описать характер человека и рассказать о его чувствах и поступках.

Уровень B1.`,
		languageCode: languages.ru.code,
		coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const mumuChapters = [chapter_1, chapter_2, chapter_3, chapter_4, chapter_5, chapter_6, chapter_7, chapter_8]
