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
import { chapter_31 } from './chapter_31'
import { chapter_32 } from './chapter_32'
import { chapter_33 } from './chapter_33'
import { chapter_34 } from './chapter_34'
import { chapter_35 } from './chapter_35'
import { chapter_36 } from './chapter_36'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'
import { chapter_8 } from './chapter_8'
import { chapter_9 } from './chapter_9'

// https://www.gutenberg.org/files/52484/52484-h/52484-h.htm

export function pinocchioBookData(s3FolderName: string) {
	const coverFileName = 'pinocchio.webp'

	return {
		author: 'Carlo Collodi',
		name: 'Le Avventure di Pinocchio',
		about: {
			ru: `Сказка рассказывает о деревянной кукле Пиноккио, которую мастер Джеппетто вырезает из полена. Пиноккио оживает, но ведёт себя как непослушный и очень любопытный ребёнок: он убегает из дома, не хочет ходить в школу, легко верит обманщикам и постоянно попадает в опасные ситуации.

По ходу истории Пиноккио встречает разных персонажей: Говорящего Сверчка, Лису и Кота, добрую Фею с голубыми волосами, кукольника Манджафуоко и других. Каждый эпизод становится для него уроком, но он далеко не сразу учится на своих ошибках. Его путь — это постепенное взросление: от капризной и легкомысленной куклы к тому, кто начинает понимать ответственность, труд, честность и любовь к отцу.

Главный интерес книги не только в приключениях, но и в её моральном и социальном смысле. Коллоди показывает детский мир с юмором, иронией и иногда довольно жёсткими последствиями плохих поступков. В отличие от многих современных адаптаций, оригинальная история может быть более мрачной, сатирической и резкой. Это не просто добрая сказка, а произведение о воспитании, бедности, соблазнах, лжи и необходимости делать выбор.

Для изучающего итальянский язык книга полезна тем, что в ней много живых диалогов, бытовой лексики, эмоциональных выражений и повествовательных конструкций. Текст помогает познакомиться с классическим литературным итальянским, при этом сюжет остаётся понятным благодаря ярким сценам и повторяющимся мотивам.

Уровень B1–B2.`,
			en: `Geppetto carves a wooden puppet called Pinocchio from a log. The puppet comes to life and behaves like a wilful, intensely curious child. He runs away, refuses to go to school, readily trusts tricksters and constantly lands in danger.

He meets the Talking Cricket, the Fox and the Cat, the kindly Fairy with Turquoise Hair, the puppeteer Mangiafuoco and many others. Every episode offers a lesson, though Pinocchio is slow to learn from his mistakes. The flighty, headstrong puppet gradually grows up, coming to understand responsibility, hard work, honesty and love for his father.

The adventures carry moral and social weight. Collodi portrays childhood with humour and irony, sometimes letting misdeeds have harsh consequences. Darker, more satirical and sharper than many modern adaptations, the original explores upbringing, poverty, temptation, lies and the need to make choices.

Lively conversations, everyday vocabulary, emotional expressions and narrative patterns make this a rewarding read for learners of Italian. You’ll encounter classic literary Italian while vivid scenes and recurring motifs keep the story easy to follow.

Level B1–B2.`,
			de: `Meister Geppetto schnitzt aus einem Holzscheit die Puppe Pinocchio. Sie erwacht zum Leben und benimmt sich wie ein unartiges, ungeheuer neugieriges Kind. Pinocchio läuft weg, will nicht zur Schule, glaubt jedem Betrüger und gerät ständig in Gefahr.

Er begegnet der sprechenden Grille, dem Fuchs und dem Kater, der gütigen Fee mit den blauen Haaren, dem Puppenspieler Mangiafuoco und vielen anderen. Jede Episode erteilt ihm eine Lektion, doch er lernt nur langsam aus seinen Fehlern. Die launische, leichtsinnige Holzpuppe wird allmählich erwachsen und begreift, was Verantwortung, Arbeit, Ehrlichkeit und Liebe zum Vater bedeuten.

Die Abenteuer haben auch eine moralische und gesellschaftliche Dimension. Collodi schildert die Kinderwelt mit Humor und Ironie, manchmal mit harten Folgen für Fehltritte. Das Original wirkt oft düsterer, satirischer und schärfer als moderne Bearbeitungen. Es geht um Erziehung, Armut, Versuchung, Lügen und die Notwendigkeit, Entscheidungen zu treffen.

Lebendige Dialoge, Alltagswortschatz, Gefühlsausdrücke und typische Erzählstrukturen helfen beim Italienischlernen. Man lernt die klassische italienische Literatursprache kennen und kann dank anschaulicher Szenen und wiederkehrender Motive der Handlung gut folgen.

Niveau B1–B2.`,
			fr: `Geppetto taille dans une bûche un pantin de bois nommé Pinocchio. Il prend vie et se comporte en enfant désobéissant et terriblement curieux. Il s’enfuit, refuse d’aller à l’école, croit volontiers les escrocs et se met sans cesse en danger.

Il rencontre le Grillon parlant, le Renard et le Chat, la bonne Fée aux cheveux bleus, le marionnettiste Mangefeu et bien d’autres. Chaque épisode lui donne une leçon, mais il met du temps à apprendre de ses erreurs. Le pantin capricieux et insouciant grandit et découvre le sens des responsabilités, du travail, de l’honnêteté et de l’amour filial.

Ces aventures ont aussi une portée morale et sociale. Collodi dépeint l’enfance avec humour et ironie, laissant parfois les bêtises avoir de dures conséquences. Souvent plus sombre, satirique et mordant que les adaptations modernes, le conte original parle d’éducation, de pauvreté, de tentations, de mensonges et de la nécessité de choisir.

Dialogues vivants, vocabulaire courant, expressions des émotions et tournures narratives sont précieux pour apprendre l’italien. Les scènes marquantes et les motifs récurrents permettent de suivre l’intrigue tout en découvrant l’italien littéraire classique.

Niveau B1–B2.`,
			es: `Geppetto talla en un leño un muñeco de madera llamado Pinocho. Cobra vida y se comporta como un niño desobediente y muy curioso. Se escapa de casa, se niega a ir a la escuela, se fía de los embaucadores y se mete en peligros constantemente.

Conoce al Grillo Parlante, al Zorro y al Gato, a la bondadosa Hada de Cabellos Azules, al titiritero Tragafuegos y a muchos más. Cada episodio le da una lección, aunque tarda en aprender de sus errores. El muñeco caprichoso e irreflexivo va madurando y comprende el valor de la responsabilidad, el trabajo, la honradez y el amor a su padre.

Las aventuras tienen también un sentido moral y social. Collodi retrata la infancia con humor e ironía y a veces las travesuras tienen consecuencias muy duras. El original puede ser más oscuro, satírico y mordaz que muchas versiones modernas. Habla de educación, pobreza, tentaciones, mentiras y la necesidad de elegir.

Los diálogos vivos, el vocabulario cotidiano, las expresiones emotivas y las estructuras narrativas ayudan a aprender italiano. Las escenas vívidas y los motivos recurrentes permiten seguir la trama mientras descubres el italiano literario clásico.

Nivel B1–B2.`,
			it: `Geppetto ricava da un pezzo di legno un burattino di nome Pinocchio. Pinocchio prende vita e si comporta come un bambino disobbediente e curiosissimo. Scappa di casa, non vuole andare a scuola, si fida facilmente degli imbroglioni e si caccia di continuo nei guai.

Incontra il Grillo Parlante, la Volpe e il Gatto, la buona Fata dai capelli turchini, il burattinaio Mangiafoco e tanti altri. Ogni episodio gli dà una lezione, ma tarda a imparare dai propri errori. Il burattino capriccioso e sventato cresce a poco a poco e comincia a capire il valore della responsabilità, del lavoro, dell’onestà e dell’amore per il padre.

Le avventure hanno anche un significato morale e sociale. Collodi racconta l’infanzia con umorismo e ironia, mostrando conseguenze talvolta dure delle cattive azioni. L’originale può essere più cupo, satirico e tagliente di molti adattamenti moderni. Parla di educazione, povertà, tentazioni, bugie e necessità di scegliere.

Chi studia italiano trova dialoghi vivaci, lessico quotidiano, espressioni emotive e costrutti narrativi. Le scene incisive e i motivi ricorrenti rendono la trama facile da seguire mentre si scopre l’italiano letterario classico.

Livello B1–B2.`,
			tr: `Geppetto Usta bir odun parçasından Pinokyo adında tahta bir kukla yapar. Canlanan Pinokyo söz dinlemeyen, çok meraklı bir çocuk gibi davranır. Evden kaçar, okula gitmek istemez, düzenbazlara kolayca inanır ve kendini sürekli tehlikeye atar.

Konuşan Cırcır Böceği, Tilki ile Kedi, iyi kalpli Mavi Saçlı Peri, kuklacı Mangiafuoco ve daha pek çok kişiyle karşılaşır. Her olay bir ders niteliğindedir ama Pinokyo’nun hatalarından ders alması zaman alır. Kaprisli, düşüncesiz kukla yavaş yavaş büyür, sorumluluğun, emeğin, dürüstlüğün ve babasına duyduğu sevginin anlamını kavrar.

Maceralar ahlaki ve toplumsal açıdan da ilgi çekicidir. Collodi çocukların dünyasını mizah ve ironiyle anlatır. Yanlış davranışların sonuçları bazen ağırdır. Özgün metin günümüzdeki pek çok uyarlamadan daha karanlık, hicivli ve sert olabilir. Eğitim, yoksulluk, baştan çıkarıcı şeyler, yalanlar ve seçim yapma zorunluluğu üzerinde durur.

Canlı diyaloglar, günlük sözcükler, duyguları aktaran ifadeler ve anlatı kalıpları İtalyanca öğrenenler için yararlıdır. Çarpıcı sahneler ve tekrarlanan motifler sayesinde klasik İtalyan edebiyatının diliyle tanışırken olayları kolayca takip edebilirsiniz.

Seviye B1–B2.`,
		},
		languageCode: languages.it.code,
		coverFileName: coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const pinocchioChapters = [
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
	chapter_31,
	chapter_32,
	chapter_33,
	chapter_34,
	chapter_35,
	chapter_36,
]
