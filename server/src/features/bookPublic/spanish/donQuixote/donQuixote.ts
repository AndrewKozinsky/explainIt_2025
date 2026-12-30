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

export function donQuixoteBookData(s3FolderName: string) {
	const coverFileName = 'donQuixote.webp'

	return {
		author: 'Miguel de Cervantes Saavedra',
		name: 'Don Quijote de la Mancha',
		about: {
			ru: `Роман рассказывает о пожилом идальго Алонсо Кихано, который слишком много читает рыцарских романов и однажды решает сам стать странствующим рыцарем. Он берёт себе имя Дон Кихот Ламанчский, надевает старые доспехи, выбирает коня Росинанта и отправляется в путь, чтобы защищать слабых, совершать подвиги и прославить свою воображаемую даму сердца — Дульсинею Тобосскую.

Позже к нему присоединяется крестьянин Санчо Панса. Дон Кихот обещает ему богатство и власть, а Санчо становится его оруженосцем. Вместе они путешествуют по Испании и попадают в разные смешные и странные ситуации. Дон Кихот видит мир через призму рыцарских книг: обычные мельницы кажутся ему великанами, постоялые дворы — замками, а простые люди — важными героями или врагами.

Главный интерес книги — в столкновении мечты и реальности. Дон Кихот часто ошибается и выглядит смешным, но при этом он остаётся благородным, смелым и верным своим идеалам. Санчо Панса, наоборот, смотрит на мир более практично, но постепенно тоже начинает меняться под влиянием своего господина. Их разговоры создают один из самых известных литературных дуэтов: мечтателя и реалиста.

Роман можно читать как приключенческую и комическую историю, но в нём есть и более глубокие темы: сила воображения, человеческое достоинство, конфликт между идеалом и повседневной жизнью, влияние книг на человека. Сервантес одновременно высмеивает старые рыцарские романы и показывает, почему людям всё равно нужны мечты, честь и вера в смысл своих поступков.

Для изучающего испанский язык книга полезна тем, что в ней много живых диалогов, описаний путешествий, бытовых сцен и характерной испанской лексики. Особенно интересны разговоры Дон Кихота и Санчо Пансы: в них встречаются разные стили речи — более возвышенный и книжный у Дон Кихота и более простой, народный у Санчо.

Рекомендуемый уровень B1–B2 (Intermediate / Upper-Intermediate)`,
			en: `Alonso Quixano, an ageing gentleman, reads so many romances of chivalry that one day he decides to become a knight-errant himself. Calling himself Don Quixote of La Mancha, he dons old armour, chooses Rocinante as his steed and sets out to defend the weak, perform great deeds and honour his imagined lady, Dulcinea del Toboso.

The peasant Sancho Panza joins him as his squire, lured by promises of wealth and power. Together they roam Spain, stumbling into strange and comic situations. Don Quixote sees everything through his books. Windmills become giants, inns become castles and ordinary people become great heroes or foes.

The fascination lies in the clash between dreams and reality. Often mistaken and ridiculous, Don Quixote remains noble, brave and true to his ideals. Practical Sancho gradually changes under his master’s influence. Their conversations bring to life one of literature’s great double acts, the dreamer and the realist.

This comic adventure also explores the power of imagination, human dignity, the tension between ideals and daily life and the influence of books. Cervantes pokes fun at old romances while showing why people still need dreams, honour and faith in the meaning of their actions.

Learners of Spanish will find lively dialogue, accounts of journeys, everyday scenes and distinctly Spanish expressions. Listen especially to how the two companions speak, Don Quixote in lofty literary language and Sancho in the plain speech of the people.

Recommended level B1–B2 (Intermediate / Upper-Intermediate)`,
			de: `Der ältere Landedelmann Alonso Quijano liest so viele Ritterromane, dass er eines Tages selbst fahrender Ritter werden will. Er nennt sich Don Quijote von der Mancha, legt eine alte Rüstung an, wählt Rosinante zum Ross und zieht aus, um Schwache zu beschützen, Heldentaten zu vollbringen und seine erträumte Herzensdame Dulcinea von Toboso zu verherrlichen.

Mit dem Versprechen von Reichtum und Macht gewinnt er den Bauern Sancho Pansa als Knappen. Auf ihrer Reise durch Spanien geraten sie in allerlei komische und seltsame Situationen. Durch die Brille seiner Ritterbücher sieht Don Quijote in Windmühlen Riesen, in Wirtshäusern Burgen und in gewöhnlichen Menschen große Helden oder Feinde.

Der Reiz liegt im Zusammenprall von Traum und Wirklichkeit. Don Quijote irrt oft und wirkt lächerlich, bleibt aber edelmütig, mutig und seinen Idealen treu. Auch der praktisch denkende Sancho verändert sich unter dem Einfluss seines Herrn. Ihre Gespräche machen Träumer und Realisten zu einem der berühmtesten Paare der Literatur.

Die komische Abenteuergeschichte handelt auch von der Kraft der Fantasie, Menschenwürde, dem Konflikt zwischen Ideal und Alltag und dem Einfluss von Büchern. Cervantes verspottet alte Ritterromane und zeigt zugleich, warum Menschen Träume, Ehre und den Glauben an den Sinn ihres Handelns brauchen.

Spanischlernende entdecken lebhafte Dialoge, Reisebeschreibungen, Alltagsszenen und typisch spanische Wendungen. Besonders reizvoll ist der Wechsel zwischen Don Quijotes gehobener, literarischer Sprache und Sanchos schlichter, volkstümlicher Rede.

Empfohlenes Niveau B1–B2 (Mittelstufe / obere Mittelstufe)`,
			fr: `Alonso Quijano, un gentilhomme vieillissant, lit tant de romans de chevalerie qu’il décide un jour de devenir chevalier errant. Il prend le nom de don Quichotte de la Manche, revêt une vieille armure, choisit Rossinante pour monture et part défendre les faibles, accomplir des exploits et célébrer sa dame imaginaire, Dulcinée du Toboso.

Séduit par des promesses de richesse et de pouvoir, le paysan Sancho Panza devient son écuyer. Ensemble, ils parcourent l’Espagne et vivent des aventures cocasses et étranges. À travers ses lectures, don Quichotte prend les moulins pour des géants, les auberges pour des châteaux et les gens ordinaires pour de grands héros ou des ennemis.

Tout le charme vient du choc entre rêve et réalité. Souvent dans l’erreur et ridicule, don Quichotte reste noble, courageux et fidèle à ses idéaux. Le pragmatique Sancho change peu à peu au contact de son maître. Leurs échanges font vivre un duo littéraire célèbre, le rêveur et le réaliste.

Cette aventure comique explore aussi la puissance de l’imagination, la dignité humaine, le conflit entre idéal et quotidien et l’influence des livres. Cervantès raille les vieux romans de chevalerie tout en montrant pourquoi on a besoin de rêves, d’honneur et de croire au sens de ses actes.

Pour apprendre l’espagnol, on profite de dialogues animés, de récits de voyage, de scènes quotidiennes et de tournures typiques. Les conversations des deux compagnons font entendre le langage noble et livresque de don Quichotte et le parler simple et populaire de Sancho.

Niveau recommandé B1–B2 (intermédiaire / intermédiaire supérieur)`,
			es: `Alonso Quijano, un hidalgo de cierta edad, lee tantos libros de caballerías que un día decide hacerse caballero andante. Se da el nombre de don Quijote de la Mancha, se pone una vieja armadura, elige a Rocinante como montura y sale a defender a los débiles, realizar hazañas y dar gloria a su dama imaginaria, Dulcinea del Toboso.

Después se le une el campesino Sancho Panza, que acepta ser su escudero a cambio de promesas de riqueza y poder. Juntos recorren España y viven situaciones cómicas y extrañas. Don Quijote ve el mundo a través de sus lecturas. Confunde molinos con gigantes, ventas con castillos y gente corriente con grandes héroes o enemigos.

El interés nace del choque entre sueño y realidad. Don Quijote se equivoca a menudo y hace el ridículo, pero sigue siendo noble, valiente y fiel a sus ideales. Sancho, más práctico, también va cambiando bajo la influencia de su amo. Sus conversaciones dan vida a una de las parejas más célebres de la literatura, el soñador y el realista.

Esta aventura cómica explora el poder de la imaginación, la dignidad humana, el conflicto entre el ideal y la vida cotidiana y la influencia de los libros. Cervantes se burla de los viejos libros de caballerías y muestra por qué seguimos necesitando sueños, honor y fe en el sentido de nuestros actos.

Quienes aprenden español encontrarán diálogos vivos, descripciones de viajes, escenas cotidianas y vocabulario típicamente español. Destacan las conversaciones entre don Quijote, de habla elevada y libresca, y Sancho, de lenguaje sencillo y popular.

Nivel recomendado B1–B2 (intermedio / intermedio alto)`,
			it: `Alonso Quijano, un anziano gentiluomo, legge tanti romanzi cavallereschi che un giorno decide di farsi cavaliere errante. Prende il nome di don Chisciotte della Mancia, indossa una vecchia armatura, sceglie Ronzinante come destriero e parte per difendere i deboli, compiere imprese e celebrare la sua dama immaginaria, Dulcinea del Toboso.

Allettato da promesse di ricchezza e potere, il contadino Sancio Panza diventa il suo scudiero. Insieme percorrono la Spagna e vivono situazioni buffe e strane. Don Chisciotte vede il mondo attraverso le sue letture. Scambia mulini per giganti, locande per castelli e gente comune per grandi eroi o nemici.

Il fascino nasce dallo scontro fra sogno e realtà. Don Chisciotte spesso sbaglia e si rende ridicolo, ma resta nobile, coraggioso e fedele ai suoi ideali. Anche il pragmatico Sancio cambia a poco a poco sotto l’influenza del padrone. I loro dialoghi danno vita a una celebre coppia letteraria, il sognatore e il realista.

L’avventura comica esplora anche la forza dell’immaginazione, la dignità umana, il conflitto tra ideale e quotidianità e l’influenza dei libri. Cervantes deride i vecchi romanzi cavallereschi e mostra perché abbiamo ancora bisogno di sogni, onore e fiducia nel senso delle nostre azioni.

Chi studia spagnolo troverà dialoghi vivaci, descrizioni di viaggi, scene quotidiane e lessico tipicamente spagnolo. Spiccano le conversazioni tra don Chisciotte, dal linguaggio aulico e libresco, e Sancio, dalla parlata semplice e popolare.

Livello consigliato B1–B2 (intermedio / intermedio superiore)`,
			tr: `Yaşlı soylu Alonso Quijano o kadar çok şövalye romanı okur ki bir gün kendisi de gezgin şövalye olmaya karar verir. La Manchalı Don Kişot adını alır, eski bir zırh kuşanır, atı Rocinante’yi seçer ve güçsüzleri korumak, kahramanlıklar yapmak, hayalindeki sevgilisi Tobosolu Dulcinea’nın adını yüceltmek için yola çıkar.

Zenginlik ve iktidar vaatlerine kanan köylü Sancho Panza ona silahtar olur. Birlikte İspanya’yı dolaşır, komik ve tuhaf durumlara düşerler. Dünyayı şövalye romanlarının gözünden gören Don Kişot yel değirmenlerini dev, hanları şato, sıradan insanları büyük kahramanlar ya da düşmanlar sanır.

Kitabın çekiciliği hayalle gerçeğin çatışmasındadır. Sık sık yanılıp gülünç duruma düşse de Don Kişot soylu, cesur ve ideallerine sadık kalır. Daha gerçekçi olan Sancho da efendisinin etkisiyle değişmeye başlar. Sohbetleri edebiyatın en ünlü ikililerinden birine, hayalperest ile gerçekçiye hayat verir.

Bu komik macera hayal gücünü, insan onurunu, ideallerle gündelik hayatın çatışmasını ve kitapların insan üzerindeki etkisini de işler. Cervantes eski şövalye romanlarıyla alay ederken insanın neden hâlâ hayallere, onura ve yaptıklarının anlamına inanmaya ihtiyaç duyduğunu gösterir.

Canlı konuşmalar, yolculuk betimlemeleri, gündelik sahneler ve İspanyolcaya özgü ifadeler dil öğrenenler için yararlıdır. İkilinin sohbetlerinde Don Kişot’un gösterişli, edebî dili ile Sancho’nun sade halk dili özellikle dikkat çeker.

Önerilen seviye B1–B2 (orta / orta üstü)`,
		},
		languageCode: languages.es.code,
		coverFileName: coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
		coverBackgroundColor: '#a68a6a',
	}
}

export const donQuixoteChapters = [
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
