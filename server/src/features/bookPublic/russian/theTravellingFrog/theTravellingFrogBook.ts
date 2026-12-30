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
		about: {
			ru: `Однажды на болото прилетели утки. Они рассказали лягушке, как хорошо зимой на юге. Лягушка тоже захотела туда полететь. Но как летать без крыльев?

Учебный пересказ сказки Всеволода Гаршина. В четырёх коротких главах вы узнаете, как по-русски спросить, куда кто-то едет или летит, предложить свою идею и рассказать о путешествии.

Уровень A1–A2.`,
			en: `One day some ducks flew down to the marsh. They told a frog how lovely it was down south in winter. The frog wanted to fly there too. But how do you fly without wings?

A retelling of Vsevolod Garshin’s fairy tale for learners. In four short chapters you’ll learn how to ask in Russian where someone is travelling or flying to, suggest an idea and talk about a trip.

Level A1–A2.`,
			de: `Eines Tages landeten Enten im Sumpf. Sie erzählten einem Frosch, wie schön es im Winter im Süden sei. Der Frosch wollte auch dorthin fliegen. Aber wie fliegt man ohne Flügel?

Eine Nacherzählung von Wsewolod Garschins Märchen für Lernende. In vier kurzen Kapiteln lernen Sie, wie Sie auf Russisch fragen, wohin jemand fährt oder fliegt, eine Idee vorschlagen und von einer Reise erzählen.

Niveau A1–A2.`,
			fr: `Un jour, des canards se posèrent dans un marais. Ils racontèrent à une grenouille comme on était bien dans le Sud en hiver. Elle aussi voulut s’y envoler. Mais comment voler sans ailes ?

Adaptation d’un conte de Vsevolod Garchine pour les apprenants. En quatre courts chapitres, vous apprendrez à demander en russe où quelqu’un se rend en voiture ou en avion, à proposer une idée et à raconter un voyage.

Niveau A1–A2.`,
			es: `Un día llegaron unos patos al pantano. Le contaron a una rana lo bien que se estaba en el sur en invierno. La rana también quiso volar hasta allí. Pero ¿cómo volar sin alas?

Adaptación de un cuento de Vsévolod Garshin para estudiantes. En cuatro capítulos breves aprenderás a preguntar en ruso adónde va alguien por tierra o en avión, a proponer una idea y a contar un viaje.

Nivel A1–A2.`,
			it: `Un giorno alcune anatre atterrarono nella palude. Raccontarono a una rana quanto si stava bene al sud d’inverno. Anche la rana volle volare laggiù. Ma come si fa a volare senza ali?

Adattamento di una fiaba di Vsevolod Garšin per chi studia la lingua. In quattro brevi capitoli imparerai a chiedere in russo dove va qualcuno in auto o in aereo, a proporre un’idea e a raccontare un viaggio.

Livello A1–A2.`,
			tr: `Bir gün bataklığa ördekler konmuş. Kurbağaya kışın güneyin ne kadar güzel olduğunu anlatmışlar. Kurbağa da oraya uçmak istemiş. Ama kanatsız nasıl uçulur?

Vsevolod Garşin’in masalının dil öğrenenler için uyarlaması. Dört kısa bölümde Rusça olarak birinin nereye gittiğini veya uçtuğunu sormayı, bir fikir öne sürmeyi ve bir yolculuğu anlatmayı öğreneceksiniz.

Seviye A1–A2.`,
		},
		languageCode: languages.ru.code,
		coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const theTravellingFrogChapters = [chapter_1, chapter_2, chapter_3, chapter_4]
