import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
import { chapter_2 } from './chapter_2'
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'

export function aStudyInScarletPartOneBookData(s3FolderName: string) {
	const coverFileName = 'a_study_in_scarlet_part_one.webp'

	return {
		author: 'Arthur Conan Doyle',
		name: 'A study in scarlet (part 1)',
		about: {
			ru: `Рассказ ведётся от лица доктора Ватсона — военного врача, который возвращается в Лондон после войны. Он знакомится с Шерлоком Холмсом и вместе с ним снимает квартиру на Бейкер-стрит. Вскоре Ватсон понимает, что Холмс — необычный человек с выдающимися способностями к логике и наблюдению.

Они сталкиваются с загадочным убийством. На месте преступления нет очевидных улик, но Холмс по мелким деталям начинает восстанавливать картину произошедшего. Он делает выводы, которые кажутся невероятными, но постепенно оказываются точными. Ватсон наблюдает за его методом и пытается понять, как работает его мышление.

Главный интерес первой части — не только в расследовании, но и в том, как Холмс объясняет свои выводы и учит «читать» факты.

Дойл использует достаточно ясный и логичный язык. В книге много описаний (внешности, мест, деталей преступления), логических объяснений (как Холмс делает выводы) и диалогов между Ватсоном и Холмсом. Это помогает понимать структуру английских предложений, учиться объяснять мысли и делать выводы, запоминать лексику, связанную с наблюдением, анализом и повседневной жизнью.

Также книга даёт хороший пример того, как один и тот же факт можно описать точно и по-разному — это важно для развития речи.

Уровень B1-B2.`,
			en: `Dr Watson, an army doctor back in London after the war, tells the story. He meets Sherlock Holmes and shares a flat with him in Baker Street. Watson soon realises that his new flatmate has an extraordinary gift for reasoning and observation.

A mysterious murder brings them to a crime scene with no obvious clues. From tiny details Holmes begins to piece together what happened. His seemingly incredible deductions gradually prove correct. Watson watches him at work, trying to understand how his mind works.

Much of the appeal of this first part lies in following the investigation and hearing Holmes explain his reasoning and teach Watson to “read” the facts.

Doyle’s prose is clear and logical. Descriptions of people, places and details of the crime alternate with explanations of Holmes’s deductions and conversations between the two men. You’ll get a feel for English sentence structure, practise explaining ideas and drawing conclusions, and learn vocabulary for observation, analysis and everyday life.

The book also shows how to describe the same fact precisely in several different ways, a valuable skill for speaking.

Level B1–B2.`,
			de: `Dr. Watson, ein Militärarzt, der nach dem Krieg nach London zurückkehrt, erzählt die Geschichte. Er lernt Sherlock Holmes kennen und mietet mit ihm eine Wohnung in der Baker Street. Bald merkt Watson, wie außergewöhnlich die Beobachtungsgabe und das logische Denken seines Mitbewohners sind.

Ein rätselhafter Mord führt sie an einen Tatort ohne offensichtliche Spuren. Anhand winziger Details rekonstruiert Holmes den Tathergang. Seine zunächst unglaublichen Schlüsse erweisen sich nach und nach als richtig. Watson beobachtet sein Vorgehen und versucht, seinen Gedankengängen zu folgen.

Der Reiz des ersten Teils liegt in den Ermittlungen und darin, wie Holmes seine Schlüsse erklärt und zeigt, wie man Fakten „liest“.

Doyle schreibt klar und logisch. Er beschreibt Aussehen, Orte und Einzelheiten des Verbrechens, erläutert Holmes’ Schlussfolgerungen und lässt Watson und Holmes oft miteinander sprechen. So lernen Sie den englischen Satzbau kennen, üben, Gedanken zu erläutern und Schlüsse zu ziehen, und prägen sich Wörter aus den Bereichen Beobachtung, Analyse und Alltag ein.

Das Buch zeigt auch, wie man denselben Sachverhalt auf verschiedene Weise präzise ausdrücken kann. Das schult das eigene Ausdrucksvermögen.

Niveau B1–B2.`,
			fr: `Le docteur Watson, médecin militaire de retour à Londres après la guerre, raconte sa rencontre avec Sherlock Holmes. Ils louent ensemble un appartement à Baker Street. Watson découvre vite chez son colocataire des dons hors du commun pour la logique et l’observation.

Les voilà confrontés à un meurtre mystérieux. Aucun indice évident sur les lieux, mais Holmes reconstitue les faits à partir de menus détails. Ses déductions, d’abord incroyables, se révèlent peu à peu exactes. Watson observe sa méthode et tente de suivre le cheminement de sa pensée.

Le charme de cette première partie tient à l’enquête et à la façon dont Holmes justifie ses conclusions et apprend à « lire » les faits.

Doyle écrit dans une langue claire et logique. Portraits, descriptions de lieux et de détails du crime, explications des déductions de Holmes et dialogues avec Watson permettent de comprendre la structure des phrases anglaises, d’apprendre à expliquer une idée et à tirer des conclusions. On retient aussi le vocabulaire de l’observation, de l’analyse et du quotidien.

Le livre montre comment décrire un même fait avec précision de plusieurs façons, un atout pour mieux s’exprimer.

Niveau B1–B2.`,
			es: `Narra la historia el doctor Watson, médico militar que regresa a Londres tras la guerra. Conoce a Sherlock Holmes y juntos alquilan un piso en Baker Street. Watson pronto descubre en su compañero una capacidad extraordinaria para la lógica y la observación.

Se enfrentan a un asesinato misterioso. En la escena del crimen no hay pistas evidentes, pero Holmes reconstruye lo ocurrido a partir de pequeños detalles. Sus deducciones parecen increíbles y poco a poco se confirman. Watson observa su método e intenta entender cómo piensa.

El atractivo de esta primera parte está en la investigación y en la forma en que Holmes explica sus conclusiones y enseña a «leer» los hechos.

Doyle escribe con claridad y lógica. Las descripciones de personas, lugares y detalles del crimen, las explicaciones de las deducciones de Holmes y sus diálogos con Watson ayudan a entender la estructura de las frases en inglés, explicar ideas y sacar conclusiones. También facilitan el aprendizaje de vocabulario sobre observación, análisis y vida cotidiana.

El libro muestra cómo describir un mismo hecho con precisión de distintas maneras, una habilidad muy útil para expresarse mejor.

Nivel B1–B2.`,
			it: `Il narratore è il dottor Watson, medico militare tornato a Londra dopo la guerra. Conosce Sherlock Holmes e affitta con lui un appartamento in Baker Street. Watson si accorge presto che il suo coinquilino ha doti fuori dal comune di logica e osservazione.

I due si imbattono in un misterioso omicidio. Sulla scena del crimine mancano indizi evidenti, ma Holmes ricostruisce l’accaduto partendo da minimi dettagli. Le sue deduzioni, in apparenza incredibili, si rivelano via via esatte. Watson ne osserva il metodo e cerca di capire come ragiona.

Il fascino della prima parte sta nell’indagine e nel modo in cui Holmes spiega le sue conclusioni e insegna a «leggere» i fatti.

Doyle scrive in modo chiaro e logico. Descrizioni di persone, luoghi e particolari del delitto, spiegazioni delle deduzioni di Holmes e dialoghi con Watson aiutano a capire la struttura delle frasi inglesi, a spiegare le proprie idee e a trarre conclusioni. Si impara anche il lessico dell’osservazione, dell’analisi e della vita quotidiana.

Il libro mostra come descrivere lo stesso fatto con precisione in modi diversi, un esercizio prezioso per esprimersi meglio.

Livello B1–B2.`,
			tr: `Öyküyü savaştan sonra Londra’ya dönen askerî doktor Watson anlatır. Sherlock Holmes’la tanışır ve birlikte Baker Sokağı’nda bir daire kiralarlar. Watson kısa sürede ev arkadaşının olağanüstü bir gözlem ve akıl yürütme yeteneği olduğunu fark eder.

Gizemli bir cinayetle karşılaşırlar. Olay yerinde belirgin bir ipucu yoktur ama Holmes küçük ayrıntılardan yola çıkarak olanları adım adım ortaya çıkarır. İlk başta inanılmaz görünen çıkarımları zamanla doğrulanır. Watson onun yöntemini gözlemler ve nasıl düşündüğünü anlamaya çalışır.

İlk kısmın çekiciliği hem soruşturmada hem de Holmes’un çıkarımlarını açıklayıp olguları “okumayı” öğretmesindedir.

Doyle açık ve mantıklı bir dil kullanır. Kişilerin dış görünüşüne, mekânlara ve cinayetin ayrıntılarına ilişkin betimlemeler, Holmes’un akıl yürütme biçimini açıklaması ve Watson’la konuşmaları İngilizce cümle yapısını kavramayı, fikirleri açıklamayı ve sonuç çıkarmayı kolaylaştırır. Gözlem, analiz ve günlük yaşamla ilgili sözcükler de akılda kalır.

Kitap aynı olgunun farklı biçimlerde nasıl doğru ve kesin anlatılabileceğini gösterir. Bu, konuşma becerisini geliştirmek için önemlidir.

Seviye B1–B2.`,
		},
		languageCode: languages.en.code,
		coverFileName: coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const aStudyInScarletPartOneChapters = [
	chapter_1,
	chapter_2,
	chapter_3,
	chapter_4,
	chapter_5,
	chapter_6,
	chapter_7,
]
