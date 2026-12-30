import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
import { chapter_2 } from './chapter_2'
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'
import { chapter_8 } from './chapter_8'

export function jungleTalesBookData(s3FolderName: string) {
	const coverFileName = 'jungleTales.webp'

	return {
		author: 'Horacio Quiroga',
		name: 'Cuentos de la selva',
		about: {
			ru: `Сборник рассказов написан уругвайским писателем Horacio Quiroga и переносит читателя в густые джунгли Южной Америки.

Действие происходит в сельве — дикой, живой и немного опасной. Главные герои здесь — животные: ягуары, попугаи, коати, черепахи. Они думают, чувствуют, дружат, ошибаются и сталкиваются с трудностями, почти как люди. Короткие и запоминающиеся сюжеты: животные помогают друг другу в беде, противостоят опасностям джунглей или сталкиваться с человеком — существом, которое здесь часто выглядит самым непредсказуемым. В этих историю есть и напряжение, и даже немного жесткости, что делает их более живыми и настоящими.

Главный интерес книги — в атмосфере и простоте подачи. Ты как будто оказываешься внутри тропического леса: слышишь звуки, видишь цвета, ощущаешь жару и влажность.

Язык у Квироги достаточно простой и прямой: много коротких предложений, часто используется повторяющаяся лексика, диалоги и действия преобладают над сложными рассуждениями. Это делает книгу удобной для изучающих испанский: вы быстро начинаете понимать структуру фраз, запоминать базовую лексику (животные, природа, действия) и не перегружаетесь сложной грамматикой.

Отдельный плюс — рассказы короткие. Можно читать по одному за раз и чувствовать завершённость, а не «тащить» длинный роман.

Рекомендуемый уровень A2-B1`,
			en: `Uruguayan writer Horacio Quiroga’s collection of stories takes you deep into the jungles of South America.

The rainforest is wild, alive and a little dangerous. Jaguars, parrots, coatis and tortoises think, feel, make friends, make mistakes and face hardships much as people do. In short, memorable adventures they help each other in trouble, brave the dangers of the jungle or encounter humans, often the most unpredictable creatures of all. Suspense and touches of cruelty give these tales a vivid sense of reality.

The atmosphere and simple storytelling draw you in. You can almost hear the forest, see its colours and feel the heat and humidity.

Quiroga writes simply and directly. Short sentences, repeated words, dialogue and action take precedence over complex arguments. Learners of Spanish quickly grasp sentence patterns and remember basic words for animals, nature and actions without getting bogged down in grammar.

Another advantage is the length. Read one story at a time and enjoy finishing it without having to work your way through a long novel.

Recommended level A2–B1`,
			de: `Diese Erzählungen des uruguayischen Schriftstellers Horacio Quiroga führen tief in den südamerikanischen Dschungel.

Im wilden, lebendigen und etwas gefährlichen Regenwald spielen Tiere die Hauptrolle. Jaguare, Papageien, Nasenbären und Schildkröten denken, fühlen, schließen Freundschaften, irren sich und haben Probleme wie wir. In kurzen, einprägsamen Geschichten helfen sie einander in der Not, trotzen den Gefahren des Waldes oder begegnen dem Menschen, dem oft unberechenbarsten Wesen hier. Spannung und eine gewisse Härte lassen die Geschichten lebendig und echt wirken.

Der Reiz liegt in der Atmosphäre und der schlichten Erzählweise. Man hört förmlich die Geräusche des Waldes, sieht seine Farben und spürt Hitze und Feuchtigkeit.

Quiroga schreibt einfach und direkt. Viele kurze Sätze, wiederkehrende Wörter, Dialoge und Handlung überwiegen gegenüber komplizierten Überlegungen. So erfassen Spanischlernende schnell den Satzbau und lernen Grundwortschatz zu Tieren, Natur und Handlungen, ohne von schwieriger Grammatik überfordert zu werden.

Ein weiterer Vorteil ist die Kürze. Man kann jeweils eine ganze Geschichte lesen und abschließen, ohne sich durch einen langen Roman arbeiten zu müssen.

Empfohlenes Niveau A2–B1`,
			fr: `Ce recueil de l’écrivain uruguayen Horacio Quiroga plonge le lecteur dans les jungles épaisses d’Amérique du Sud.

Dans la forêt tropicale, sauvage, animée et un peu dangereuse, les héros sont des jaguars, des perroquets, des coatis et des tortues. Presque comme nous, ils pensent, ressentent, se lient d’amitié, se trompent et affrontent des difficultés. Dans ces récits courts et mémorables, ils s’entraident, bravent les dangers de la jungle ou rencontrent l’homme, souvent la créature la plus imprévisible qui soit. Le suspense et une pointe de cruauté rendent ces histoires vivantes et vraies.

Le charme tient à l’atmosphère et à la simplicité du récit. On croit entendre les bruits de la forêt, voir ses couleurs et sentir la chaleur humide.

Quiroga écrit dans une langue simple et directe. Phrases courtes, mots récurrents, dialogues et actions l’emportent sur les raisonnements complexes. On saisit vite la structure des phrases espagnoles et on retient le vocabulaire de base des animaux, de la nature et des actions sans se perdre dans la grammaire.

Autre atout, la brièveté des contes. On peut en lire un à la fois et savourer une histoire complète sans s’engager dans un long roman.

Niveau recommandé A2–B1`,
			es: `Esta colección de cuentos del escritor uruguayo Horacio Quiroga nos adentra en las espesuras de la selva sudamericana.

En una selva salvaje, llena de vida y algo peligrosa, los protagonistas son jaguares, loros, coatíes y tortugas. Piensan, sienten, hacen amigos, se equivocan y afrontan dificultades casi como las personas. En tramas breves y memorables se ayudan en apuros, desafían los peligros de la selva o se topan con el ser humano, a menudo la criatura más imprevisible del lugar. La tensión y cierta crudeza dan vida y veracidad a los cuentos.

El encanto del libro reside en la atmósfera y la sencillez del relato. Parece que estás en plena selva, oyes sus sonidos, ves sus colores y sientes el calor y la humedad.

Quiroga escribe con sencillez y franqueza. Predominan las frases cortas, las palabras recurrentes, los diálogos y la acción sobre los razonamientos complejos. Quienes estudian español captan pronto la estructura de las frases y recuerdan el vocabulario básico de animales, naturaleza y acciones sin agobiarse con la gramática.

Otra ventaja es la brevedad. Puedes leer un cuento cada vez y disfrutar de una historia completa sin tener que avanzar a duras penas por una novela larga.

Nivel recomendado A2–B1`,
			it: `Questa raccolta dello scrittore uruguaiano Horacio Quiroga porta il lettore nel fitto della giungla sudamericana.

Nella foresta tropicale, selvaggia, viva e un po’ pericolosa, i protagonisti sono giaguari, pappagalli, coati e tartarughe. Pensano, provano emozioni, fanno amicizia, sbagliano e affrontano difficoltà quasi come noi. In storie brevi e memorabili si aiutano nei guai, sfidano i pericoli della giungla o incontrano l’uomo, spesso la creatura più imprevedibile del luogo. La tensione e un pizzico di durezza rendono i racconti vivi e autentici.

Il fascino sta nell’atmosfera e nella semplicità del racconto. Sembra di essere nella foresta, di sentirne i suoni, vederne i colori e avvertire il caldo e l’umidità.

Quiroga scrive in modo semplice e diretto. Frasi brevi, parole ricorrenti, dialoghi e azione prevalgono sui ragionamenti complessi. Chi studia spagnolo coglie presto la struttura delle frasi e ricorda il lessico di base di animali, natura e azioni senza perdersi nella grammatica.

Un altro vantaggio è la brevità. Si può leggere un racconto alla volta e godersi una storia completa senza dover affrontare un lungo romanzo.

Livello consigliato A2–B1`,
			tr: `Uruguaylı yazar Horacio Quiroga’nın öyküleri okuru Güney Amerika’nın sık ormanlarına götürür.

Yabani, hayat dolu ve biraz tehlikeli yağmur ormanının kahramanları jaguarlar, papağanlar, koatiler ve kaplumbağalardır. Neredeyse insanlar gibi düşünür, hisseder, dost olur, hata yapar ve zorluklarla karşılaşırlar. Bu kısa, akılda kalıcı öykülerde birbirlerine yardım eder, ormanın tehlikelerine göğüs gerer ya da çoğu zaman ormanın en öngörülemez canlısı olan insanla karşılaşırlar. Gerilim ve yer yer hissedilen sertlik öykülere canlılık ve gerçeklik katar.

Kitabın çekiciliği atmosferinde ve sade anlatımındadır. Kendinizi ormanda bulmuş gibi sesleri duyar, renkleri görür, sıcağı ve nemi hissedersiniz.

Quiroga sade ve doğrudan yazar. Kısa cümleler ve tekrarlanan sözcükler sık görülür. Karmaşık düşüncelerden çok konuşmalar ve olaylar öne çıkar. İspanyolca öğrenirken ağır dil bilgisiyle uğraşmadan cümle yapılarını hızla kavrar, hayvanlar, doğa ve eylemlerle ilgili temel sözcükleri hatırlarsınız.

Öykülerin kısa olması da avantajdır. Uzun bir romanı sürdürmek zorunda kalmadan her seferinde bir öykü okuyup bitirmenin keyfini yaşayabilirsiniz.

Önerilen seviye A2–B1`,
		},
		languageCode: languages.es.code,
		coverFileName: coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const jungleTalesChapters = [
	chapter_1,
	chapter_2,
	chapter_3,
	chapter_4,
	chapter_5,
	chapter_6,
	chapter_7,
	chapter_8,
]
