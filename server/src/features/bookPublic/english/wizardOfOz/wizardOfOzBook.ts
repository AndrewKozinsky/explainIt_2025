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

export function wizardOfOzBookData(s3FolderName: string) {
	const coverFileName = 'wizard_of_oz.webp'

	return {
		author: 'Lyman Frank Baum',
		name: 'The Wonderful Wizard of Oz',
		about: {
			ru: `Девочка Дороти и её пёсик Тотошка уносятся ураганом в волшебную страну. Чтобы вернуться домой, ей нужно дойти до великого Гудвина в Изумрудном городе. По дороге она находит верных друзей — Страшилу, Железного Дровосека и Трусливого Льва — у каждого своя заветная мечта. Это путешествие, полное опасностей и чудес, где дружба и смелость важнее любых чар. Классика, которая покоряет сердца и детей, и взрослых.
Книга читается довольно легко. Предложения в основном короткие и понятные. Много диалогов — текст не перегружен описаниями. Лексика повторяется, что помогает запоминанию слов. Сюжет линейный и ясный.
Это одна из самых подходящих классических книг для перехода от адаптированных текстов к оригинальной литературе.
Рекомендуемый уровень B1 (Intermediate)`,
			en: `A cyclone whisks Dorothy and her little dog Toto away to a magical land. To get home, she must reach the great Wizard of Oz in the Emerald City. Along the way she makes loyal friends, the Scarecrow, the Tin Woodman and the Cowardly Lion, each with a dream of their own. On this journey full of danger and wonder, friendship and courage matter more than any spell. A classic that wins the hearts of children and adults alike.
The book is fairly easy to read. Most sentences are short and clear, with plenty of dialogue and little lengthy description. Words recur, making them easier to remember, and the plot is straightforward.
It’s one of the best classics for moving from adapted texts to literature in the original.
Recommended level B1 (Intermediate)`,
			de: `Ein Wirbelsturm trägt Dorothy und ihren kleinen Hund Toto in ein Zauberland. Um heimzukehren, muss sie zum großen Zauberer von Oz in die Smaragdstadt. Unterwegs findet sie treue Freunde, die Vogelscheuche, den Blechholzfäller und den feigen Löwen. Jeder hat einen Herzenswunsch. Auf dieser Reise voller Gefahren und Wunder zählen Freundschaft und Mut mehr als jeder Zauber. Ein Klassiker, der Kinder und Erwachsene begeistert.
Das Buch liest sich recht leicht. Die Sätze sind meist kurz und klar, die Dialoge zahlreich, die Beschreibungen knapp. Viele Wörter prägen sich durch Wiederholung ein. Die Handlung ist geradlinig und übersichtlich.
Dieser Klassiker eignet sich besonders gut für den Übergang von vereinfachten Texten zur Originallektüre.
Empfohlenes Niveau B1 (Mittelstufe)`,
			fr: `Un cyclone emporte Dorothée et son petit chien Toto dans un pays magique. Pour rentrer chez elle, elle doit rejoindre le grand magicien d’Oz dans la Cité d’Émeraude. En chemin, elle se lie d’amitié avec l’Épouvantail, le Bûcheron en fer-blanc et le Lion poltron. Chacun a un rêve qui lui tient à cœur. Dans ce voyage plein de dangers et de merveilles, l’amitié et le courage valent mieux que tous les sortilèges. Un classique qui séduit petits et grands.
La lecture est assez facile. Les phrases sont généralement courtes et claires, les dialogues nombreux et les descriptions légères. La répétition des mots facilite la mémorisation. L’intrigue est linéaire et limpide.
C’est l’un des meilleurs classiques pour passer des textes adaptés aux œuvres en version originale.
Niveau recommandé B1 (intermédiaire)`,
			es: `Un ciclón arrastra a Dorothy y a su perrito Toto a un país mágico. Para volver a casa debe llegar hasta el gran Mago de Oz en la Ciudad Esmeralda. Por el camino encuentra amigos fieles, el Espantapájaros, el Leñador de Hojalata y el León Cobarde. Cada uno tiene un sueño que anhela cumplir. En este viaje lleno de peligros y maravillas, la amistad y el valor importan más que cualquier hechizo. Un clásico que conquista a niños y adultos.
El libro se lee con bastante facilidad. Predominan las frases cortas y claras, abundan los diálogos y las descripciones son ligeras. Las palabras se repiten, lo que ayuda a recordarlas. La trama es lineal y clara.
Es uno de los mejores clásicos para pasar de los textos adaptados a la literatura en versión original.
Nivel recomendado B1 (intermedio)`,
			it: `Un ciclone trascina Dorothy e il suo cagnolino Totò in un paese incantato. Per tornare a casa deve raggiungere il grande Mago di Oz nella Città di Smeraldo. Lungo il cammino trova amici fedeli, lo Spaventapasseri, il Boscaiolo di Latta e il Leone Codardo. Ognuno custodisce un sogno. In questo viaggio pieno di pericoli e meraviglie, l’amicizia e il coraggio contano più di qualsiasi incantesimo. Un classico che conquista grandi e piccini.
Il libro si legge con facilità. Le frasi sono perlopiù brevi e chiare, i dialoghi numerosi e le descrizioni leggere. Le parole ricorrono spesso e si ricordano meglio. La trama è lineare e chiara.
È uno dei classici più adatti per passare dai testi semplificati alla letteratura in lingua originale.
Livello consigliato B1 (intermedio)`,
			tr: `Bir hortum Dorothy ile küçük köpeği Toto’yu büyülü bir ülkeye sürükler. Dorothy eve dönebilmek için Zümrüt Şehir’deki büyük Oz Büyücüsü’ne ulaşmalıdır. Yolda her birinin gönlünde bir dilek yatan üç sadık dost edinir. Bunlar Korkuluk, Teneke Oduncu ve Korkak Aslan’dır. Tehlikeler ve mucizelerle dolu bu yolculukta dostluk ve cesaret her türlü büyüden daha değerlidir. Hem çocukların hem yetişkinlerin gönlünü kazanan bir klasik.
Kitap oldukça kolay okunur. Cümleler genellikle kısa ve anlaşılırdır. Bol diyalog vardır, betimlemeler okuru yormaz. Sözcüklerin tekrarlanması akılda kalmalarını kolaylaştırır. Olaylar sırayla ve açık biçimde anlatılır.
Sadeleştirilmiş metinlerden özgün edebî eserlere geçiş için en uygun klasiklerden biridir.
Önerilen seviye B1 (orta)`,
		},
		languageCode: languages.en.code,
		coverFileName: coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const wizardOfOzChapters = [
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
	chapter_15,
	chapter_16,
	chapter_17,
	chapter_18,
	chapter_19,
	chapter_20,
	chapter_21,
	chapter_22,
	chapter_23,
	chapter_24,
]
