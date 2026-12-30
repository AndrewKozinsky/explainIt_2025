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
import { chapter_25 } from './chapter_25'
import { chapter_26 } from './chapter_26'
import { chapter_27 } from './chapter_27'
import { chapter_28 } from './chapter_28'
import { chapter_29 } from './chapter_29'
import { chapter_3 } from './chapter_3'
import { chapter_30 } from './chapter_30'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'
import { chapter_8 } from './chapter_8'
import { chapter_9 } from './chapter_9'

// https://www.livrosgratis.com.br/ler-livro-online-99606/cuore

export function heartBookData(s3FolderName: string) {
	const coverFileName = 'heart.webp'

	return {
		author: 'Edmondo De Amicis',
		name: 'Cuore',
		about: {
			ru: `Книга рассказывает о жизни итальянских детей, семье, школе, дружбе, долге и воспитании характера. В центре повествования — мир ученика, который наблюдает за одноклассниками, учителями и родителями, учится понимать других людей и постепенно взрослеет. Большое внимание уделяется обычным школьным ситуациям: урокам, отношениям между детьми, успехам и неудачам, помощи слабым, уважению к старшим.

Главный интерес книги — не в остром сюжете, а в нравственном и эмоциональном содержании. Автор показывает, каким должен быть честный, добрый и ответственный человек. Герои часто сталкиваются с выбором: поступить эгоистично или проявить сочувствие, помочь товарищу, признать ошибку, поддержать семью. Поэтому книга воспринимается не только как история о детстве, но и как размышление о воспитании, гражданском чувстве и человеческом достоинстве.

Стиль Де Амичиса достаточно ясный и выразительный. В тексте много описаний чувств, семейных разговоров, школьной лексики и слов, связанных с моральными качествами: доброта, мужество, благодарность, уважение, трудолюбие. Для изучающего итальянский язык это полезно, потому что книга помогает расширить словарный запас в темах «семья», «школа», «характер», «общество», «эмоции».

Книга подходит тем, кто хочет читать классическую итальянскую прозу и одновременно познакомиться с важной частью итальянской культуры.

Уровень B1–B2.`,
			en: `This book explores Italian children’s lives, family, school, friendship, duty and the making of character. A schoolboy watches his classmates, teachers and parents, learns to understand others and gradually grows up. Everyday school life takes centre stage, from lessons, friendships, successes and setbacks to helping weaker pupils and respecting elders.

The appeal lies in the moral and emotional questions more than in a suspenseful plot. What does it mean to be honest, kind and responsible? The children must choose whether to act selfishly or show sympathy, help a friend, admit a mistake or support their family. This childhood story also reflects on upbringing, civic responsibility and human dignity.

De Amicis writes clearly and expressively. Descriptions of feelings and family conversations introduce school vocabulary and words for qualities such as kindness, courage, gratitude, respect and diligence. Learners of Italian can build vocabulary around family, school, character, society and emotions.

For readers who want to explore classic Italian prose and discover an important part of Italian culture.

Level B1–B2.`,
			de: `Das Buch erzählt vom Leben italienischer Kinder, von Familie, Schule, Freundschaft, Pflicht und Charakterbildung. Ein Schüler beobachtet Mitschüler, Lehrer und Eltern, lernt andere zu verstehen und wird allmählich erwachsen. Viel Raum bekommt der Schulalltag mit Unterricht, Beziehungen unter Kindern, Erfolgen und Misserfolgen, Hilfe für Schwächere und Achtung vor Älteren.

Der Reiz liegt vor allem in den moralischen Fragen und Gefühlen. Was macht einen ehrlichen, gütigen und verantwortungsbewussten Menschen aus? Die Kinder müssen entscheiden, ob sie eigennützig handeln oder Mitgefühl zeigen, einem Freund helfen, einen Fehler eingestehen oder die Familie unterstützen. Die Kindheitsgeschichte regt zum Nachdenken über Erziehung, Bürgersinn und Menschenwürde an.

De Amicis schreibt klar und ausdrucksvoll. Neben Gefühlsbeschreibungen und Familiengesprächen finden sich viele Wörter aus der Schule und Begriffe wie Güte, Mut, Dankbarkeit, Respekt und Fleiß. Wer Italienisch lernt, erweitert seinen Wortschatz zu Familie, Schule, Charakter, Gesellschaft und Gefühlen.

Für alle, die klassische italienische Prosa lesen und zugleich einen wichtigen Teil der italienischen Kultur kennenlernen möchten.

Niveau B1–B2.`,
			fr: `Le livre évoque la vie des enfants italiens, la famille, l’école, l’amitié, le devoir et la formation du caractère. Un écolier observe ses camarades, ses maîtres et ses parents, apprend à comprendre les autres et grandit peu à peu. Le quotidien scolaire tient une grande place, des leçons aux relations entre enfants, des succès aux échecs, de l’aide aux plus faibles au respect des aînés.

L’intérêt tient surtout à la portée morale et émotionnelle du récit. Comment se montrer honnête, bon et responsable ? Les enfants doivent choisir entre égoïsme et compassion, aider un camarade, reconnaître une erreur ou soutenir leur famille. Ce récit d’enfance invite aussi à réfléchir à l’éducation, au sens civique et à la dignité humaine.

Le style de De Amicis est clair et expressif. Descriptions de sentiments et conversations en famille côtoient le vocabulaire scolaire et des mots comme bonté, courage, gratitude, respect et application. On enrichit ainsi son italien dans les domaines de la famille, de l’école, du caractère, de la société et des émotions.

Pour découvrir la prose classique italienne et un pan important de la culture du pays.

Niveau B1–B2.`,
			es: `El libro habla de la vida de los niños italianos, la familia, la escuela, la amistad, el deber y la formación del carácter. Un alumno observa a sus compañeros, maestros y padres, aprende a comprender a los demás y va madurando. Destacan las escenas escolares cotidianas, las clases, las relaciones entre niños, los éxitos y fracasos, la ayuda a los más débiles y el respeto a los mayores.

El interés reside sobre todo en el contenido moral y emotivo. ¿Qué significa ser honrado, bondadoso y responsable? Los personajes eligen entre el egoísmo y la compasión, deciden si ayudan a un compañero, admiten un error o apoyan a su familia. Esta historia de infancia invita a reflexionar sobre la educación, el sentido cívico y la dignidad humana.

De Amicis escribe con claridad y expresividad. Abundan las descripciones de sentimientos, las conversaciones familiares, el léxico escolar y palabras como bondad, valentía, gratitud, respeto y laboriosidad. Aprenderás vocabulario italiano sobre familia, escuela, carácter, sociedad y emociones.

Para quienes quieren leer prosa clásica italiana y conocer una parte importante de la cultura del país.

Nivel B1–B2.`,
			it: `Il libro racconta la vita dei bambini italiani, la famiglia, la scuola, l’amicizia, il dovere e la formazione del carattere. Al centro c’è uno scolaro che osserva compagni, maestri e genitori, impara a capire gli altri e pian piano cresce. Ampio spazio è dedicato alla quotidianità della scuola, alle lezioni, ai rapporti tra bambini, ai successi e agli insuccessi, all’aiuto ai più deboli e al rispetto per i più grandi.

Il fascino del libro sta soprattutto nei suoi contenuti morali ed emotivi. Che cosa significa essere onesti, buoni e responsabili? I personaggi devono scegliere tra egoismo e comprensione, decidere se aiutare un compagno, ammettere un errore o sostenere la famiglia. Questa storia d’infanzia è anche una riflessione sull’educazione, sul senso civico e sulla dignità umana.

Lo stile di De Amicis è chiaro ed espressivo. Abbondano le descrizioni dei sentimenti, le conversazioni familiari, il lessico scolastico e i termini che indicano qualità morali come bontà, coraggio, gratitudine, rispetto e operosità. Chi studia italiano amplia il vocabolario su famiglia, scuola, carattere, società ed emozioni.

Per chi vuole leggere la prosa classica italiana e insieme conoscere una parte importante della cultura italiana.

Livello B1–B2.`,
			tr: `Kitap İtalyan çocukların yaşamını, aileyi, okulu, dostluğu, görev bilincini ve karakter gelişimini anlatır. Bir öğrenci sınıf arkadaşlarını, öğretmenlerini ve anne babasını gözlemler, başkalarını anlamayı öğrenir ve yavaş yavaş büyür. Dersler, çocuklar arasındaki ilişkiler, başarılar ve başarısızlıklar, güçsüzlere yardım ve büyüklere saygı gibi gündelik okul deneyimleri geniş yer tutar.

Kitabı çekici kılan, sürükleyici bir olay örgüsünden çok ahlaki ve duygusal içeriğidir. Dürüst, iyi ve sorumluluk sahibi olmak ne demektir? Kahramanlar bencil davranmakla anlayış göstermek arasında kalır, arkadaşlarına yardım etmek, hatalarını kabul etmek ya da ailelerine destek olmak konusunda karar verirler. Bu çocukluk öyküsü eğitim, yurttaşlık bilinci ve insan onuru üzerine de düşündürür.

De Amicis’in dili açık ve etkilidir. Duygu betimlemeleri, aile sohbetleri, okulla ilgili sözcükler ve iyilik, cesaret, minnettarlık, saygı, çalışkanlık gibi nitelikleri anlatan ifadeler sık geçer. İtalyanca öğrenenler aile, okul, karakter, toplum ve duygularla ilgili sözcük dağarcıklarını genişletebilir.

Klasik İtalyan düzyazısını okumak ve İtalyan kültürünün önemli bir yönünü tanımak isteyenlere uygundur.

Seviye B1–B2.`,
		},
		languageCode: languages.it.code,
		coverFileName: coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const heartChapters = [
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
	chapter_25,
	chapter_26,
	chapter_27,
	chapter_28,
	chapter_29,
	chapter_30,
]
