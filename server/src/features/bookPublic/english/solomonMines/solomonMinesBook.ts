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
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'
import { chapter_8 } from './chapter_8'
import { chapter_9 } from './chapter_9'
import { intro } from './intro'

export function solomonMinesBookData(s3FolderName: string) {
	const coverFileName = 'king_solomon_mines.webp'

	return {
		author: 'Henry Rider Haggard',
		name: "King Solomon's mines",
		about: {
			ru: `Роман рассказывает о путешествии охотника и проводника Аллана Квотермейна, который соглашается помочь двум английским джентльменам найти пропавшего брата одного из них. Поиски ведут героев вглубь Африки, к легендарным копям царя Соломона, где, по слухам, скрыты огромные сокровища.

Путь оказывается опасным и почти невозможным. Герои пересекают пустыню, страдают от жажды и усталости, проходят через горы и попадают в неизвестную страну, живущую по своим законам. Там они оказываются втянутыми в борьбу за власть, сталкиваются с жестокостью, предательством, суевериями и военными столкновениями. Постепенно становится ясно, что их путешествие — это не только поиск богатства, но и испытание характера, верности и мужества.

Главный интерес романа — в духе приключения. В книге есть всё, что стало классикой жанра: опасная экспедиция, загадочная карта, потерянная цивилизация, древние сокровища, смертельные испытания и герои, которые должны сохранять хладнокровие в экстремальных ситуациях. Аллан Квотермейн при этом не выглядит идеальным супергероем: он практичен, осторожен, иногда сомневается, но умеет выживать и принимать решения.

Важно помнить, что роман написан в XIX веке и отражает взгляды своего времени. В нём есть колониальный взгляд на Африку и её народы, а некоторые описания сегодня могут казаться устаревшими или стереотипными. Поэтому книгу полезно читать не только как приключенческий роман, но и как текст своей эпохи.

Для изучающего английский язык книга полезна богатой приключенческой лексикой: путешествия, охота, оружие, природа, опасность, военные действия, описание внешности и характера. В тексте много подробных описаний ландшафта, пути, физических трудностей и напряжённых сцен. Диалоги тоже встречаются, но значительная часть романа — это рассказ от первого лица, где Квотермейн подробно объясняет, что происходит и что он думает.

Повествование обычно достаточно прямое: события развиваются быстро, цель героев понятна, а сюжет помогает не потеряться даже при незнакомых словах.

Уровень B2-C1.`,
			en: `Allan Quatermain, a hunter and guide, agrees to help two English gentlemen find the missing brother of one of them. The search takes them deep into Africa towards the legendary mines of King Solomon, rumoured to hold immense treasure.

The journey proves perilous and nearly impossible. They cross a desert, suffer thirst and exhaustion, traverse mountains and enter an unknown land governed by its own laws. Drawn into a power struggle, they encounter cruelty, betrayal, superstition and warfare. Their quest for wealth gradually becomes a test of character, loyalty and courage.

The spirit of adventure is the great attraction. All the hallmarks of the genre are here, a hazardous expedition, a mysterious map, a lost civilisation, ancient treasure, deadly trials and heroes who must keep their heads in extreme circumstances. Quatermain is no flawless superhero. Practical, cautious and sometimes doubtful, he knows how to survive and make decisions.

Written in the nineteenth century, the novel reflects the views of its day. It takes a colonial view of Africa and its peoples, and some descriptions may seem dated or stereotypical today. It’s worth reading both as an adventure and as a document of its time.

Learners of English will find a wealth of adventure vocabulary covering travel, hunting, weapons, nature, danger, warfare, appearance and character. Landscapes, routes, physical ordeals and tense scenes are described in detail. There is dialogue, but much of the novel is Quatermain’s first-person account of events and his thoughts about them.

The storytelling is generally straightforward. Events move fast, the travellers’ goal is clear and the plot keeps you on track even when words are unfamiliar.

Level B2–C1.`,
			de: `Der Jäger und Führer Allan Quatermain erklärt sich bereit, zwei englischen Gentlemen bei der Suche nach dem verschollenen Bruder eines der beiden zu helfen. Die Spur führt tief ins Innere Afrikas zu den sagenhaften Minen König Salomos, in denen gewaltige Schätze verborgen sein sollen.

Die Reise erweist sich als gefährlich und fast unmöglich. Die Männer durchqueren eine Wüste, leiden unter Durst und Erschöpfung, überwinden Berge und gelangen in ein unbekanntes Land mit eigenen Gesetzen. Dort geraten sie in einen Machtkampf und erleben Grausamkeit, Verrat, Aberglauben und Krieg. Die Schatzsuche wird zusehends zur Prüfung von Charakter, Treue und Mut.

Der Abenteuergeist macht den Reiz aus. Hier findet sich alles, was zum Klassiker des Genres wurde, von der gefährlichen Expedition über eine rätselhafte Karte und eine verlorene Zivilisation bis zu uralten Schätzen und tödlichen Prüfungen, bei denen die Helden kühlen Kopf bewahren müssen. Quatermain ist kein makelloser Superheld. Er ist praktisch, vorsichtig, zweifelt manchmal, kann aber überleben und Entscheidungen treffen.

Der Roman entstand im 19. Jahrhundert und spiegelt damalige Vorstellungen wider. Der Blick auf Afrika und seine Völker ist kolonial geprägt. Manche Schilderungen wirken heute überholt oder klischeehaft. Es lohnt sich, das Abenteuer auch als Zeitzeugnis zu lesen.

Englischlernende finden reichen Wortschatz zu Reisen, Jagd, Waffen, Natur, Gefahr, Krieg, Aussehen und Charakter. Landschaften, Wege, körperliche Strapazen und spannende Szenen werden ausführlich beschrieben. Neben Dialogen steht vor allem Quatermains Ich-Erzählung, in der er Ereignisse und Gedanken genau erläutert.

Die Erzählung ist meist geradlinig. Das Geschehen schreitet rasch voran, das Ziel ist klar und die Handlung hilft, auch bei unbekannten Wörtern den Faden zu behalten.

Niveau B2–C1.`,
			fr: `Allan Quatermain, chasseur et guide, accepte d’aider deux gentlemen anglais à retrouver le frère disparu de l’un d’eux. Leurs recherches les mènent au cœur de l’Afrique, vers les légendaires mines du roi Salomon qui abriteraient d’immenses trésors.

Le voyage s’avère périlleux, presque impossible. Ils traversent un désert, souffrent de la soif et de l’épuisement, franchissent des montagnes et découvrent un pays inconnu régi par ses propres lois. Entraînés dans une lutte pour le pouvoir, ils affrontent cruauté, trahison, superstitions et combats. La quête de richesses devient une épreuve de caractère, de loyauté et de courage.

L’esprit d’aventure fait tout le charme du roman. On retrouve les classiques du genre, une expédition dangereuse, une carte mystérieuse, une civilisation perdue, des trésors antiques, des épreuves mortelles et des héros qui doivent garder leur sang-froid dans des situations extrêmes. Quatermain n’a rien d’un surhomme parfait. Pragmatique et prudent, il doute parfois mais sait survivre et prendre des décisions.

Écrit au XIXᵉ siècle, le roman reflète les idées de son temps. Il porte un regard colonial sur l’Afrique et ses peuples. Certaines descriptions peuvent aujourd’hui paraître datées ou stéréotypées. Cette aventure mérite aussi d’être lue comme un témoignage de son époque.

Pour apprendre l’anglais, on dispose d’un riche vocabulaire du voyage, de la chasse, des armes, de la nature, du danger, des combats, du physique et du caractère. Paysages, itinéraires, épreuves physiques et scènes tendues sont décrits en détail. Il y a des dialogues, mais Quatermain raconte surtout à la première personne les événements et les réflexions qu’ils lui inspirent.

Le récit est généralement direct. L’action avance vite, le but des héros est clair et l’intrigue aide à garder le fil même quand certains mots sont inconnus.

Niveau B2–C1.`,
			es: `Allan Quatermain, cazador y guía, acepta ayudar a dos caballeros ingleses a encontrar al hermano desaparecido de uno de ellos. La búsqueda los lleva al interior de África, hacia las legendarias minas del rey Salomón, donde se dice que se ocultan inmensos tesoros.

El viaje resulta peligroso y casi imposible. Cruzan un desierto, sufren sed y agotamiento, atraviesan montañas y llegan a un país desconocido regido por sus propias leyes. Allí se ven envueltos en una lucha por el poder y se enfrentan a la crueldad, la traición, las supersticiones y la guerra. La búsqueda de riqueza acaba poniendo a prueba su carácter, lealtad y valor.

El espíritu aventurero es el gran atractivo. Están todos los clásicos del género, una expedición peligrosa, un mapa misterioso, una civilización perdida, tesoros antiguos, pruebas mortales y héroes que deben mantener la calma en situaciones extremas. Quatermain dista de ser un superhéroe perfecto. Es práctico, prudente y a veces duda, pero sabe sobrevivir y tomar decisiones.

Escrita en el siglo XIX, la novela refleja las ideas de su época. Presenta una visión colonial de África y sus pueblos, y algunas descripciones pueden parecer hoy anticuadas o estereotipadas. Conviene leerla como aventura y como testimonio de su tiempo.

Quienes aprenden inglés encontrarán abundante vocabulario de aventuras sobre viajes, caza, armas, naturaleza, peligro, combate, aspecto físico y carácter. Se describen con detalle los paisajes, el camino, las dificultades físicas y las escenas de tensión. Hay diálogos, pero en gran parte de la novela Quatermain cuenta en primera persona lo que sucede y lo que piensa.

La narración suele ser directa. Los hechos avanzan deprisa, el objetivo está claro y la trama ayuda a seguir el hilo incluso cuando aparecen palabras desconocidas.

Nivel B2–C1.`,
			it: `Allan Quatermain, cacciatore e guida, accetta di aiutare due gentiluomini inglesi a ritrovare il fratello scomparso di uno di loro. Le ricerche li portano nel cuore dell’Africa, verso le leggendarie miniere di re Salomone, dove si dice siano nascosti immensi tesori.

Il viaggio si rivela pericoloso e quasi impossibile. Attraversano il deserto, soffrono la sete e la stanchezza, superano le montagne e raggiungono un paese sconosciuto con leggi proprie. Coinvolti in una lotta per il potere, affrontano crudeltà, tradimenti, superstizioni e scontri armati. La ricerca della ricchezza diventa una prova di carattere, lealtà e coraggio.

Il fascino sta nello spirito d’avventura. Ci sono tutti i classici del genere, una spedizione rischiosa, una mappa misteriosa, una civiltà perduta, tesori antichi, prove mortali ed eroi che devono mantenere il sangue freddo in situazioni estreme. Quatermain è lontano dal supereroe perfetto. Pratico, prudente e talvolta incerto, sa sopravvivere e prendere decisioni.

Scritto nell’Ottocento, il romanzo riflette le idee dell’epoca. Lo sguardo sull’Africa e sui suoi popoli è coloniale e alcune descrizioni possono apparire oggi superate o stereotipate. Vale la pena leggerlo sia come avventura sia come testimonianza del suo tempo.

Chi studia inglese trova un ricco lessico d’avventura su viaggi, caccia, armi, natura, pericoli, combattimenti, aspetto e carattere. Paesaggi, percorso, difficoltà fisiche e momenti di tensione sono descritti in dettaglio. Ci sono dialoghi, ma per buona parte del romanzo Quatermain racconta in prima persona gli eventi e i propri pensieri.

La narrazione è di solito lineare. Gli eventi si susseguono rapidamente, l’obiettivo è chiaro e la trama aiuta a non perdere il filo anche davanti a parole sconosciute.

Livello B2–C1.`,
			tr: `Avcı ve rehber Allan Quatermain, iki İngiliz beyefendisinden birinin kayıp kardeşini bulmalarına yardım etmeyi kabul eder. Arayış onları Afrika’nın içlerine, büyük hazineler sakladığı söylenen efsanevi Kral Süleyman’ın madenlerine götürür.

Yolculuk tehlikelidir, neredeyse imkânsızdır. Çölü aşar, susuzluk ve yorgunluk çeker, dağları geçer ve kendi yasalarıyla yönetilen bilinmeyen bir ülkeye ulaşırlar. Orada bir iktidar mücadelesine sürüklenir, acımasızlık, ihanet, batıl inançlar ve silahlı çatışmalarla karşılaşırlar. Zenginlik arayışı giderek karakterlerini, sadakatlerini ve cesaretlerini sınar.

Romanın çekiciliği macera ruhundadır. Tehlikeli bir keşif gezisi, gizemli bir harita, kayıp bir uygarlık, eski hazineler, ölümcül sınavlar ve en zor koşullarda soğukkanlı kalması gereken kahramanlarla türün bütün klasik unsurları bir aradadır. Quatermain kusursuz bir süper kahraman değildir. Pratik ve temkinlidir, bazen kararsız kalır ama hayatta kalmayı ve karar vermeyi bilir.

19. yüzyılda yazılan roman döneminin görüşlerini yansıtır. Afrika’ya ve halklarına sömürgeci bir bakışla yaklaşır. Bazı betimlemeler bugün eskimiş ya da basmakalıp gelebilir. Bu yüzden kitabı bir macera romanı olmanın yanı sıra döneminin bir belgesi olarak okumak da yararlıdır.

İngilizce öğrenenler için yolculuk, avcılık, silahlar, doğa, tehlike, savaş, dış görünüş ve karakterle ilgili zengin bir macera söz varlığı sunar. Manzaralar, güzergâh, bedensel zorluklar ve gerilimli sahneler ayrıntılı anlatılır. Diyaloglar da vardır ama romanın büyük bölümünde Quatermain olayları ve düşüncelerini birinci ağızdan aktarır.

Anlatım genellikle doğrudandır. Olaylar hızla gelişir, kahramanların amacı açıktır ve kurgu bilmediğiniz sözcüklerle karşılaşsanız bile öyküyü izlemenizi sağlar.

Seviye B2–C1.`,
		},
		languageCode: languages.en.code,
		coverFileName: coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const solomonMinesChapters = [
	intro,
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
]
