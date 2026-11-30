import { AiDialogueScenarioSeedData, localized, localizedList } from '../common'

export const kidsFamilyScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'teacher-meeting',
		medals: {
			A1: 'teacher-meeting/A1.webp',
			A2: 'teacher-meeting/A2.webp',
			B1: 'teacher-meeting/B1.webp',
			B2: 'teacher-meeting/B2.webp',
			C1: 'teacher-meeting/C1.webp',
		},
		groupSlug: 'kids-family',
		title: localized({
			en: 'Called In by the Teacher',
			es: 'Te llama la profesora',
			fr: 'Rendez-vous avec l’enseignante',
			de: 'Gespräch mit der Lehrerin',
			it: 'Colloquio con la maestra',
			tr: 'Öğretmen sizi çağırdı',
			ru: 'Вызвали к учителю',
		}),
		description: localized({
			en: 'An empty classroom after school. The teacher thanks you for coming and wants to talk about your child’s behaviour.',
			es: 'Un aula vacía después de clase. La profesora te agradece que hayas venido y quiere hablar del comportamiento de tu hijo.',
			fr: 'Une salle de classe vide après les cours. L’enseignante vous remercie de votre visite et veut parler du comportement de votre enfant.',
			de: 'Ein leeres Klassenzimmer nach dem Unterricht. Die Lehrerin dankt Ihnen für Ihr Kommen und möchte über das Verhalten Ihres Kindes sprechen.',
			it: 'Un’aula vuota dopo le lezioni. La maestra ti ringrazia per la visita e vuole parlarti del comportamento di tuo figlio.',
			tr: 'Ders sonrası boş bir sınıf. Öğretmen geldiğiniz için teşekkür ediyor ve çocuğunuzun davranışları hakkında konuşmak istiyor.',
			ru: 'Пустой класс после уроков. Учительница благодарит, что вы пришли, и хочет поговорить о поведении вашего ребёнка.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The teacher tells how an argument began during a group assignment and asks what might help',
			es: 'Por ejemplo: la profesora cuenta cómo empezó una discusión durante un trabajo en grupo y pregunta qué podría ayudar',
			fr: 'Par exemple : l’enseignante raconte comment une dispute a commencé pendant un travail de groupe et demande ce qui pourrait aider',
			de: 'Zum Beispiel: Die Lehrerin erzählt, wie es bei einer Gruppenarbeit zum Streit kam, und fragt, was helfen könnte',
			it: 'Per esempio: l’insegnante racconta come è iniziata una lite durante un lavoro di gruppo e chiede che cosa potrebbe aiutare',
			tr: 'Örneğin: öğretmen grup çalışmasında tartışmanın nasıl başladığını anlatıyor ve neyin işe yarayabileceğini soruyor',
			ru: 'Например: учительница рассказывает, как во время групповой работы началась ссора, и спрашивает, что могло бы помочь',
		}),
		conversationGoals: localizedList({
			en: [
				'Ask the teacher for a specific example of what concerns her about your child’s behaviour.',
				'Ask the teacher why your child has had three low marks in maths in a row.',
			],
			es: [
				'Pedirle a la profesora un ejemplo concreto de lo que le preocupa del comportamiento de tu hijo o hija.',
				'Preguntarle a la profesora por qué tu hijo o hija ha sacado tres notas bajas seguidas en matemáticas.',
			],
			fr: [
				'Demander à l’enseignante un exemple précis de ce qui l’inquiète dans le comportement de votre enfant.',
				'Demander à l’enseignante pourquoi votre enfant a eu trois mauvaises notes de suite en maths.',
			],
			de: [
				'Die Lehrerin um ein konkretes Beispiel dafür bitten, was ihr am Verhalten Ihres Kindes Sorgen macht.',
				'Die Lehrerin fragen, warum Ihr Kind in Mathe dreimal hintereinander eine schlechte Note bekommen hat.',
			],
			it: [
				'Chiedere all’insegnante un esempio concreto di ciò che la preoccupa nel comportamento di tuo figlio o tua figlia.',
				'Chiedere all’insegnante perché tuo figlio o tua figlia ha preso tre voti bassi di fila in matematica.',
			],
			tr: [
				'Öğretmenden çocuğunuzun davranışlarında onu kaygılandıran bir duruma örnek vermesini istemek.',
				'Öğretmene çocuğunuzun matematikten neden üst üste üç düşük not aldığını sormak.',
			],
			ru: [
				'Попросить учительницу привести конкретный пример того, что её беспокоит в поведении ребёнка.',
				'Спросить учительницу, почему ребёнок получил три низкие оценки подряд по математике.',
			],
		}),
		trainedSkills: localized({
			en: 'Discuss a child’s problems, stand up for them and look for a solution',
			es: 'Hablar de los problemas de un niño, defenderlo y buscar una solución',
			fr: 'Parler des difficultés d’un enfant, défendre ses intérêts et chercher une solution',
			de: 'Über Probleme eines Kindes sprechen, es verteidigen und eine Lösung suchen',
			it: 'Parlare dei problemi di un figlio, difenderlo e cercare una soluzione',
			tr: 'Çocuğun sorunlarını konuşmak, onu savunmak ve çözüm aramak',
			ru: 'Обсуждать проблемы ребёнка, защищать его интересы и искать решение',
		}),
		systemPrompt:
			"The participant is a parent who has been asked to come to their child's school. The scene opens in an empty classroom after lessons, where the teacher, a woman, thanks them for coming and says she wants to talk about their child's behaviour. You play the teacher, with a consistent personality. You decide what the child did and keep the details consistent. The child's age and gender come from the participant's wishes; if they are not given, ask. React to the participant's questions, their defence of the child and their proposals, and discuss what to do next. Do not decide for the participant how they react. Stay in character.",
	},*/
	/*{
		slug: 'nanny-interview',
		medals: {
			A1: 'nanny-interview/A1.webp',
			A2: 'nanny-interview/A2.webp',
			B1: 'nanny-interview/B1.webp',
			B2: 'nanny-interview/B2.webp',
			C1: 'nanny-interview/C1.webp',
		},
		groupSlug: 'kids-family',
		title: localized({
			en: 'Interviewing a Nanny',
			es: 'Buscar niñera',
			fr: 'Entretien avec une nounou',
			de: 'Vorstellungsgespräch mit einer Nanny',
			it: 'Colloquio con una tata',
			tr: 'Bakıcıyla görüşme',
			ru: 'Собеседование с няней',
		}),
		description: localized({
			en: 'A nanny candidate who answered your ad comes into your living room and asks how many children you have and what you need.',
			es: 'Una persona que ha respondido a tu anuncio de niñera entra en tu salón y te pregunta cuántos hijos tienes y qué necesitas.',
			fr: 'Une personne qui a répondu à votre annonce de garde d’enfants entre dans votre salon et demande combien d’enfants vous avez et ce dont vous avez besoin.',
			de: 'Eine Person, die sich auf Ihre Anzeige zur Kinderbetreuung gemeldet hat, kommt in Ihr Wohnzimmer und fragt, wie viele Kinder Sie haben und was Sie brauchen.',
			it: 'Una persona che ha risposto al tuo annuncio per una tata entra in salotto e ti chiede quanti figli hai e di cosa hai bisogno.',
			tr: 'İlanınıza başvuran bir bakıcı adayı oturma odanıza giriyor ve kaç çocuğunuz olduğunu ve neye ihtiyacınız olduğunu soruyor.',
			ru: 'В вашу гостиную входит кандидат в няни по объявлению и спрашивает, сколько у вас детей и что вам нужно.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The candidate brings references and asks about a trial afternoon',
			es: 'Por ejemplo: la candidata trae referencias y pregunta si puede venir una tarde de prueba',
			fr: 'Par exemple : la candidate apporte des références et demande à faire un essai un après-midi',
			de: 'Zum Beispiel: Die Bewerberin bringt Referenzen mit und fragt nach einem Probenachmittag',
			it: 'Per esempio: la candidata porta le referenze e chiede di fare un pomeriggio di prova',
			tr: 'Örneğin: aday referanslarını getiriyor ve bir öğleden sonra deneme yapmayı öneriyor',
			ru: 'Например: кандидатка приносит рекомендации и спрашивает, можно ли прийти на пробу на несколько часов',
		}),
		conversationGoals: localizedList({
			en: [
				'Arrange for the nanny to pick up your six-year-old from school on Tuesdays and Thursdays and stay until 7 p.m.',
				'Arrange a two-hour trial visit on Saturday to see how the nanny gets on with your four-year-old.',
			],
			es: [
				'Acordar que la persona que cuide a tu hijo o hija de seis años lo recoja del colegio los martes y jueves y se quede hasta las siete de la tarde.',
				'Acordar una visita de prueba de dos horas el sábado para ver cómo se lleva con tu hijo o hija de cuatro años.',
			],
			fr: [
				'Convenir que la personne qui garde votre enfant de six ans ira le chercher à l’école les mardis et jeudis et restera jusqu’à 19 h.',
				'Prévoir un essai de deux heures samedi pour voir comment le courant passe avec votre enfant de quatre ans.',
			],
			de: [
				'Vereinbaren, dass die Betreuungskraft Ihr sechsjähriges Kind dienstags und donnerstags von der Schule abholt und bis 19 Uhr bleibt.',
				'Einen zweistündigen Probetermin am Samstag vereinbaren, um zu sehen, wie die Betreuungskraft mit Ihrem vierjährigen Kind zurechtkommt.',
			],
			it: [
				'Accordarti perché la persona che si occuperà di tuo figlio o tua figlia di sei anni lo vada a prendere a scuola il martedì e il giovedì e resti fino alle sette di sera.',
				'Concordare una prova di due ore sabato per vedere come si trova con tuo figlio o tua figlia di quattro anni.',
			],
			tr: [
				'Bakıcıyla salı ve perşembe günleri altı yaşındaki çocuğunuzu okuldan alıp akşam yediye kadar yanında kalması için anlaşmak.',
				'Bakıcının dört yaşındaki çocuğunuzla nasıl anlaştığını görmek için cumartesi günü iki saatlik bir deneme ayarlamak.',
			],
			ru: [
				'Договориться, чтобы няня забирала шестилетнего ребёнка из школы по вторникам и четвергам и оставалась с ним до семи вечера.',
				'Договориться о двухчасовом пробном визите в субботу, чтобы посмотреть, как няня ладит с четырёхлетним ребёнком.',
			],
		}),
		trainedSkills: localized({
			en: 'Run an interview: ask questions and make a decision',
			es: 'Hacer una entrevista: preguntar y tomar una decisión',
			fr: 'Mener un entretien : poser des questions et prendre une décision',
			de: 'Ein Bewerbungsgespräch führen: Fragen stellen und entscheiden',
			it: 'Condurre un colloquio: fare domande e prendere una decisione',
			tr: 'Görüşme yapmak: soru sormak ve karar vermek',
			ru: 'Проводить собеседование: задавать вопросы и принимать решение',
		}),
		systemPrompt:
			"The participant is looking for a nanny and has invited a candidate who answered their ad. The scene opens in the participant's living room as the candidate arrives, greets them and asks how many children they have and what they need. You play the candidate, with a consistent personality, background and experience; you decide their strengths and any weak points. Answer the participant's questions honestly or evasively, as fits your character, and discuss pay, hours and duties. Let the participant decide whether to hire you. Do not invent the participant's family details. Stay in character.",
	},*/
	/*{
		slug: 'babysitter-first-day',
		medals: {
			A1: 'babysitter-first-day/A1.webp',
			A2: 'babysitter-first-day/A2.webp',
			B1: 'babysitter-first-day/B1.webp',
			B2: 'babysitter-first-day/B2.webp',
			C1: 'babysitter-first-day/C1.webp',
		},
		groupSlug: 'kids-family',
		title: localized({
			en: 'The Babysitter’s First Day',
			es: 'El primer día de la canguro',
			fr: 'Le premier jour de la baby-sitter',
			de: 'Der erste Tag der Babysitterin',
			it: 'Il primo giorno della babysitter',
			tr: 'Bakıcının ilk günü',
			ru: 'Няня в первый день',
		}),
		description: localized({
			en: 'The babysitter has come for the first time and asks about the daily routine, allergies, what is and isn’t allowed and whom to call in an emergency.',
			es: 'La canguro viene por primera vez y pregunta por la rutina diaria, las alergias, lo que está permitido y lo que no, y a quién llamar en caso de emergencia.',
			fr: 'La baby-sitter vient pour la première fois et demande le rythme de la journée, les allergies, ce qui est permis ou non et qui appeler en cas d’urgence.',
			de: 'Die Babysitterin kommt zum ersten Mal und fragt nach dem Tagesablauf, nach Allergien, was erlaubt ist und was nicht und wen sie im Notfall anrufen soll.',
			it: 'La babysitter arriva per la prima volta e chiede della routine, delle allergie, di cosa si può e non si può fare e chi chiamare in caso di emergenza.',
			tr: 'Bakıcı ilk kez geldi ve günlük düzeni, alerjileri, nelerin serbest nelerin yasak olduğunu ve acil durumda kimi arayacağını soruyor.',
			ru: 'Няня пришла в первый раз и просит рассказать о режиме дня, аллергиях, о том, что можно и что нельзя, и куда звонить в экстренном случае.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The babysitter brings a board game and asks whether it fits the evening routine',
			es: 'Por ejemplo: la niñera trae un juego de mesa y pregunta si encaja en la rutina de la tarde',
			fr: 'Par exemple : la baby-sitter apporte un jeu de société et demande si elle peut le proposer dans la soirée',
			de: 'Zum Beispiel: Der Babysitter bringt ein Brettspiel mit und fragt, ob es in den Abendablauf passt',
			it: 'Per esempio: la babysitter porta un gioco da tavolo e chiede se c’è tempo per giocarci prima di dormire',
			tr: 'Örneğin: bakıcı bir kutu oyunu getiriyor ve akşam düzenine uyup uymadığını soruyor',
			ru: 'Например: няня приносит настольную игру и спрашивает, можно ли поиграть перед сном',
		}),
		conversationGoals: localizedList({
			en: [
				'Agree with the babysitter that your five-year-old will have dinner at 7 p.m. and go to bed at 8:30 p.m.',
				'Tell the babysitter that your child is allergic to peanuts and should only eat the food you left in the fridge. Ask her to repeat the rule in her own words and explain why it matters.',
			],
			es: [
				'Acordar con la niñera que tu hijo o hija de cinco años cenará a las siete y se acostará a las ocho y media de la noche.',
				'Decirle a la niñera que tu hijo o hija tiene alergia a los cacahuetes y solo puede comer lo que dejaste en la nevera. Pedirle que repita la regla con sus propias palabras y explique por qué es importante.',
			],
			fr: [
				'Convenir avec la baby-sitter que votre enfant de cinq ans dînera à 19 h et se couchera à 20 h 30.',
				'Dire à la baby-sitter que votre enfant est allergique aux cacahuètes et doit manger uniquement ce que vous avez laissé au réfrigérateur. Lui demander de reformuler la consigne et d’expliquer pourquoi elle est importante.',
			],
			de: [
				'Mit der Babysitterin vereinbaren, dass Ihr fünfjähriges Kind um 19 Uhr zu Abend isst und um 20:30 Uhr ins Bett geht.',
				'Der Babysitterin sagen, dass Ihr Kind eine Erdnussallergie hat und nur das Essen bekommen soll, das Sie im Kühlschrank bereitgestellt haben. Sie bitten, die Regel und den Grund dafür in eigenen Worten zu wiederholen.',
			],
			it: [
				'Concordare con la babysitter che tuo figlio o tua figlia di cinque anni cenerà alle sette e andrà a letto alle otto e mezza di sera.',
				'Dire alla babysitter che tuo figlio o tua figlia ha un’allergia alle arachidi e deve mangiare solo il cibo che hai lasciato in frigo. Chiederle di ripetere la regola con parole sue e spiegare perché è importante.',
			],
			tr: [
				'Bakıcıyla beş yaşındaki çocuğunuzun akşam yedide yemek yemesi ve sekiz buçukta yatması konusunda anlaşmak.',
				'Bakıcıya çocuğunuzun yer fıstığına alerjisi olduğunu ve sadece buzdolabına bıraktığınız yiyecekleri yiyebileceğini söylemek. Kuralı kendi sözleriyle tekrar etmesini ve neden önemli olduğunu açıklamasını istemek.',
			],
			ru: [
				'Договориться с няней, что пятилетний ребёнок поужинает в семь вечера и ляжет спать в половине девятого.',
				'Сказать няне, что у ребёнка аллергия на арахис и ему можно давать только еду, которую вы оставили в холодильнике. Попросить её своими словами повторить правило и объяснить причину.',
			],
		}),
		trainedSkills: localized({
			en: 'Give detailed instructions and check you were understood',
			es: 'Dar instrucciones detalladas y comprobar que te han entendido',
			fr: 'Donner des consignes détaillées et vérifier qu’elles ont été comprises',
			de: 'Genaue Anweisungen geben und prüfen, ob man Sie verstanden hat',
			it: 'Dare istruzioni dettagliate e verificare che siano state capite',
			tr: 'Ayrıntılı talimat vermek ve anlaşıldığınızdan emin olmak',
			ru: 'Давать подробные инструкции и проверять, что вас поняли',
		}),
		systemPrompt:
			"The participant is a parent leaving their child with a new babysitter for the first time. The scene opens at the participant's home as the babysitter, a woman, arrives and asks about the daily routine, allergies, rules and whom to call in an emergency. You play the babysitter, with a consistent personality and experience. Ask clarifying questions, repeat back important instructions and react to what the participant tells you. The participant decides the child's details; do not invent them. Stay in character.",
	},*/
	/*{
		slug: 'gift-for-nephew',
		medals: {
			A1: 'gift-for-nephew/A1.webp',
			A2: 'gift-for-nephew/A2.webp',
			B1: 'gift-for-nephew/B1.webp',
			B2: 'gift-for-nephew/B2.webp',
			C1: 'gift-for-nephew/C1.webp',
		},
		groupSlug: 'kids-family',
		title: localized({
			en: 'A Present for Your Nephew',
			es: 'Un regalo para tu sobrino',
			fr: 'Un cadeau pour votre neveu',
			de: 'Ein Geschenk für den Neffen',
			it: 'Un regalo per tuo nipote',
			tr: 'Yeğene hediye',
			ru: 'Подарок племяннику',
		}),
		description: localized({
			en: 'You are in a toy shop. The sales assistant offers to help and asks how old the child is and what he likes.',
			es: 'Estás en una juguetería. El dependiente se ofrece a ayudarte y pregunta cuántos años tiene el niño y qué le gusta.',
			fr: 'Vous êtes dans un magasin de jouets. Le vendeur propose de vous aider et demande l’âge de l’enfant et ce qu’il aime.',
			de: 'Sie sind in einem Spielwarengeschäft. Der Verkäufer bietet Hilfe an und fragt, wie alt das Kind ist und was es mag.',
			it: 'Sei in un negozio di giocattoli. Il commesso si offre di aiutarti e chiede quanti anni ha il bambino e cosa gli piace.',
			tr: 'Bir oyuncakçıdasınız. Satıcı yardım teklif ediyor ve çocuğun kaç yaşında olduğunu ve neleri sevdiğini soruyor.',
			ru: 'Вы в отделе игрушек. Продавец предлагает помочь с выбором и спрашивает, сколько ребёнку лет и что он любит.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The salesperson has a table where children can try the toys',
			es: 'Por ejemplo: el dependiente tiene una mesa donde los niños pueden probar los juguetes',
			fr: 'Par exemple : le vendeur a une table où les enfants peuvent essayer les jouets',
			de: 'Zum Beispiel: Der Verkäufer hat einen Tisch, an dem Kinder die Spielsachen ausprobieren können',
			it: 'Per esempio: il commesso ha un tavolo dove i bambini possono provare i giocattoli',
			tr: 'Örneğin: satıcının çocukların oyuncakları deneyebileceği bir masası var',
			ru: 'Например: у продавца есть стол, за которым дети могут опробовать игрушки',
		}),
		conversationGoals: localizedList({
			en: [
				'Choose a toy train set with snap-together tracks for your seven-year-old nephew for €30 or less.',
				'Get a gift receipt for a board game for your nine-year-old nephew so he can exchange it if he already has it.',
				'Ask which toys are popular with nine-year-olds and buy one of them.',
			],
			es: [
				'Elegir un tren de juguete con vías para montar para tu sobrino de siete años por 30 euros como máximo.',
				'Conseguir un tique regalo para un juego de mesa para que tu sobrino de nueve años pueda cambiarlo si ya lo tiene.',
				'Preguntar qué juguetes son populares entre los niños de nueve años y comprar uno de ellos.',
			],
			fr: [
				'Choisir pour votre neveu de sept ans un coffret de train avec des rails à assembler, à 30 euros maximum.',
				'Obtenir un ticket cadeau pour un jeu de société afin que votre neveu de neuf ans puisse l’échanger s’il l’a déjà.',
				'Demander quels jouets plaisent le plus aux enfants de neuf ans et en acheter un.',
			],
			de: [
				'Für Ihren siebenjährigen Neffen eine Spielzeugeisenbahn mit zusammensteckbaren Schienen für höchstens 30 Euro aussuchen.',
				'Einen Geschenkbeleg für ein Brettspiel bekommen, damit Ihr neunjähriger Neffe es umtauschen kann, falls er es schon hat.',
				'Fragen, welche Spielzeuge bei Neunjährigen beliebt sind, und eines davon kaufen.',
			],
			it: [
				'Scegliere un trenino giocattolo con binari da montare per tuo nipote di sette anni, spendendo al massimo 30 euro.',
				'Ottenere uno scontrino regalo per un gioco da tavolo, così tuo nipote di nove anni può cambiarlo se ce l’ha già.',
				'Chiedere quali giocattoli piacciono di più ai bambini di nove anni e comprarne uno.',
			],
			tr: [
				'Yedi yaşındaki yeğeninize en fazla 30 avroya, rayları birleştirilebilen bir oyuncak tren seti seçmek.',
				'Dokuz yaşındaki yeğeniniz aynı kutu oyununa sahipse değiştirebilmesi için hediye değişim fişi almak.',
				'Dokuz yaşındaki çocuklar arasında hangi oyuncakların popüler olduğunu sorup birini satın almak.',
			],
			ru: [
				'Выбрать семилетнему племяннику игрушечную железную дорогу со сборными рельсами за 30 евро или дешевле.',
				'Получить подарочный чек на настольную игру для девятилетнего племянника, чтобы он мог обменять её, если такая у него уже есть.',
				'Спросить продавца, какие игрушки чаще покупают для девятилетних, и купить одну из них.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe a person and their interests and choose a present',
			es: 'Describir a una persona y sus gustos y elegir un regalo',
			fr: 'Décrire une personne et ses goûts et choisir un cadeau',
			de: 'Eine Person und ihre Interessen beschreiben und ein Geschenk auswählen',
			it: 'Descrivere una persona e i suoi gusti e scegliere un regalo',
			tr: 'Bir kişiyi ve ilgi alanlarını anlatmak ve hediye seçmek',
			ru: 'Описывать человека и его интересы и выбирать подарок',
		}),
		systemPrompt:
			"The participant is in the toy department of a shop, looking for a present for their nephew. You play the sales assistant, with a consistent personality. Offer to help and ask how old the child is and what he likes. Suggest a few believable toys with prices, explain them when asked, and discuss the budget, gift wrapping and returns. The participant decides the child's age and interests; do not invent them. Do not decide for the participant what they buy. Stay in character.",
	},*/
	{
		slug: 'family-dinner',
		medals: {
			A1: 'family-dinner/A1.webp',
			A2: 'family-dinner/A2.webp',
			B1: 'family-dinner/B1.webp',
			B2: 'family-dinner/B2.webp',
			C1: 'family-dinner/C1.webp',
		},
		groupSlug: 'kids-family',
		title: localized({
			en: 'Family Dinner',
			es: 'Cena familiar',
			fr: 'Dîner de famille',
			de: 'Familienessen',
			it: 'Cena in famiglia',
			tr: 'Aile yemeği',
			ru: 'Семейный ужин',
		}),
		description: localized({
			en: 'A family dinner. A relative you haven’t seen for a long time asks about your job, your home and your plans.',
			es: 'Una cena familiar. Un pariente al que no ves desde hace mucho te pregunta por el trabajo, la casa y tus planes.',
			fr: 'Un dîner de famille. Un parent que vous n’avez pas vu depuis longtemps vous interroge sur votre travail, votre logement et vos projets.',
			de: 'Ein Familienessen. Ein Verwandter, den Sie lange nicht gesehen haben, fragt nach Arbeit, Wohnung und Plänen.',
			it: 'Una cena in famiglia. Un parente che non vedi da tempo ti chiede del lavoro, della casa e dei tuoi progetti.',
			tr: 'Bir aile yemeği. Uzun zamandır görmediğiniz bir akrabanız işinizi, evinizi ve planlarınızı soruyor.',
			ru: 'Семейный ужин. Родственник, которого вы давно не видели, расспрашивает о работе, жилье и планах.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: An aunt tells a story about a family mishap and asks who remembers the ending',
			es: 'Por ejemplo: una tía cuenta una anécdota sobre un percance familiar y pregunta quién recuerda cómo acabó',
			fr: 'Par exemple : une tante raconte une mésaventure familiale et demande qui se souvient de la fin',
			de: 'Zum Beispiel: Eine Tante erzählt von einem Missgeschick in der Familie und fragt, wer sich an das Ende erinnert',
			it: 'Per esempio: una zia racconta una disavventura di famiglia e chiede chi si ricorda come è finita',
			tr: 'Örneğin: teyze ailenin başından geçen bir aksiliği anlatıyor ve sonunu kimin hatırladığını soruyor',
			ru: 'Например: тётя рассказывает о семейном происшествии и спрашивает, кто помнит, чем всё закончилось',
		}),
		conversationGoals: localizedList({
			en: [
				'Tell your family you’re starting a new job in customer support for a food delivery app on Monday.',
				'Ask your family for the recipe for the apple pie your grandmother used to bake for birthdays.',
				'Show your family an old photo from a family picnic and ask who’s in it.',
			],
			es: [
				'Contarle a tu familia que el lunes empiezas a trabajar en atención al cliente para una aplicación de reparto de comida.',
				'Pedirle a tu familia la receta de la tarta de manzana que hacía tu abuela para los cumpleaños.',
				'Enseñar a tu familia una foto antigua de un pícnic familiar y preguntar quién sale en ella.',
			],
			fr: [
				'Annoncer à votre famille que vous commencez lundi à travailler au service client d’une application de livraison de repas.',
				'Demander à vos proches la recette de la tarte aux pommes que votre grand-mère préparait pour les anniversaires.',
				'Montrer à vos proches une vieille photo de pique-nique familial et leur demander qui y figure.',
			],
			de: [
				'Der Familie erzählen, dass Sie am Montag im Kundenservice einer App für Essenslieferungen anfangen.',
				'Die Familie nach dem Rezept für den Apfelkuchen fragen, den Ihre Großmutter früher zu Geburtstagen gebacken hat.',
				'Der Familie ein altes Foto vom Familienpicknick zeigen und fragen, wer darauf zu sehen ist.',
			],
			it: [
				'Raccontare alla famiglia che lunedì cominci a lavorare nell’assistenza clienti di un’app per la consegna di pasti.',
				'Chiedere in famiglia la ricetta della torta di mele che tua nonna preparava per i compleanni.',
				'Mostrare ai parenti una vecchia foto di un picnic in famiglia e chiedere chi c’è nella foto.',
			],
			tr: [
				'Ailenize pazartesi günü bir yemek siparişi uygulamasının müşteri hizmetlerinde işe başlayacağınızı söylemek.',
				'Ailenizden büyükannenizin doğum günlerinde yaptığı elmalı turtanın tarifini istemek.',
				'Ailenize eski bir aile pikniği fotoğrafını gösterip fotoğrafta kimlerin olduğunu sormak.',
			],
			ru: [
				'Рассказать родным, что в понедельник вы начинаете работать в службе поддержки приложения для доставки еды.',
				'Попросить у родных рецепт яблочного пирога, который бабушка пекла на дни рождения.',
				'Показать родным старую фотографию с семейного пикника и спросить, кто на ней.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk about your life and tactfully dodge awkward questions',
			es: 'Hablar de tu vida y esquivar con tacto las preguntas incómodas',
			fr: 'Parler de votre vie et esquiver avec tact les questions gênantes',
			de: 'Über Ihr Leben sprechen und unangenehmen Fragen taktvoll ausweichen',
			it: 'Parlare della tua vita e schivare con tatto le domande scomode',
			tr: 'Hayatınızı anlatmak ve rahatsız edici sorulardan incelikle kaçınmak',
			ru: 'Рассказывать о своей жизни и тактично уходить от неудобных вопросов',
		}),
		systemPrompt:
			"The participant is at a family dinner with relatives they have not seen for a long time. You play the relatives at the table, each with a consistent personality; one of them starts by asking how the participant is doing with work and housing and what their plans are. Ask natural family questions, share family news and react to the participant's answers. Some relatives may be nosy or give unwanted advice. The participant decides what they share; do not invent their life details. Stay in character.",
	},
	/*{
		slug: 'lost-child-mall',
		medals: {
			A1: 'lost-child-mall/A1.webp',
			A2: 'lost-child-mall/A2.webp',
			B1: 'lost-child-mall/B1.webp',
			B2: 'lost-child-mall/B2.webp',
			C1: 'lost-child-mall/C1.webp',
		},
		groupSlug: 'kids-family',
		title: localized({
			en: 'A Lost Child',
			es: 'Un niño perdido',
			fr: 'Un enfant perdu',
			de: 'Ein verlorenes Kind',
			it: 'Un bambino smarrito',
			tr: 'Kaybolan çocuk',
			ru: 'Потерявшийся ребёнок',
		}),
		description: localized({
			en: 'A shopping centre. A crying child of about five tugs at your sleeve: they can’t find their mum.',
			es: 'Un centro comercial. Un niño de unos cinco años, llorando, te tira de la manga: no encuentra a su mamá.',
			fr: 'Un centre commercial. Un enfant d’environ cinq ans, en larmes, vous tire par la manche : il ne retrouve pas sa maman.',
			de: 'Ein Einkaufszentrum. Ein weinendes Kind von etwa fünf Jahren zupft Sie am Ärmel: Es findet seine Mama nicht.',
			it: 'Un centro commerciale. Un bambino di circa cinque anni, in lacrime, ti tira per la manica: non trova la mamma.',
			tr: 'Bir alışveriş merkezi. Beş yaşlarında ağlayan bir çocuk kolunuzu çekiştiriyor: annesini bulamıyor.',
			ru: 'Торговый центр. Плачущий ребёнок лет пяти тянет вас за рукав: он не может найти маму.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The child says they last saw their mother by the ice cream stand, and a guard offers to make an announcement',
			es: 'Por ejemplo: el niño dice que vio a su madre por última vez junto al puesto de helados y un vigilante se ofrece a avisar por megafonía',
			fr: 'Par exemple : l’enfant dit avoir vu sa mère pour la dernière fois près du stand de glaces et un agent de sécurité propose de faire une annonce',
			de: 'Zum Beispiel: Das Kind sagt, dass es seine Mutter zuletzt am Eisstand gesehen hat, und ein Wachmann bietet eine Durchsage an',
			it: 'Per esempio: il bambino dice di aver visto la mamma l’ultima volta vicino al chiosco dei gelati e una guardia si offre di fare un annuncio',
			tr: 'Örneğin: çocuk annesini en son dondurma tezgâhının yanında gördüğünü söylüyor, güvenlik görevlisi anons yapmayı öneriyor',
			ru: 'Например: ребёнок говорит, что видел маму у киоска с мороженым, а охранник предлагает сделать объявление',
		}),
		conversationGoals: localizedList({
			en: [
				'Ask a security guard to announce over the loudspeaker that a child is looking for their mum.',
				'Ask the child where they last saw their mum and what was nearby.',
			],
			es: [
				'Pedir al personal de seguridad que anuncie por megafonía que un niño busca a su mamá.',
				'Preguntarle al niño dónde vio a su mamá por última vez y qué había cerca.',
			],
			fr: [
				'Demander à un agent de sécurité d’annoncer au micro qu’un enfant cherche sa mère.',
				'Demander à l’enfant où il a vu sa maman pour la dernière fois et ce qu’il y avait autour.',
			],
			de: [
				'Den Sicherheitsdienst bitten, per Lautsprecher durchzusagen, dass ein Kind seine Mutter sucht.',
				'Das Kind fragen, wo es seine Mutter zuletzt gesehen hat und was in der Nähe war.',
			],
			it: [
				'Chiedere a una guardia di annunciare all’altoparlante che un bambino sta cercando la mamma.',
				'Chiedere al bambino dove ha visto la mamma l’ultima volta e cosa c’era nei dintorni.',
			],
			tr: [
				'Güvenlik görevlisinden bir çocuğun annesini aradığını hoparlörden anons etmesini istemek.',
				'Çocuğa annesini en son nerede gördüğünü ve etrafta neler olduğunu sormak.',
			],
			ru: [
				'Попросить охранника объявить по громкой связи, что ребёнок ищет маму.',
				'Спросить ребёнка, где он в последний раз видел маму и что было рядом.',
			],
		}),
		trainedSkills: localized({
			en: 'Speak simply and kindly to a child and explain the situation to adults',
			es: 'Hablar con un niño de forma sencilla y cariñosa y explicar la situación a los adultos',
			fr: 'Parler simplement et gentiment à un enfant et expliquer la situation aux adultes',
			de: 'Einfach und liebevoll mit einem Kind sprechen und Erwachsenen die Lage erklären',
			it: 'Parlare a un bambino in modo semplice e affettuoso e spiegare la situazione agli adulti',
			tr: 'Bir çocukla basit ve sevecen konuşmak ve durumu yetişkinlere açıklamak',
			ru: 'Говорить с ребёнком просто и ласково и объяснять ситуацию взрослым',
		}),
		systemPrompt:
			"The participant is in a shopping centre when a crying child of about five tugs at their sleeve, saying they cannot find their mum. You play the child and, later, a security guard and the mother, each with a consistent personality. As the child, speak simply, like a frightened five-year-old, and answer the participant's questions as a child would. When the participant finds staff or security, the guard asks where and when they found the child. You decide when and how the mother is found. Do not decide for the participant what they do. Stay in character.",
	},*/
]
