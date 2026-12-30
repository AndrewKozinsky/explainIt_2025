import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
import { chapter_2 } from './chapter_2'
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'

export function theTravellingFrogBookData(s3FolderName: string) {
	const coverFileName = 'the_travelling_frog.webp'

	return {
		author: 'Всеволод Гаршин',
		name: 'Лягушка-путешественница',
		about: `Однажды на болото прилетели утки. Они рассказали лягушке, как хорошо зимой на юге. Лягушка тоже захотела туда полететь. Но как летать без крыльев?

Учебный пересказ сказки Всеволода Гаршина. В четырёх коротких главах вы узнаете, как по-русски спросить, куда кто-то едет или летит, предложить свою идею и рассказать о путешествии.

Уровень A1–A2.`,
		languageCode: languages.ru.code,
		coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const theTravellingFrogChapters = [chapter_1, chapter_2, chapter_3, chapter_4]
