import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
import { chapter_10 } from './chapter_10'
import { chapter_11 } from './chapter_11'
import { chapter_12 } from './chapter_12'
import { chapter_13 } from './chapter_13'
import { chapter_14 } from './chapter_14'
import { chapter_2 } from './chapter_2'
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'
import { chapter_8 } from './chapter_8'
import { chapter_9 } from './chapter_9'

export function theCaptainsDaughterBookData(s3FolderName: string) {
	const coverFileName = 'the_captains_daughter.webp'

	return {
		author: 'Александр Пушкин',
		name: 'Капитанская дочка',
		about: {
			ru: `По дороге к месту службы молодой Пётр Гринёв попадает в снежную бурю. Незнакомец помогает ему найти дорогу, и Пётр дарит ему свой тёплый тулуп. Через несколько месяцев от этого человека будет зависеть жизнь самого Гринёва и Маши Мироновой, дочери капитана.

Гринёв вспоминает свою первую любовь и события восстания Емельяна Пугачёва. В четырнадцати главах вы встретите выражения, которые помогут рассказать о прошлом, объяснить свой выбор и передать чужие слова.

Сокращённый учебный пересказ произведения Александра Пушкина. Уровень B1.`,
			en: `On his way to his first posting, young Pyotr Grinyov is caught in a blizzard. A stranger helps him find his way, and Pyotr gives him his warm sheepskin coat. A few months later, Grinyov’s life and that of Masha Mironova, the captain’s daughter, will be in this man’s hands.

Grinyov looks back on his first love and Yemelyan Pugachev’s uprising. In fourteen chapters you’ll find phrases to talk about the past, explain your choices and report what others have said.

An abridged retelling of Alexander Pushkin’s work for learners. Level B1.`,
			de: `Auf dem Weg zu seinem Dienstort gerät der junge Pjotr Grinjow in einen Schneesturm. Ein Fremder weist ihm den Weg und Pjotr schenkt ihm seinen warmen Schaffellmantel. Wenige Monate später wird von diesem Mann das Leben Grinjows und Mascha Mironowas, der Tochter des Hauptmanns, abhängen.

Grinjow erinnert sich an seine erste Liebe und den Aufstand unter Jemeljan Pugatschow. In vierzehn Kapiteln finden Sie Wendungen, mit denen Sie von früher erzählen, Ihre Entscheidungen begründen und die Worte anderer wiedergeben können.

Gekürzte Nacherzählung von Alexander Puschkins Werk für Lernende. Niveau B1.`,
			fr: `En rejoignant sa garnison, le jeune Piotr Griniov est pris dans une tempête de neige. Un inconnu le guide et Piotr lui offre sa chaude pelisse de mouton. Quelques mois plus tard, la vie de Griniov et celle de Macha Mironova, la fille du capitaine, dépendront de cet homme.

Griniov se souvient de son premier amour et de la révolte d’Emelian Pougatchev. En quatorze chapitres, vous découvrirez des expressions pour évoquer le passé, expliquer vos choix et rapporter les paroles d’autrui.

Adaptation abrégée de l’œuvre d’Alexandre Pouchkine pour les apprenants. Niveau B1.`,
			es: `Camino de su destino militar, el joven Piotr Griniov se ve sorprendido por una ventisca. Un desconocido lo orienta y Piotr le regala su cálido abrigo de piel de oveja. Meses después, de aquel hombre dependerán la vida de Griniov y la de Masha Mirónova, la hija del capitán.

Griniov recuerda su primer amor y la rebelión de Yemelián Pugachov. En catorce capítulos encontrarás expresiones para hablar del pasado, explicar tus decisiones y contar lo que han dicho otros.

Versión abreviada de la obra de Aleksandr Pushkin para estudiantes. Nivel B1.`,
			it: `In viaggio verso la sua guarnigione, il giovane Pëtr Grinëv è sorpreso da una tormenta di neve. Uno sconosciuto lo aiuta a ritrovare la strada e Pëtr gli regala la sua calda giacca di montone. Pochi mesi dopo da quell’uomo dipenderanno la vita di Grinëv e quella di Maša Mironova, la figlia del capitano.

Grinëv ricorda il suo primo amore e la rivolta di Emel’jan Pugačëv. In quattordici capitoli troverai espressioni per raccontare il passato, spiegare le tue scelte e riferire le parole altrui.

Versione ridotta dell’opera di Aleksandr Puškin per chi studia la lingua. Livello B1.`,
			tr: `Genç Pyotr Grinyov görev yerine giderken tipiye yakalanır. Bir yabancı yolunu bulmasına yardım eder. Pyotr da ona sıcacık koyun postu paltosunu verir. Birkaç ay sonra hem Grinyov’un hem de yüzbaşının kızı Maşa Mironova’nın hayatı bu adama bağlı olacaktır.

Grinyov ilk aşkını ve Yemelyan Pugaçov ayaklanmasını hatırlar. On dört bölümde geçmişi anlatmak, seçimlerinizin nedenlerini açıklamak ve başkalarının sözlerini aktarmak için kullanabileceğiniz ifadeler bulacaksınız.

Aleksandr Puşkin’in eserinin dil öğrenenler için kısaltılmış uyarlaması. Seviye B1.`,
		},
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
