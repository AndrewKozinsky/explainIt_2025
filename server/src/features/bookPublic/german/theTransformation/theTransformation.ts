import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
import { chapter_2 } from './chapter_2'
import { chapter_3 } from './chapter_3'

export function theTransformationBookData(s3FolderName: string) {
	const coverFileName = 'theTransformation.webp'

	return {
		author: 'Franz Kafka',
		name: 'Die Verwandlung',
		about: {
			ru: `Грегор Замза, молодой коммивояжёр, однажды утром просыпается в теле огромного жука. Он не столько ужасается своему облику, сколько переживает, что опоздает на работу — ведь он кормит всю семью.

Когда ему удаётся открыть дверь, семья и присланный начальник в ужасе отшатываются. Грегора запирают в комнате, кормят объедками. Семья быстро устаёт от этого бремени. Отец закидывает его яблоками (одно застревает в панцире), сестра, прежде заботливая, заявляет: «Это больше не Грегор». Грегор понимает, что стал обузой, перестаёт есть и умирает. Семья вздыхает с облегчением и строит планы на будущее.

Кафка использует ровный, ясный, почти бюрократический язык. В книге много внутренних монологов, бытовых описаний и диалогов за дверью. Это помогает учиться выражать эмоции через простые конструкции и запоминать лексику на темы «дом», «семья», «работа».

Уровень B1-B2.`,
			en: `Gregor Samsa, a young travelling salesman, wakes up one morning in the body of a gigantic beetle. More than his appearance, what worries him is being late for work. After all, he supports the whole family.

When he finally gets the door open, his family and the chief clerk sent by his firm recoil in horror. They lock Gregor in his room and feed him scraps. The family soon tires of the burden. His father pelts him with apples, one of which lodges in his shell. His once caring sister declares, “That’s no longer Gregor.” Realising he has become a burden, Gregor stops eating and dies. The family sighs with relief and makes plans for the future.

Kafka’s prose is even, clear and almost bureaucratic. Interior monologues, everyday scenes and conversations through a closed door help you express feelings in simple sentences and remember words for home, family and work.

Level B1–B2.`,
			de: `Gregor Samsa, ein junger Handelsreisender, erwacht eines Morgens im Körper eines riesigen Käfers. Mehr als sein Aussehen beunruhigt ihn die Aussicht, zu spät zur Arbeit zu kommen. Schließlich ernährt er die ganze Familie.

Als er endlich die Tür öffnen kann, weichen seine Familie und der eigens geschickte Prokurist entsetzt zurück. Gregor wird eingesperrt und mit Essensresten versorgt. Bald wird der Familie die Last zu groß. Der Vater bewirft ihn mit Äpfeln, einer bleibt im Panzer stecken. Die einst fürsorgliche Schwester erklärt, das sei nicht mehr Gregor. Gregor begreift, dass er zur Last geworden ist, isst nichts mehr und stirbt. Die Familie atmet auf und schmiedet Zukunftspläne.

Kafka schreibt in einer gleichmäßigen, klaren, fast amtlichen Sprache. Viele innere Monologe, Alltagsschilderungen und Gespräche durch die Tür helfen, Gefühle in einfachen Sätzen auszudrücken und sich Wörter rund um Wohnung, Familie und Arbeit einzuprägen.

Niveau B1–B2.`,
			fr: `Gregor Samsa, jeune voyageur de commerce, se réveille un matin dans le corps d’un énorme coléoptère. Plus que son apparence, c’est la peur d’arriver en retard au travail qui le tourmente. Toute sa famille vit de son salaire.

Quand il parvient à ouvrir la porte, sa famille et le fondé de pouvoir envoyé par son employeur reculent d’horreur. On enferme Gregor dans sa chambre et on lui donne des restes. La famille se lasse vite de cette charge. Son père le bombarde de pommes, dont une reste fichée dans sa carapace. Sa sœur, autrefois si attentionnée, déclare que ce n’est plus Gregor. Se sachant devenu un fardeau, Gregor cesse de manger et meurt. Sa famille respire et fait des projets d’avenir.

Kafka écrit dans une langue égale, claire, presque administrative. Monologues intérieurs, scènes du quotidien et dialogues à travers la porte aident à exprimer des émotions avec des structures simples et à retenir le vocabulaire du logement, de la famille et du travail.

Niveau B1–B2.`,
			es: `Gregor Samsa, un joven viajante de comercio, despierta una mañana en el cuerpo de un escarabajo gigante. Más que su aspecto, le preocupa llegar tarde al trabajo. Al fin y al cabo, mantiene a toda la familia.

Cuando logra abrir la puerta, su familia y el apoderado enviado por la empresa retroceden horrorizados. Encierran a Gregor en su cuarto y le dan sobras. La familia pronto se cansa de esa carga. Su padre le arroja manzanas y una se le incrusta en el caparazón. Su hermana, antes tan atenta, declara que ese ya no es Gregor. Al comprender que se ha convertido en una carga, Gregor deja de comer y muere. La familia suspira aliviada y hace planes de futuro.

Kafka emplea un lenguaje uniforme, claro y casi burocrático. Los monólogos interiores, las escenas cotidianas y los diálogos a través de la puerta ayudan a expresar emociones con estructuras sencillas y a recordar vocabulario sobre la casa, la familia y el trabajo.

Nivel B1–B2.`,
			it: `Gregor Samsa, giovane commesso viaggiatore, si sveglia una mattina nel corpo di un enorme coleottero. Più del suo aspetto lo preoccupa l’idea di arrivare tardi al lavoro. Dopotutto mantiene l’intera famiglia.

Quando riesce ad aprire la porta, i familiari e il procuratore mandato dalla ditta indietreggiano inorriditi. Gregor viene chiuso in camera e nutrito con gli avanzi. Presto la famiglia si stanca di quel peso. Il padre gli scaglia contro delle mele e una gli resta conficcata nella corazza. La sorella, un tempo premurosa, dichiara che quello non è più Gregor. Capendo di essere diventato un peso, Gregor smette di mangiare e muore. La famiglia tira un sospiro di sollievo e fa progetti per il futuro.

Kafka usa un linguaggio uniforme, chiaro, quasi burocratico. Monologhi interiori, scene domestiche e dialoghi attraverso la porta aiutano a esprimere emozioni con strutture semplici e a ricordare il lessico della casa, della famiglia e del lavoro.

Livello B1–B2.`,
			tr: `Genç pazarlamacı Gregor Samsa bir sabah dev bir böceğin bedeninde uyanır. Görünüşünden çok işe geç kalacağı için kaygılanır. Ne de olsa bütün ailesini o geçindirmektedir.

Sonunda kapıyı açtığında ailesi ve şirketin gönderdiği yetkili dehşet içinde geri çekilir. Gregor’u odasına kilitler, yemek artıklarıyla beslerler. Aile kısa sürede bu yükten bıkar. Babası Gregor’a elmalar fırlatır, biri kabuğuna saplanır. Eskiden ona özenle bakan kız kardeşi artık bunun Gregor olmadığını söyler. Yük olduğunu anlayan Gregor yemeyi bırakır ve ölür. Aile rahat bir nefes alıp gelecek için planlar yapar.

Kafka’nın dili sakin, açık ve neredeyse resmîdir. İç monologlar, günlük yaşam betimlemeleri ve kapı ardından yapılan konuşmalar, duyguları basit yapılarla ifade etmeyi ve ev, aile, iş konularındaki sözcükleri hatırlamayı kolaylaştırır.

Seviye B1–B2.`,
		},
		languageCode: languages.de.code,
		coverFileName: coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const theTransformationChapters = [chapter_1, chapter_2, chapter_3]
