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
		about: {
			ru: `Рыжая собака Каштанка потеряла хозяина. На улице уже темно, идёт снег. Незнакомый человек зовёт её к себе домой. Там Каштанку ждут вкусный ужин, новое имя и очень странные соседи. Один из них умеет звонить в колокол, хотя у него нет рук.

Учебный пересказ рассказа Антона Чехова. В семи главах вы встретите слова и выражения, которые помогут описать свой дом, рассказать о животных и сказать, что вы чувствуете.

Уровень A2.`,
			en: `Kashtanka, a little russet dog, has lost her master. It’s already dark outside and snow is falling. A stranger invites her home. A delicious dinner, a new name and some very odd housemates await her. One can ring a bell even though he has no hands.

A retelling of Anton Chekhov’s story for learners. In seven chapters you’ll find words and phrases to describe your home, talk about animals and say how you feel.

Level A2.`,
			de: `Die rotbraune Hündin Kaschtanka hat ihr Herrchen verloren. Draußen ist es schon dunkel und es schneit. Ein Fremder nimmt sie mit nach Hause. Dort erwarten sie ein leckeres Abendessen, ein neuer Name und sehr seltsame Mitbewohner. Einer kann sogar eine Glocke läuten, obwohl er keine Hände hat.

Eine Nacherzählung der Geschichte von Anton Tschechow für Lernende. In sieben Kapiteln finden Sie Wörter und Wendungen, mit denen Sie Ihr Zuhause beschreiben, über Tiere sprechen und sagen können, wie Sie sich fühlen.

Niveau A2.`,
			fr: `Kachtanka, une chienne rousse, a perdu son maître. Dehors, il fait déjà nuit et il neige. Un inconnu l’invite chez lui. Un bon dîner, un nouveau nom et de bien étranges compagnons l’y attendent. L’un d’eux sait sonner une cloche alors qu’il n’a pas de mains.

Adaptation d’une nouvelle d’Anton Tchekhov pour les apprenants. En sept chapitres, vous découvrirez des mots et des expressions pour décrire votre logement, parler des animaux et dire ce que vous ressentez.

Niveau A2.`,
			es: `Kashtanka, una perrita de pelo rojizo, ha perdido a su dueño. Ya es de noche y está nevando. Un desconocido la invita a su casa. Allí le esperan una cena deliciosa, un nombre nuevo y unos compañeros de casa muy extraños. Uno de ellos sabe tocar una campana aunque no tiene manos.

Adaptación de un cuento de Antón Chéjov para estudiantes. En siete capítulos encontrarás palabras y expresiones para describir tu casa, hablar de animales y decir cómo te sientes.

Nivel A2.`,
			it: `Kaštanka, una cagnolina dal pelo rossiccio, ha perso il padrone. Fuori è già buio e nevica. Uno sconosciuto la invita a casa sua. Lì la aspettano una cena deliziosa, un nome nuovo e dei coinquilini davvero strani. Uno di loro sa suonare una campana anche se non ha le mani.

Adattamento di un racconto di Anton Čechov per chi studia la lingua. In sette capitoli troverai parole ed espressioni per descrivere la tua casa, parlare di animali e dire come ti senti.

Livello A2.`,
			tr: `Kızıl tüylü köpek Kaştanka sahibini kaybetmiştir. Dışarıda hava çoktan kararmış, kar yağmaktadır. Bir yabancı onu evine çağırır. Kaştanka’yı orada lezzetli bir akşam yemeği, yeni bir isim ve çok tuhaf ev arkadaşları bekler. İçlerinden biri elleri olmadığı hâlde çan çalabilir.

Anton Çehov’un öyküsünün dil öğrenenler için uyarlaması. Yedi bölümde evinizi anlatmanıza, hayvanlardan söz etmenize ve duygularınızı ifade etmenize yardımcı olacak sözcük ve kalıplarla tanışacaksınız.

Seviye A2.`,
		},
		languageCode: languages.ru.code,
		coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const kashtankaChapters = [chapter_1, chapter_2, chapter_3, chapter_4, chapter_5, chapter_6, chapter_7]
