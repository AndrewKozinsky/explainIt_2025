import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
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
import { chapter_2 } from './chapter_2'
import { chapter_20 } from './chapter_20'
import { chapter_21 } from './chapter_21'
import { chapter_22 } from './chapter_22'
import { chapter_23 } from './chapter_23'
import { chapter_24 } from './chapter_24'
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'
import { chapter_8 } from './chapter_8'
import { chapter_9 } from './chapter_9'

export function annaKareninaBookData(s3FolderName: string) {
	const coverFileName = 'anna_karenina.webp'

	return {
		author: 'Лев Толстой',
		name: 'Анна Каренина',
		about: {
			ru: `Анна приезжает в Москву, чтобы помирить брата с женой. На вокзале она знакомится с графом Вронским. Через несколько дней Анна возвращается в Петербург к мужу и сыну, но привычная жизнь кажется ей чужой.

В то же время Константин Левин решается сделать предложение Кити Щербацкой. Он давно знает, с кем хочет провести жизнь. Кити же уверена, что скоро её позовёт замуж Вронский.

Сокращённый учебный пересказ романа Льва Толстого. Каждая из восьми частей разделена на три главы. В диалогах и размышлениях героев вы встретите выражения, которые помогут передать сомнение, объяснить мотивы поступка и понять, что собеседник оставил невысказанным.

Уровень B2.`,
			en: `Anna comes to Moscow to reconcile her brother and his wife. At the station she meets Count Vronsky. A few days later she returns to her husband and son in St Petersburg, but the life she knew now feels strange.

Meanwhile, Konstantin Levin plucks up the courage to propose to Kitty Shcherbatskaya. He has long known whom he wants to spend his life with. Kitty, however, is sure Vronsky will soon ask her to marry him.

An abridged retelling of Leo Tolstoy’s novel for learners. Each of the eight parts has three chapters. In the characters’ conversations and reflections, you’ll find ways to express doubt, explain why someone acted as they did and pick up on what the other person left unsaid.

Level B2.`,
			de: `Anna kommt nach Moskau, um ihren Bruder mit seiner Frau zu versöhnen. Am Bahnhof lernt sie Graf Wronski kennen. Wenige Tage später kehrt sie zu ihrem Mann und ihrem Sohn nach Petersburg zurück, doch ihr vertrautes Leben erscheint ihr fremd.

Unterdessen fasst Konstantin Lewin den Mut, Kitty Schtscherbazkaja einen Heiratsantrag zu machen. Er weiß längst, mit wem er sein Leben verbringen möchte. Kitty hingegen ist überzeugt, dass Wronski sie bald um ihre Hand bitten wird.

Gekürzte Nacherzählung von Lew Tolstois Roman für Lernende. Jeder der acht Teile umfasst drei Kapitel. In den Gesprächen und Gedanken der Figuren finden Sie Wendungen, mit denen Sie Zweifel äußern, Beweggründe erklären und verstehen können, was Ihr Gegenüber unausgesprochen lässt.

Niveau B2.`,
			fr: `Anna vient à Moscou pour réconcilier son frère et sa belle-sœur. À la gare, elle fait la connaissance du comte Vronski. Quelques jours plus tard, elle retrouve son mari et son fils à Saint-Pétersbourg, mais sa vie familière lui paraît étrangère.

Pendant ce temps, Constantin Lévine se décide à demander Kitty Chtcherbatskaïa en mariage. Il sait depuis longtemps avec qui il veut passer sa vie. Kitty, elle, est persuadée que Vronski va bientôt demander sa main.

Adaptation abrégée du roman de Léon Tolstoï pour les apprenants. Chacune des huit parties comprend trois chapitres. Les dialogues et les réflexions des personnages vous aideront à exprimer un doute, à expliquer les raisons d’un geste et à saisir ce que votre interlocuteur a laissé entendre sans le dire.

Niveau B2.`,
			es: `Anna llega a Moscú para reconciliar a su hermano con su esposa. En la estación conoce al conde Vronski. Unos días después vuelve a San Petersburgo con su marido y su hijo, pero su vida de siempre le resulta ajena.

Mientras tanto, Konstantín Levin se decide a pedirle matrimonio a Kitty Shcherbátskaya. Hace tiempo que sabe con quién quiere pasar el resto de su vida. Kitty, en cambio, está segura de que Vronski pronto le pedirá la mano.

Versión abreviada de la novela de León Tolstói para estudiantes. Cada una de las ocho partes se divide en tres capítulos. En los diálogos y reflexiones de los personajes encontrarás expresiones para plantear dudas, explicar los motivos de una acción y captar lo que tu interlocutor se ha guardado para sí.

Nivel B2.`,
			it: `Anna arriva a Mosca per far riconciliare il fratello con la moglie. Alla stazione conosce il conte Vronskij. Pochi giorni dopo torna a Pietroburgo dal marito e dal figlio, ma la vita di sempre le sembra estranea.

Intanto Konstantin Levin si decide a chiedere la mano di Kitty Ščerbackaja. Sa da tempo con chi vuole trascorrere la vita. Kitty però è convinta che presto sarà Vronskij a chiederle di sposarlo.

Versione ridotta del romanzo di Lev Tolstoj per chi studia la lingua. Ognuna delle otto parti è divisa in tre capitoli. Nei dialoghi e nelle riflessioni dei personaggi troverai espressioni utili per manifestare un dubbio, spiegare i motivi di un gesto e cogliere ciò che l’interlocutore ha taciuto.

Livello B2.`,
			tr: `Anna, ağabeyiyle yengesini barıştırmak için Moskova’ya gelir. Garda Kont Vronski ile tanışır. Birkaç gün sonra Petersburg’a, kocasının ve oğlunun yanına döner ama alıştığı hayat artık ona yabancı gelir.

Bu sırada Konstantin Levin, Kiti Şçerbatskaya’ya evlenme teklif etmeye karar verir. Hayatını kiminle geçirmek istediğini uzun zamandır bilmektedir. Kiti ise yakında Vronski’nin kendisine evlenme teklif edeceğinden emindir.

Lev Tolstoy’un romanının dil öğrenenler için kısaltılmış uyarlaması. Sekiz kısmın her biri üç bölüme ayrılmıştır. Kahramanların konuşmalarında ve düşüncelerinde, kuşkularınızı dile getirmenize, bir davranışın nedenlerini açıklamanıza ve karşınızdakinin söylemediklerini anlamanıza yardımcı olacak ifadeler bulacaksınız.

Seviye B2.`,
		},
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
