import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
import { chapter_10 } from './chapter_10'
import { chapter_11 } from './chapter_11'
import { chapter_2 } from './chapter_2'
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'
import { chapter_8 } from './chapter_8'
import { chapter_9 } from './chapter_9'

export function processBookData(s3FolderName: string) {
	const coverFileName = 'process.webp'

	return {
		author: 'Franz Kafka',
		name: 'Der Prozess',
		about: {
			ru: `Роман рассказывает о Йозефе К., банковском служащем, который однажды утром неожиданно узнаёт, что против него начат судебный процесс. При этом ему не объясняют, в чём именно его обвиняют. Он остаётся на свободе и продолжает работать, но постепенно всё больше втягивается в странную и непонятную систему суда.

Он пытается разобраться, кто его обвиняет, как устроен суд и что он может сделать для своей защиты. Он встречает разных людей: чиновников, адвоката, художника, священника. Каждый из них как будто что-то знает о системе, но никто не даёт ясного ответа. Чем дальше развивается история, тем сильнее герой чувствует бессилие перед невидимой властью.

Главный интерес романа — не в конкретном преступлении, а в атмосфере неопределённости, страха и абсурда. Кафка показывает человека, который пытается мыслить логично, но сталкивается с миром, где обычная логика не работает. Суд в романе можно понимать по-разному: как бюрократическую систему, как чувство вины, как давление общества или как символ человеческой беспомощности.

Для изучающего немецкий язык книга полезна тем, что в ней много точных описаний внутреннего состояния героя, официальной и полуофициальной лексики, диалогов с недосказанностью и сложных синтаксических конструкций. Язык автора внешне не всегда кажется трудным: предложения часто ясные и спокойные. Но смысл бывает сложным, потому что многое остаётся не объяснённым напрямую.

Книга подходит тем, кто уже уверенно читает по-немецки и хочет познакомиться с классической литературой XX века.

Уровень B2-С1.`,
			en: `One morning Josef K., a bank employee, learns to his surprise that legal proceedings have begun against him. Nobody tells him what he is accused of. He remains free and goes on working, but is drawn ever deeper into a strange, baffling court system.

Who is accusing him? How does the court work? How can he defend himself? He meets officials, a lawyer, a painter and a priest. Each seems to know something about the system, yet nobody gives a clear answer. As the story unfolds he feels increasingly powerless before an unseen authority.

The particular crime matters less than the atmosphere of uncertainty, fear and absurdity. Kafka portrays a man trying to reason his way through a world where ordinary logic fails. The court can be read as bureaucracy, a sense of guilt, social pressure or a symbol of human helplessness.

For learners of German the novel offers precise accounts of the hero’s state of mind, formal and semi-formal vocabulary, conversations full of things left unsaid and complex sentence structures. The prose often seems deceptively plain, its sentences calm and clear. The meaning can be elusive because so much is never explained outright.

A good choice if you already read German confidently and want to explore twentieth-century classics.

Level B2–C1.`,
			de: `Eines Morgens erfährt der Bankangestellte Josef K. überraschend, dass ein Verfahren gegen ihn läuft. Was man ihm vorwirft, sagt ihm niemand. Er bleibt auf freiem Fuß und arbeitet weiter, gerät aber immer tiefer in ein seltsames, undurchschaubares Gerichtswesen.

Wer klagt ihn an? Wie funktioniert das Gericht? Wie kann er sich verteidigen? Er trifft Beamte, einen Advokaten, einen Maler und einen Geistlichen. Alle scheinen etwas über das System zu wissen, doch niemand gibt eine klare Antwort. Gegenüber der unsichtbaren Macht fühlt sich K. zunehmend ohnmächtig.

Entscheidend ist weniger ein konkretes Verbrechen als die Atmosphäre von Ungewissheit, Angst und Absurdität. Kafka zeigt einen Menschen, der logisch zu denken versucht, wo die gewohnte Logik versagt. Das Gericht lässt sich als Bürokratie, Schuldgefühl, gesellschaftlicher Druck oder Sinnbild menschlicher Hilflosigkeit deuten.

Deutschlernende finden genaue Schilderungen von K.s Innenleben, formellen und halbformellen Wortschatz, Gespräche voller Andeutungen und komplexe Satzgefüge. Auf den ersten Blick wirkt die Sprache oft einfach, die Sätze klar und ruhig. Der Sinn ist mitunter schwer zu erfassen, weil so vieles unausgesprochen bleibt.

Für alle, die bereits sicher auf Deutsch lesen und die Klassiker des 20. Jahrhunderts kennenlernen möchten.

Niveau B2–C1.`,
			fr: `Un matin, Joseph K., employé de banque, apprend avec stupeur qu’une procédure judiciaire est engagée contre lui. Personne ne lui dit de quoi on l’accuse. Il reste libre et continue de travailler, mais se trouve peu à peu pris dans les rouages d’une justice étrange et opaque.

Qui l’accuse ? Comment fonctionne le tribunal ? Comment se défendre ? Il rencontre des fonctionnaires, un avocat, un peintre et un prêtre. Tous semblent savoir quelque chose, mais aucun ne donne de réponse claire. Face à ce pouvoir invisible, il se sent de plus en plus impuissant.

Le crime précis importe moins que le climat d’incertitude, de peur et d’absurdité. Kafka dépeint un homme qui tente de raisonner dans un monde où la logique ordinaire échoue. Le tribunal peut représenter la bureaucratie, la culpabilité, la pression sociale ou l’impuissance humaine.

Pour qui apprend l’allemand, le roman offre des descriptions précises des états d’âme de K., un vocabulaire formel et semi-formel, des dialogues pleins de sous-entendus et une syntaxe complexe. Les phrases souvent claires et posées paraissent accessibles. Le sens peut pourtant être difficile à saisir, tant de choses restant implicites.

Pour qui lit déjà l’allemand avec aisance et souhaite découvrir les classiques du XXᵉ siècle.

Niveau B2–C1.`,
			es: `Una mañana, Josef K., empleado de banca, descubre con sorpresa que se ha abierto un proceso judicial contra él. Nadie le explica de qué se le acusa. Sigue en libertad y continúa trabajando, pero se ve cada vez más atrapado en un sistema judicial extraño e incomprensible.

Intenta averiguar quién lo acusa, cómo funciona el tribunal y cómo puede defenderse. Conoce a funcionarios, un abogado, un pintor y un sacerdote. Todos parecen saber algo del sistema, pero nadie le da una respuesta clara. Su impotencia ante ese poder invisible va en aumento.

El delito concreto importa menos que la atmósfera de incertidumbre, miedo y absurdo. Kafka muestra a un hombre que intenta razonar en un mundo donde la lógica habitual falla. El tribunal puede representar la burocracia, la culpa, la presión social o la indefensión humana.

Para quien estudia alemán destacan las descripciones precisas del estado de ánimo de K., el vocabulario formal y semiformal, los diálogos llenos de sobreentendidos y la sintaxis compleja. Las frases suelen ser claras y serenas y a primera vista parecen sencillas. El sentido puede resultar difícil porque mucho queda sin explicar.

Para quienes ya leen en alemán con soltura y quieren conocer los clásicos del siglo XX.

Nivel B2–C1.`,
			it: `Una mattina Josef K., impiegato di banca, scopre con sorpresa che è stato avviato un processo a suo carico. Nessuno gli spiega di cosa sia accusato. Resta libero e continua a lavorare, ma viene coinvolto sempre più a fondo in un sistema giudiziario strano e incomprensibile.

Cerca di capire chi lo accusa, come funziona il tribunale e come difendersi. Incontra funzionari, un avvocato, un pittore e un sacerdote. Tutti sembrano sapere qualcosa, ma nessuno dà una risposta chiara. Di fronte a quel potere invisibile si sente sempre più impotente.

Più del singolo reato conta l’atmosfera di incertezza, paura e assurdità. Kafka ritrae un uomo che cerca di ragionare in un mondo in cui la logica comune non funziona. Il tribunale può rappresentare la burocrazia, il senso di colpa, la pressione sociale o l’impotenza umana.

Chi studia tedesco troverà descrizioni precise dello stato d’animo di K., lessico formale e semiformale, dialoghi pieni di sottintesi e costrutti sintattici complessi. Le frasi spesso chiare e pacate sembrano semplici a prima vista. Il senso può risultare difficile perché molto resta implicito.

Per chi legge già con sicurezza in tedesco e vuole avvicinarsi ai classici del Novecento.

Livello B2–C1.`,
			tr: `Banka memuru Josef K. bir sabah hakkında dava açıldığını öğrenince şaşırır. Kimse ona neyle suçlandığını söylemez. Özgürdür, işine devam eder ama tuhaf ve anlaşılmaz bir yargı düzeninin içine giderek daha çok çekilir.

Kendisini kimin suçladığını, mahkemenin nasıl işlediğini ve kendini nasıl savunabileceğini çözmeye çalışır. Memurlarla, bir avukatla, bir ressamla ve bir rahiple tanışır. Her biri sistem hakkında bir şeyler biliyor gibidir ama hiçbiri açık bir cevap vermez. Görünmez bir güç karşısında kendini giderek daha çaresiz hisseder.

Romanda belirli bir suçtan çok belirsizlik, korku ve saçmalık duygusu öne çıkar. Kafka, alışılmış mantığın işlemediği bir dünyada mantıklı düşünmeye çalışan bir insanı anlatır. Mahkeme bürokrasi, suçluluk duygusu, toplum baskısı ya da insanın çaresizliğinin simgesi olarak yorumlanabilir.

Almanca öğrenenler için kahramanın ruh hâlini incelikle anlatan betimlemeler, resmî ve yarı resmî sözcükler, imalı konuşmalar ve karmaşık cümle yapıları yararlıdır. Açık ve sakin cümleler ilk bakışta kolay görünür. Pek çok şey doğrudan açıklanmadığı için anlamı kavramak bazen güçtür.

Almancayı rahatça okuyabilen ve 20. yüzyıl klasiklerini tanımak isteyenler için uygundur.

Seviye B2–C1.`,
		},
		languageCode: languages.de.code,
		coverFileName: coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const processChapters = [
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
]
