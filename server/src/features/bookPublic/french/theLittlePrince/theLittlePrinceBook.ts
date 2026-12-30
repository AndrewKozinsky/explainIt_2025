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
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'
import { chapter_8 } from './chapter_8'
import { chapter_9 } from './chapter_9'
import { dedication } from './dedication'

export function theLittlePrinceBookData(s3FolderName: string) {
	const coverFileName = 'the_little_prince.webp'

	return {
		author: 'Antoine de Saint-Exupéry',
		name: 'Le Petit Prince',
		about: {
			ru: `Рассказ ведётся от лица лётчика потерпевшего аварию в пустыне Сахара. Там он встречает Маленького принца — мальчика с другой планеты. Принц путешествует по разным астероидам и встречает странных взрослых, каждый из которых занят чем-то бессмысленным. На Земле принц встречает лиса, который учит его дружбе и ответственности. Принц понимает, что его роза — единственная в мире, потому что он её полюбил. Змея помогает ему вернуться на свою планету, а лётчик остаётся с воспоминаниями о друге.

Сент-Экзюпери пишет короткими, ясными фразами. В книге много диалогов — это помогает привыкать к разговорной речи и запоминать вопросы, ответы, вежливые формы.

Книга учит говорить о сложных чувствах (дружба, любовь, одиночество) простыми словами — это полезно для развития устной речи.

Уровень A2-B1.`,
			en: `The narrator is a pilot who has crashed in the Sahara. There he meets the Little Prince, a boy from another planet. The prince travels from asteroid to asteroid, meeting strange grown-ups, each busy with some pointless task. On Earth a fox teaches him about friendship and responsibility. The prince realises that his rose is unique in all the world because he has come to love her. A snake helps him return to his planet, leaving the pilot with memories of his friend.

Saint-Exupéry writes in short, clear sentences. The many conversations help you get used to spoken French and remember questions, replies and polite forms.

The book shows you how to talk about complex feelings like friendship, love and loneliness in simple words, a useful skill for speaking.

Level A2–B1.`,
			de: `Ein Pilot erzählt, wie er nach einem Absturz in der Sahara dem kleinen Prinzen begegnet, einem Jungen von einem anderen Planeten. Der Prinz reist von Asteroid zu Asteroid und trifft seltsame Erwachsene, die alle mit etwas Sinnlosem beschäftigt sind. Auf der Erde lehrt ihn ein Fuchs, was Freundschaft und Verantwortung bedeuten. Der Prinz erkennt, dass seine Rose auf der ganzen Welt einzigartig ist, weil er sie lieb gewonnen hat. Eine Schlange hilft ihm bei der Heimkehr. Dem Piloten bleibt die Erinnerung an seinen Freund.

Saint-Exupéry schreibt in kurzen, klaren Sätzen. Die vielen Dialoge machen mit der gesprochenen Sprache vertraut und helfen, sich Fragen, Antworten und Höflichkeitsformen einzuprägen.

Das Buch zeigt, wie man mit einfachen Worten über komplexe Gefühle wie Freundschaft, Liebe und Einsamkeit spricht. Das hilft beim freien Sprechen.

Niveau A2–B1.`,
			fr: `Le narrateur est un aviateur tombé en panne dans le Sahara. Il y rencontre le Petit Prince, un garçon venu d’une autre planète. D’astéroïde en astéroïde, le prince croise d’étranges grandes personnes, chacune absorbée par une occupation absurde. Sur Terre, un renard lui apprend le sens de l’amitié et de la responsabilité. Le prince comprend que sa rose est unique au monde parce qu’il l’aime. Un serpent l’aide à regagner sa planète. L’aviateur garde le souvenir de son ami.

Saint-Exupéry écrit des phrases courtes et claires. Les nombreux dialogues aident à se familiariser avec la langue parlée et à retenir questions, réponses et formules de politesse.

Le livre apprend à parler avec des mots simples de sentiments complexes comme l’amitié, l’amour et la solitude. Un bon exercice pour progresser à l’oral.

Niveau A2–B1.`,
			es: `El narrador es un piloto que ha sufrido un accidente en el Sáhara. Allí conoce al Principito, un niño de otro planeta. El príncipe viaja de asteroide en asteroide y encuentra a extraños adultos, cada uno ocupado en alguna tarea absurda. En la Tierra, un zorro le enseña el valor de la amistad y la responsabilidad. El príncipe comprende que su rosa es única en el mundo porque ha aprendido a quererla. Una serpiente lo ayuda a volver a su planeta y al piloto le queda el recuerdo de su amigo.

Saint-Exupéry escribe frases breves y claras. Los numerosos diálogos ayudan a acostumbrarse al habla cotidiana y a recordar preguntas, respuestas y fórmulas de cortesía.

El libro enseña a hablar con palabras sencillas de sentimientos complejos como la amistad, el amor y la soledad, algo muy útil para mejorar la expresión oral.

Nivel A2–B1.`,
			it: `Il narratore è un aviatore precipitato nel Sahara. Qui incontra il Piccolo Principe, un bambino venuto da un altro pianeta. Il principe viaggia da un asteroide all’altro e incontra strani adulti, ciascuno intento a fare qualcosa di insensato. Sulla Terra una volpe gli insegna il significato dell’amicizia e della responsabilità. Il principe capisce che la sua rosa è unica al mondo perché ha imparato ad amarla. Un serpente lo aiuta a tornare sul suo pianeta e all’aviatore resta il ricordo dell’amico.

Saint-Exupéry scrive frasi brevi e chiare. I tanti dialoghi aiutano a familiarizzare con la lingua parlata e a ricordare domande, risposte e formule di cortesia.

Il libro insegna a parlare con parole semplici di sentimenti complessi come l’amicizia, l’amore e la solitudine. È un ottimo esercizio per esprimersi a voce.

Livello A2–B1.`,
			tr: `Hikâyeyi Sahra Çölü’ne düşen bir pilot anlatır. Pilot orada başka bir gezegenden gelen Küçük Prens’le tanışır. Küçük Prens asteroitleri dolaşırken her biri anlamsız bir işle uğraşan tuhaf yetişkinlerle karşılaşır. Dünya’da bir tilki ona dostluğu ve sorumluluğu öğretir. Prens, gülünü sevdiği için onun dünyada eşi benzeri olmadığını anlar. Bir yılan gezegenine dönmesine yardım eder. Pilota ise dostuyla ilgili anılar kalır.

Saint-Exupéry kısa ve açık cümlelerle yazar. Çok sayıdaki diyalog konuşma diline alışmanıza, soruları, cevapları ve nezaket kalıplarını hatırlamanıza yardımcı olur.

Kitap dostluk, sevgi ve yalnızlık gibi karmaşık duyguları basit sözcüklerle anlatmayı öğretir. Bu da konuşma becerinizi geliştirir.

Seviye A2–B1.`,
		},
		languageCode: languages.fr.code,
		coverFileName: coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const theLittlePrinceChapters = [
	dedication,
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
]
