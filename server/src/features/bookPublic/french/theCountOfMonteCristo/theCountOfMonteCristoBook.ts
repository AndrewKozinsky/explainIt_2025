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
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'
import { chapter_8 } from './chapter_8'
import { chapter_9 } from './chapter_9'

export function theCountOfMonteCristoBookData(s3FolderName: string) {
	const coverFileName = 'the_count_of_monte_cristo.webp'

	return {
		author: 'Alexandre Dumas',
		name: 'Le Comte de Monte-Cristo',
		about: {
			ru: `Роман рассказывает об Эдмоне Дантесе — молодом моряке, у которого, кажется, впереди счастливая жизнь: он должен стать капитаном и жениться на любимой девушке Мерседес. Но зависть и политические интриги разрушают его судьбу. По ложному доносу Дантеса арестовывают и без суда отправляют в замок Иф — страшную тюрьму, откуда почти невозможно выбраться.

В заключении Эдмон знакомится с аббатом Фариа, который становится для него учителем и другом. Фариа помогает ему понять, кто предал его, даёт знания и открывает тайну огромного сокровища. После побега Дантес находит это богатство и возвращается в общество уже под новым именем — граф Монте-Кристо. Теперь он богат, образован, хладнокровен и готов отомстить тем, кто разрушил его жизнь.

Главный интерес романа — не только в мести, но и в том, как меняется сам герой. Дантес проходит путь от доверчивого молодого человека до почти мифической фигуры, которая управляет судьбами других людей. Но постепенно возникает вопрос: имеет ли человек право быть судьёй и наказывать других? Дюма показывает, что месть может приносить не только удовлетворение, но и внутреннюю пустоту.

В книге много приключений, тайн, переодеваний, неожиданных встреч, заговоров и драматических сцен. При этом роман даёт широкую картину французского общества XIX века: моряки, чиновники, аристократы, банкиры, судьи, военные и преступники живут в одном сложном мире, где деньги, связи и репутация часто решают судьбу человека.

Для изучающего язык книга полезна богатством стилей и ситуаций. В ней есть живые диалоги, эмоциональные признания, официальная речь, письма, судебная и политическая лексика, а также слова, связанные с морем, тюрьмой, деньгами, наследством и светским обществом. Это помогает расширять словарный запас и привыкать к более длинным классическим предложениям.

Язык Дюма обычно динамичнее и легче, чем у многих других классиков: сюжет быстро движется вперёд, диалоги помогают понимать происходящее, а главы часто заканчиваются интригой.

Уровень B2-C1.`,
			en: `Young sailor Edmond Dantès seems set for happiness. He is about to become a captain and marry his beloved Mercédès. Jealousy and political intrigue ruin his prospects. Falsely accused, Dantès is arrested and sent without trial to the Château d’If, a dreaded prison from which escape is almost impossible.

In prison Edmond meets the Abbé Faria, who becomes his teacher and friend. Faria helps him work out who betrayed him, educates him and reveals the secret of a vast treasure. After escaping, Dantès finds the fortune and returns to society as the Count of Monte Cristo. Wealthy, learned and cool-headed, he is ready to avenge himself on those who ruined his life.

As compelling as the revenge is the hero’s transformation. A trusting young man becomes an almost mythical figure who controls the destinies of others. Gradually a question arises. Does anyone have the right to sit in judgement and punish others? Dumas shows how revenge can bring satisfaction yet leave a hollow feeling.

Adventures, secrets, disguises, chance encounters, conspiracies and drama abound. The novel also paints a broad picture of nineteenth-century France. Sailors, officials, aristocrats, bankers, judges, soldiers and criminals share a complex world where money, connections and reputation often determine a person’s fate.

The variety of styles and situations is valuable for learners. Lively exchanges, emotional confessions, formal speeches and letters introduce legal and political terms and words for the sea, prison, money, inheritance and high society. You’ll expand your vocabulary and get used to the longer sentences of classic prose.

Dumas is generally livelier and easier to read than many classic authors. The plot moves swiftly, dialogue clarifies the action and chapters often end on a cliffhanger.

Level B2–C1.`,
			de: `Dem jungen Seemann Edmond Dantès scheint das Glück sicher. Er soll Kapitän werden und seine geliebte Mercédès heiraten. Doch Neid und politische Intrigen zerstören seine Zukunft. Fälschlich denunziert, wird er verhaftet und ohne Prozess ins Château d’If gebracht, ein gefürchtetes Gefängnis, aus dem es kaum ein Entkommen gibt.

Dort lernt Edmond Abbé Faria kennen, der sein Lehrer und Freund wird. Faria hilft ihm, seine Verräter zu entlarven, vermittelt ihm Wissen und verrät ihm das Geheimnis eines gewaltigen Schatzes. Nach der Flucht findet Dantès den Schatz und kehrt als Graf von Monte Christo in die Gesellschaft zurück. Reich, gebildet und beherrscht will er sich an denen rächen, die sein Leben zerstört haben.

Ebenso spannend wie die Rache ist die Wandlung des Helden. Aus dem vertrauensseligen jungen Mann wird eine fast mythische Gestalt, die über fremde Schicksale bestimmt. Doch darf ein Mensch über andere richten und sie bestrafen? Dumas zeigt, dass Rache neben Genugtuung auch innere Leere hinterlassen kann.

Abenteuer, Geheimnisse, Verkleidungen, überraschende Begegnungen, Verschwörungen und dramatische Szenen prägen den Roman. Zugleich entsteht ein Panorama Frankreichs im 19. Jahrhundert. Seeleute, Beamte, Adlige, Bankiers, Richter, Soldaten und Verbrecher leben in einer komplexen Welt, in der Geld, Beziehungen und Ansehen oft über das Schicksal entscheiden.

Für Lernende ist die Vielfalt der Stile und Situationen wertvoll. Lebhafte Dialoge, bewegte Geständnisse, förmliche Reden und Briefe vermitteln Begriffe aus Justiz und Politik sowie Wörter zu Seefahrt, Gefängnis, Geld, Erbschaft und feiner Gesellschaft. So erweitert man seinen Wortschatz und gewöhnt sich an längere Sätze klassischer Prosa.

Dumas schreibt meist lebhafter und zugänglicher als viele andere Klassiker. Die Handlung schreitet schnell voran, Dialoge helfen beim Verständnis und Kapitel enden oft im spannendsten Moment.

Niveau B2–C1.`,
			fr: `Tout semble sourire à Edmond Dantès, jeune marin sur le point de devenir capitaine et d’épouser sa bien-aimée Mercédès. Mais la jalousie et les intrigues politiques brisent son avenir. Victime d’une dénonciation mensongère, il est arrêté et envoyé sans jugement au château d’If, prison redoutable dont il est presque impossible de s’évader.

En prison, Edmond rencontre l’abbé Faria, qui devient son maître et son ami. Faria l’aide à découvrir qui l’a trahi, l’instruit et lui révèle le secret d’un immense trésor. Après son évasion, Dantès trouve cette fortune et reparaît dans le monde sous le nom de comte de Monte-Cristo. Riche, cultivé et maître de lui, il est prêt à se venger de ceux qui ont ruiné sa vie.

La transformation du héros fascine autant que sa vengeance. Le jeune homme confiant devient un personnage presque mythique qui décide du destin des autres. Une question se pose peu à peu. A-t-on le droit de s’ériger en juge et de punir autrui ? Dumas montre que la vengeance peut apporter une satisfaction et laisser un grand vide.

Aventures, secrets, déguisements, rencontres inattendues, complots et scènes dramatiques se succèdent. Le roman brosse aussi un vaste tableau de la société française du XIXᵉ siècle. Marins, fonctionnaires, aristocrates, banquiers, juges, militaires et criminels partagent un monde complexe où l’argent, les relations et la réputation décident souvent du destin de chacun.

La variété des styles et des situations est précieuse pour apprendre le français. Dialogues animés, aveux passionnés, discours officiels et lettres font découvrir le vocabulaire judiciaire et politique ainsi que celui de la mer, de la prison, de l’argent, des héritages et du grand monde. On enrichit son lexique et on s’habitue aux longues phrases des classiques.

La prose de Dumas est souvent plus vive et accessible que celle de bien d’autres classiques. L’action avance vite, les dialogues l’éclairent et les chapitres s’achèvent souvent en plein suspense.

Niveau B2–C1.`,
			es: `Al joven marinero Edmond Dantès parece esperarle una vida feliz. Está a punto de ser capitán y casarse con su amada Mercedes. Pero la envidia y las intrigas políticas arruinan su futuro. Una denuncia falsa provoca su detención y, sin juicio, lo envían al castillo de If, una temible prisión de la que es casi imposible escapar.

Allí conoce al abate Faria, que se convierte en su maestro y amigo. Faria lo ayuda a descubrir quién lo traicionó, lo instruye y le revela el secreto de un inmenso tesoro. Tras escapar, Dantès encuentra esa fortuna y vuelve a la sociedad como conde de Montecristo. Rico, culto y sereno, está dispuesto a vengarse de quienes le arruinaron la vida.

La transformación del protagonista fascina tanto como la venganza. El joven confiado se convierte en una figura casi mítica que controla destinos ajenos. Poco a poco surge una pregunta. ¿Tiene alguien derecho a erigirse en juez y castigar a los demás? Dumas muestra que la venganza puede dar satisfacción y dejar un vacío interior.

Abundan las aventuras, secretos, disfraces, encuentros inesperados, conspiraciones y escenas dramáticas. La novela retrata también la sociedad francesa del siglo XIX. Marineros, funcionarios, aristócratas, banqueros, jueces, militares y delincuentes comparten un mundo complejo donde el dinero, los contactos y la reputación suelen decidir el destino de cada cual.

La variedad de estilos y situaciones resulta útil para aprender francés. Hay diálogos vivos, confesiones emotivas, discursos formales, cartas, términos jurídicos y políticos y palabras relativas al mar, la cárcel, el dinero, las herencias y la alta sociedad. Así amplías tu vocabulario y te acostumbras a las frases largas de los clásicos.

Dumas suele ser más ágil y fácil de leer que muchos otros clásicos. La trama avanza deprisa, los diálogos aclaran lo que ocurre y los capítulos suelen acabar en suspense.

Nivel B2–C1.`,
			it: `Il giovane marinaio Edmond Dantès sembra destinato alla felicità. Sta per diventare capitano e sposare l’amata Mercédès. Ma l’invidia e gli intrighi politici gli rovinano la vita. Arrestato in seguito a una falsa denuncia, viene rinchiuso senza processo nel castello d’If, una terribile prigione da cui è quasi impossibile evadere.

Qui Edmond conosce l’abate Faria, che diventa il suo maestro e amico. Faria lo aiuta a capire chi l’ha tradito, lo istruisce e gli svela il segreto di un immenso tesoro. Dopo la fuga Dantès trova la fortuna e rientra in società come conte di Montecristo. Ricco, colto e freddo, è pronto a vendicarsi di chi gli ha distrutto la vita.

La trasformazione del protagonista affascina quanto la vendetta. Il giovane fiducioso diventa una figura quasi mitica che governa i destini altrui. A poco a poco sorge una domanda. Si ha il diritto di ergersi a giudice e punire gli altri? Dumas mostra che la vendetta può dare soddisfazione e lasciare un vuoto interiore.

Abbondano avventure, segreti, travestimenti, incontri inattesi, complotti e scene drammatiche. Il romanzo traccia anche un ampio quadro della società francese dell’Ottocento. Marinai, funzionari, aristocratici, banchieri, giudici, militari e criminali condividono un mondo complesso in cui denaro, conoscenze e reputazione spesso decidono il destino di una persona.

La varietà di stili e situazioni aiuta chi studia francese. Dialoghi vivaci, confessioni appassionate, discorsi formali e lettere introducono termini giuridici e politici e parole legate al mare, al carcere, al denaro, all’eredità e all’alta società. Si amplia il lessico e ci si abitua alle frasi lunghe dei classici.

Dumas è di solito più dinamico e accessibile di molti altri classici. La trama procede veloce, i dialoghi chiariscono gli eventi e i capitoli spesso si chiudono lasciando il lettore in sospeso.

Livello B2–C1.`,
			tr: `Genç denizci Edmond Dantès’i mutlu bir hayat bekliyor gibidir. Kaptan olacak ve sevdiği Mercédès’le evlenecektir. Ancak kıskançlık ve siyasi entrikalar geleceğini mahveder. Asılsız bir ihbar üzerine tutuklanır ve yargılanmadan, kaçmanın neredeyse imkânsız olduğu korkunç İf Şatosu’na hapsedilir.

Edmond hapiste hem öğretmeni hem dostu olacak Rahip Faria’yla tanışır. Faria ona kimin ihanet ettiğini anlamasına yardım eder, onu eğitir ve büyük bir hazinenin sırrını açıklar. Kaçtıktan sonra hazineyi bulan Dantès, Monte Kristo Kontu adıyla sosyeteye döner. Artık zengin, bilgili, soğukkanlı ve hayatını mahvedenlerden intikam almaya hazırdır.

Kahramanın değişimi de intikam kadar ilgi çekicidir. İnsanlara kolayca güvenen genç adam, başkalarının kaderini yöneten neredeyse efsanevi bir kişiye dönüşür. Zamanla bir soru belirir. İnsan kendini yargıç yerine koyup başkalarını cezalandırma hakkına sahip midir? Dumas intikamın tatmin duygusuyla birlikte içte bir boşluk da bırakabileceğini gösterir.

Maceralar, sırlar, kılık değiştirmeler, beklenmedik karşılaşmalar, komplolar ve dramatik sahneler birbirini izler. Roman 19. yüzyıl Fransız toplumunun geniş bir tablosunu da çizer. Denizciler, memurlar, soylular, bankerler, yargıçlar, askerler ve suçlular paranın, ilişkilerin ve itibarın çoğu zaman kaderi belirlediği karmaşık bir dünyada yaşar.

Üslup ve durum çeşitliliği Fransızca öğrenenler için yararlıdır. Canlı diyaloglar, duygusal itiraflar, resmî konuşmalar ve mektuplar aracılığıyla hukuk ve siyaset terimlerinin yanı sıra deniz, hapishane, para, miras ve sosyeteyle ilgili sözcüklerle tanışırsınız. Sözcük dağarcığınız genişler, klasiklerin uzun cümlelerine alışırsınız.

Dumas’nın dili çoğu klasik yazara göre daha hareketli ve akıcıdır. Olaylar hızla ilerler, diyaloglar olan biteni anlamayı kolaylaştırır ve bölümler çoğu zaman merak uyandıran bir yerde biter.

Seviye B2–C1.`,
		},
		languageCode: languages.fr.code,
		coverFileName: coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const theCountOfMonteCristoChapters = [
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
]
