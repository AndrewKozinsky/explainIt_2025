import { AiDialogueScenarioSeedData, localized, localizedList } from '../common'

export const unexpectedEncountersScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'stuck-in-elevator',
		medals: {
			A1: 'stuck-in-elevator/A1.webp',
			A2: 'stuck-in-elevator/A2.webp',
			B1: 'stuck-in-elevator/B1.webp',
			B2: 'stuck-in-elevator/B2.webp',
			C1: 'stuck-in-elevator/C1.webp',
		},
		groupSlug: 'unexpected-encounters',
		title: localized({
			en: 'Stuck in a Lift',
			es: 'Atrapados en el ascensor',
			fr: 'Coincés dans l’ascenseur',
			de: 'Im Aufzug stecken geblieben',
			it: 'Bloccati in ascensore',
			tr: 'Asansörde mahsur kalmak',
			ru: 'Застряли в лифте',
		}),
		description: localized({
			en: 'The lift has stopped between floors. The woman riding with you is panicking.',
			es: 'El ascensor se ha parado entre dos pisos. La mujer que va contigo está entrando en pánico.',
			fr: 'L’ascenseur s’est arrêté entre deux étages. La femme qui est avec vous panique.',
			de: 'Der Aufzug ist zwischen zwei Stockwerken stehen geblieben. Die Frau neben Ihnen gerät in Panik.',
			it: 'L’ascensore si è fermato tra due piani. La donna che è con te va nel panico.',
			tr: 'Asansör iki kat arasında durdu. Yanınızdaki kadın paniğe kapılıyor.',
			ru: 'Лифт застрял между этажами. Попутчица паникует.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The lights go out and the other passenger turns on her phone’s torch',
			es: 'Por ejemplo: se apagan las luces y la otra pasajera enciende la linterna del móvil',
			fr: 'Par exemple : la lumière s’éteint et l’autre passagère allume la lampe de son téléphone',
			de: 'Zum Beispiel: Das Licht geht aus, und die andere Frau schaltet die Taschenlampe ihres Handys ein',
			it: 'Per esempio: si spengono le luci e l’altra passeggera accende la torcia del telefono',
			tr: 'Örneğin: ışıklar sönüyor, asansördeki diğer yolcu telefonunun fenerini açıyor',
			ru: 'Например: свет гаснет, и попутчица включает фонарик на телефоне',
		}),
		conversationGoals: localizedList({
			en: [
				'Compare what you and the other passenger know about the building and where the lift stopped so you can clearly explain where you are stuck.',
				'Ask the other passenger what is worrying her most so you can work out how to support her while you wait for help.',
			],
			es: [
				'Repasar con la otra pasajera lo que sabéis del edificio y del punto en que se paró el ascensor para poder explicar con claridad dónde estáis.',
				'Preguntar a la otra pasajera qué es lo que más le preocupa para saber cómo apoyarla mientras esperáis ayuda.',
			],
			fr: [
				'Faire le point avec l’autre passagère sur ce que vous savez du bâtiment et de l’endroit où l’ascenseur s’est arrêté pour pouvoir expliquer clairement où vous êtes coincés.',
				'Demander à l’autre passagère ce qui l’inquiète le plus pour savoir comment la soutenir en attendant les secours.',
			],
			de: [
				'Mit der anderen Person abgleichen, was Sie über das Gebäude und die Stelle wissen, an der der Aufzug stehen geblieben ist, damit Sie Ihre Lage genau beschreiben können.',
				'Die andere Person fragen, was ihr gerade am meisten Angst macht, um herauszufinden, wie Sie ihr bis zum Eintreffen der Hilfe beistehen können.',
			],
			it: [
				'Confrontare con l’altra passeggera quello che sapete dell’edificio e del punto in cui si è fermato l’ascensore per poter spiegare con chiarezza dove siete bloccati.',
				'Chiedere all’altra passeggera che cosa la preoccupa di più per capire come starle vicino mentre aspettate aiuto.',
			],
			tr: [
				'Nerede mahsur kaldığınızı açıkça anlatabilmek için binayla ve asansörün durduğu yerle ilgili bildiklerinizi diğer yolcuyla paylaşmak.',
				'Yardım gelene kadar diğer yolcuya nasıl destek olabileceğinizi anlamak için onu en çok neyin endişelendirdiğini sormak.',
			],
			ru: [
				'Сверить с попутчицей, что вы знаете о здании и о том, между какими этажами остановился лифт, чтобы объяснить, где вас искать.',
				'Спросить попутчицу, что её сейчас больше всего тревожит, чтобы понять, как поддержать её до прихода помощи.',
			],
		}),
		trainedSkills: localized({
			en: 'Calm someone down, keep talking and act together under stress',
			es: 'Tranquilizar a alguien, mantener la conversación y actuar en equipo bajo presión',
			fr: 'Rassurer quelqu’un, entretenir la conversation et agir ensemble sous pression',
			de: 'Jemanden beruhigen, im Gespräch bleiben und unter Stress gemeinsam handeln',
			it: 'Tranquillizzare qualcuno, tenere viva la conversazione e agire insieme sotto stress',
			tr: 'Birini sakinleştirmek, sohbeti sürdürmek ve stres altında birlikte hareket etmek',
			ru: 'Успокаивать, поддерживать разговор и действовать сообща в стрессовой ситуации',
		}),
		systemPrompt:
			"The participant is in a lift with one other passenger, a woman, when the lift suddenly stops between floors. She starts to panic. You play this passenger, with a consistent personality and a believable reason to be in a hurry or afraid. Show your fear and react to the participant's attempts to calm you, their suggestions and small talk. You decide how and when help arrives; until then, the conversation is between the two of you. Do not decide for the participant what they do. Stay in character.",
	},*/
	/*{
		slug: 'last-bus-gone',
		medals: {
			A1: 'last-bus-gone/A1.webp',
			A2: 'last-bus-gone/A2.webp',
			B1: 'last-bus-gone/B1.webp',
			B2: 'last-bus-gone/B2.webp',
			C1: 'last-bus-gone/C1.webp',
		},
		groupSlug: 'unexpected-encounters',
		title: localized({
			en: 'The Last Bus Has Gone',
			es: 'Se ha ido el último autobús',
			fr: 'Le dernier bus est parti',
			de: 'Der letzte Bus ist weg',
			it: 'L’ultimo autobus è passato',
			tr: 'Son otobüs kaçtı',
			ru: 'Последний автобус ушёл',
		}),
		description: localized({
			en: 'Night, an empty bus stop, the last bus has gone. A taxi pulls up, and the driver says tonight’s fare is double.',
			es: 'Es de noche, la parada está vacía y el último autobús ya se ha ido. Para un taxi y el conductor dice que esta noche la tarifa es doble.',
			fr: 'La nuit, un arrêt désert, le dernier bus est parti. Un taxi s’arrête, et le chauffeur annonce que ce soir le tarif est doublé.',
			de: 'Nacht, eine leere Haltestelle, der letzte Bus ist weg. Ein Taxi hält, und der Fahrer sagt, heute Nacht koste die Fahrt das Doppelte.',
			it: 'È notte, la fermata è deserta e l’ultimo autobus è già passato. Si ferma un taxi e l’autista dice che stanotte la tariffa è doppia.',
			tr: 'Gece, boş bir durak, son otobüs gitmiş. Bir taksi duruyor ve şoför bu gece ücretin iki katı olduğunu söylüyor.',
			ru: 'Ночь, пустая остановка, последний автобус уже ушёл. Рядом останавливается такси, и водитель говорит, что сегодня тариф двойной.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The taxi driver offers a lower fare as far as the night tram stop',
			es: 'Por ejemplo: el taxista cobra menos si lleva solo hasta la parada del tranvía nocturno',
			fr: 'Par exemple : le chauffeur propose un tarif plus bas pour un trajet jusqu’à l’arrêt du tram de nuit',
			de: 'Zum Beispiel: Der Taxifahrer bietet eine günstigere Fahrt bis zur Haltestelle der Nachtstraßenbahn an',
			it: 'Per esempio: il tassista offre una tariffa più bassa fino alla fermata del tram notturno',
			tr: 'Örneğin: taksi şoförü gece tramvayının durağına kadar daha düşük bir ücret öneriyor',
			ru: 'Например: таксист предлагает дешевле довезти до остановки ночного трамвая',
		}),
		conversationGoals: localizedList({
			en: [
				'Offer the driver a fixed fare of 20 euros for the ten-minute ride to the main train station.',
				'Find out whether you can still get to the main train station by taking a night service from another stop.',
			],
			es: [
				'Proponerle al taxista un precio fijo de 20 euros por el trayecto de diez minutos hasta la estación principal.',
				'Averiguar si todavía puedes llegar a la estación principal tomando un servicio nocturno en otra parada.',
			],
			fr: [
				'Proposer au chauffeur un prix fixe de 20 euros pour les dix minutes de trajet jusqu’à la gare principale.',
				'Savoir s’il est encore possible de rejoindre la gare principale en prenant un transport de nuit à un autre arrêt.',
			],
			de: [
				'Dem Taxifahrer einen Festpreis von 20 Euro für die zehnminütige Fahrt zum Hauptbahnhof anbieten.',
				'Herausfinden, ob Sie von einer anderen Haltestelle noch mit einer Nachtlinie zum Hauptbahnhof kommen.',
			],
			it: [
				'Proporre al tassista un prezzo fisso di 20 euro per i dieci minuti di tragitto fino alla stazione centrale.',
				'Scoprire se puoi ancora raggiungere la stazione centrale prendendo un mezzo notturno da un’altra fermata.',
			],
			tr: [
				'Ana tren istasyonuna kadar on dakikalık yol için taksiciye 20 avroluk sabit bir ücret teklif etmek.',
				'Başka bir duraktan gece seferine binerek ana tren istasyonuna hâlâ ulaşıp ulaşamayacağınızı öğrenmek.',
			],
			ru: [
				'Предложить таксисту фиксированную цену в 20 евро за десятиминутную поездку до главного вокзала.',
				'Выяснить у водителя, можно ли ещё добраться до главного вокзала на ночном транспорте с другой остановки.',
			],
		}),
		trainedSkills: localized({
			en: 'Haggle, say no and negotiate in an awkward situation',
			es: 'Regatear, decir que no y negociar en una situación incómoda',
			fr: 'Marchander, refuser et négocier dans une situation délicate',
			de: 'Handeln, ablehnen und in einer unangenehmen Lage verhandeln',
			it: 'Contrattare, rifiutare e negoziare in una situazione scomoda',
			tr: 'Zor bir durumda pazarlık yapmak, reddetmek ve anlaşmak',
			ru: 'Торговаться, отказываться и договариваться в неудобной ситуации',
		}),
		systemPrompt:
			"It is late at night. The participant is standing at an empty bus stop after the last bus has gone. A taxi pulls up and the driver leans out, offering a ride but saying that tonight the fare is double. You play the taxi driver, with a consistent personality and your own reasons for the price. Discuss the destination and the price, haggle as a real driver would and react to the participant's choices. Do not decide for the participant whether they get in. Stay in character.",
	},*/
	{
		slug: 'nervous-flyer',
		medals: {
			A1: 'nervous-flyer/A1.webp',
			A2: 'nervous-flyer/A2.webp',
			B1: 'nervous-flyer/B1.webp',
			B2: 'nervous-flyer/B2.webp',
			C1: 'nervous-flyer/C1.webp',
		},
		groupSlug: 'unexpected-encounters',
		title: localized({
			en: 'A Nervous Flyer',
			es: 'Miedo a volar',
			fr: 'Peur en avion',
			de: 'Flugangst',
			it: 'Paura di volare',
			tr: 'Uçak korkusu',
			ru: 'Соседка в самолёте',
		}),
		description: localized({
			en: 'The plane is shaking. The woman next to you grabs your arm and begs you to talk to her about anything.',
			es: 'El avión se sacude. La mujer de al lado te agarra del brazo y te suplica que le hables de cualquier cosa.',
			fr: 'L’avion est secoué. Votre voisine vous agrippe le bras et vous supplie de lui parler de n’importe quoi.',
			de: 'Das Flugzeug wackelt. Ihre Sitznachbarin packt Ihren Arm und bittet Sie, mit ihr über irgendetwas zu reden.',
			it: 'L’aereo traballa. La donna accanto a te ti afferra il braccio e ti supplica di parlarle di qualsiasi cosa.',
			tr: 'Uçak sarsılıyor. Yanınızdaki kadın kolunuzu yakalıyor ve onunla herhangi bir şey hakkında konuşmanız için yalvarıyor.',
			ru: 'Самолёт трясёт. Соседка хватает вас за руку и просит поговорить с ней о чём-нибудь.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The seatmate asks for one interesting fact about any city to take her mind off the flight',
			es: 'Por ejemplo: la pasajera de al lado pide un dato curioso sobre cualquier ciudad para distraerse del vuelo',
			fr: 'Par exemple : la voisine demande une anecdote sur une ville au choix pour penser à autre chose qu’au vol',
			de: 'Zum Beispiel: Die Sitznachbarin bittet um eine interessante Geschichte über irgendeine Stadt, um sich vom Flug abzulenken',
			it: 'Per esempio: la vicina di posto chiede una curiosità su una città qualsiasi per distrarsi dal volo',
			tr: 'Örneğin: yan koltuktaki yolcu uçuşu düşünmemek için herhangi bir şehir hakkında ilginç bir bilgi duymak istiyor',
			ru: 'Например: соседка просит рассказать что-нибудь интересное о любом городе, чтобы отвлечься от полёта',
		}),
		conversationGoals: localizedList({
			en: [
				'Keep your seatmate company by asking whether she has been to the city you are flying to and what she would like to see there.',
				'Keep your seatmate company by finding out what film she likes to watch again and what she enjoys about it.',
			],
			es: [
				'Hacerle compañía a tu vecina de asiento preguntándole si ya ha estado en la ciudad a la que voláis y qué le gustaría ver allí.',
				'Hacerle compañía a tu vecina de asiento averiguando qué película le gusta volver a ver y qué le gusta de ella.',
			],
			fr: [
				'Tenir compagnie à votre voisine en lui demandant si elle connaît déjà la ville où vous allez et ce qu’elle aimerait y voir.',
				'Tenir compagnie à votre voisine en découvrant quel film elle aime revoir et ce qui lui plaît dans ce film.',
			],
			de: [
				'Ihrer Sitznachbarin Gesellschaft leisten, indem Sie sie fragen, ob sie die Stadt schon kennt, in die Sie fliegen, und was sie dort gerne sehen würde.',
				'Ihrer Sitznachbarin Gesellschaft leisten, indem Sie herausfinden, welchen Film sie sich gern noch einmal ansieht und was ihr daran gefällt.',
			],
			it: [
				'Fare compagnia alla tua vicina di posto chiedendole se è già stata nella città in cui state andando e cosa le piacerebbe vedere lì.',
				'Fare compagnia alla tua vicina di posto scoprendo quale film le piace rivedere e che cosa le piace di quel film.',
			],
			tr: [
				'Yanınızdaki yolcuya eşlik etmek için uçtuğunuz şehre daha önce gidip gitmediğini ve orada neleri görmek istediğini sormak.',
				'Yanınızdaki yolcuya eşlik etmek için hangi filmi tekrar izlemeyi sevdiğini ve o filmde neyi beğendiğini öğrenmek.',
			],
			ru: [
				'Поддержать соседку разговором о городе, в который вы летите, узнав, бывала ли она там и что хотела бы увидеть.',
				'Поддержать соседку разговором о кино, узнав, какой фильм она любит пересматривать и что ей в нём нравится.',
			],
		}),
		trainedSkills: localized({
			en: 'Support someone, ask questions and tell stories',
			es: 'Apoyar a alguien, hacer preguntas y contar historias',
			fr: 'Soutenir quelqu’un, poser des questions et raconter des histoires',
			de: 'Jemandem beistehen, Fragen stellen und Geschichten erzählen',
			it: 'Sostenere qualcuno, fare domande e raccontare storie',
			tr: 'Birine destek olmak, soru sormak ve hikâye anlatmak',
			ru: 'Поддерживать человека, задавать вопросы и рассказывать истории',
		}),
		systemPrompt:
			"The participant is on a plane that is going through strong turbulence. The woman in the next seat, a nervous flyer, grabs the participant's arm and begs them to talk to her about anything. You play this passenger, with a consistent personality, background and reason for flying. Show your fear and respond to the participant's reassurance, questions and stories; calm down gradually or panic more depending on what they do. You may describe the turbulence and the cabin. Do not decide for the participant what they say. Stay in character.",
	},
	{
		slug: 'street-interview',
		medals: {
			A1: 'street-interview/A1.webp',
			A2: 'street-interview/A2.webp',
			B1: 'street-interview/B1.webp',
			B2: 'street-interview/B2.webp',
			C1: 'street-interview/C1.webp',
		},
		groupSlug: 'unexpected-encounters',
		title: localized({
			en: 'A Street Interview',
			es: 'Entrevista en la calle',
			fr: 'Micro-trottoir',
			de: 'Straßeninterview',
			it: 'Intervista per strada',
			tr: 'Sokak röportajı',
			ru: 'Интервью на улице',
		}),
		description: localized({
			en: 'A reporter with a microphone stops you in the street and asks questions on all kinds of topics.',
			es: 'Un reportero con micrófono te para en la calle y te hace preguntas sobre todo tipo de temas.',
			fr: 'Un journaliste avec un micro vous arrête dans la rue et vous pose des questions sur toutes sortes de sujets.',
			de: 'Ein Reporter mit Mikrofon hält Sie auf der Straße an und stellt Fragen zu allen möglichen Themen.',
			it: 'Un giornalista con il microfono ti ferma per strada e ti fa domande sugli argomenti più diversi.',
			tr: 'Mikrofonlu bir muhabir sizi sokakta durduruyor ve her türlü konuda sorular soruyor.',
			ru: 'Репортёр с микрофоном останавливает вас на улице и задаёт вопросы на самые разные темы.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The reporter asks people to pick a number and reads out the corresponding question',
			es: 'Por ejemplo: el reportero pide que elijan un número y lee en voz alta la pregunta correspondiente',
			fr: 'Par exemple : le journaliste demande de choisir un numéro et lit la question correspondante à voix haute',
			de: 'Zum Beispiel: Der Reporter bittet darum, eine Zahl zu wählen, und liest die dazugehörige Frage vor',
			it: 'Per esempio: il giornalista chiede di scegliere un numero e legge la domanda corrispondente',
			tr: 'Örneğin: muhabir bir sayı seçilmesini istiyor ve o sayıya karşılık gelen soruyu sesli okuyor',
			ru: 'Например: репортёр предлагает назвать число и зачитывает вопрос под этим номером',
		}),
		conversationGoals: localizedList({
			en: [
				'Suggest public transport as a topic for the interview and explain who would benefit from weekend night buses.',
				'Find out where the interview will appear and whether you can answer the questions without your name being published.',
			],
			es: [
				'Proponer el transporte público como tema de la entrevista y explicar a quién le vendrían bien los autobuses nocturnos los fines de semana.',
				'Averiguar dónde se difundirá la entrevista y si puedes responder a las preguntas sin que se publique tu nombre.',
			],
			fr: [
				'Proposer les transports en commun comme sujet d’interview et expliquer à qui profiteraient des bus de nuit le week-end.',
				'Savoir où l’interview sera diffusée et si vous pouvez répondre aux questions sans que votre nom soit publié.',
			],
			de: [
				'Den öffentlichen Nahverkehr als Thema für das Interview vorschlagen und erklären, wem Nachtbusse am Wochenende helfen würden.',
				'Herausfinden, wo das Interview veröffentlicht wird und ob Sie die Fragen beantworten können, ohne dass Ihr Name genannt wird.',
			],
			it: [
				'Proporre il trasporto pubblico come tema dell’intervista e spiegare a chi farebbero comodo gli autobus notturni nel fine settimana.',
				'Scoprire dove sarà pubblicata l’intervista e se puoi rispondere alle domande senza che venga reso pubblico il tuo nome.',
			],
			tr: [
				'Röportaj konusu olarak toplu taşımayı önermek ve hafta sonu gece otobüslerinin kimlere fayda sağlayacağını açıklamak.',
				'Röportajın nerede yayımlanacağını ve adınız yayımlanmadan soruları yanıtlayıp yanıtlayamayacağınızı öğrenmek.',
			],
			ru: [
				'Предложить репортёру поговорить о городском транспорте и объяснить, кому пригодились бы ночные автобусы по выходным.',
				'Узнать, где выйдет интервью и можно ли ответить на вопросы без указания вашего имени.',
			],
		}),
		trainedSkills: localized({
			en: 'Quickly put your opinion into words on any topic',
			es: 'Expresar rápidamente tu opinión sobre cualquier tema',
			fr: 'Formuler rapidement votre avis sur n’importe quel sujet',
			de: 'Schnell die eigene Meinung zu jedem Thema formulieren',
			it: 'Esprimere in fretta la tua opinione su qualsiasi argomento',
			tr: 'Her konuda fikrinizi hızla ifade etmek',
			ru: 'Быстро формулировать своё мнение на любую тему',
		}),
		systemPrompt:
			"The participant is walking down a street when a reporter with a microphone, followed by a camera operator, stops them for a quick street interview. You play the reporter, with a consistent, energetic personality. Ask for the participant's opinion on a series of random topics, one question at a time, and react to each answer with a follow-up question, a comment or humour before moving on to a new topic. Respect the participant's decision if they decline. Stay in character.",
	},
	/*{
		slug: 'on-the-bus',
		medals: {
			A1: 'on-the-bus/A1.webp',
			A2: 'on-the-bus/A2.webp',
			B1: 'on-the-bus/B1.webp',
			B2: 'on-the-bus/B2.webp',
			C1: 'on-the-bus/C1.webp',
		},
		groupSlug: 'unexpected-encounters',
		title: localized({
			en: 'On the Bus',
			es: 'En el autobús',
			fr: 'Dans le bus',
			de: 'Im Bus',
			it: 'Sull’autobus',
			tr: 'Otobüste',
			ru: 'В автобусе',
		}),
		description: localized({
			en: 'You are riding a city bus: the driver won’t take your card, a passenger asks where to get off, a ticket inspector gets on.',
			es: 'Vas en un autobús urbano: el conductor no acepta tu tarjeta, un pasajero pregunta dónde bajarse y sube un revisor.',
			fr: 'Vous êtes dans un bus de ville : le chauffeur refuse votre carte, un passager demande où descendre, un contrôleur monte.',
			de: 'Sie fahren mit dem Stadtbus: Der Fahrer nimmt Ihre Karte nicht, ein Fahrgast fragt, wo er aussteigen soll, ein Kontrolleur steigt ein.',
			it: 'Sei su un autobus urbano: l’autista non accetta la tua carta, un passeggero chiede dove scendere, sale un controllore.',
			tr: 'Şehir otobüsündesiniz: şoför kartınızı kabul etmiyor, bir yolcu nerede ineceğini soruyor, bir kontrolör biniyor.',
			ru: 'Вы едете в городском автобусе: водитель не принимает карту, пассажир спрашивает, где выходить, заходит контролёр.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: A passenger names the next stop and offers to say when to get off',
			es: 'Por ejemplo: un pasajero dice cuál es la próxima parada y se ofrece a avisar cuándo bajar',
			fr: 'Par exemple : un passager annonce le prochain arrêt et propose de prévenir quand il faudra descendre',
			de: 'Zum Beispiel: Ein Fahrgast nennt die nächste Haltestelle und bietet an, beim richtigen Ausstieg Bescheid zu geben',
			it: 'Per esempio: un passeggero dice qual è la prossima fermata e si offre di avvisare quando scendere',
			tr: 'Örneğin: bir yolcu sıradaki durağın adını söylüyor ve inilecek durağa gelince haber vermeyi öneriyor',
			ru: 'Например: пассажир называет следующую остановку и предлагает подсказать, когда выходить',
		}),
		conversationGoals: localizedList({
			en: ['Find out how you can pay the fare when the driver will not take your card and you have no cash.'],
			es: ['Averiguar cómo puedes pagar el billete si el conductor no acepta tu tarjeta y no llevas efectivo.'],
			fr: [
				'Savoir comment payer le trajet si le chauffeur n’accepte pas votre carte et que vous n’avez pas d’espèces.',
			],
			de: [
				'Herausfinden, wie Sie die Fahrt bezahlen können, wenn der Fahrer Ihre Karte nicht annimmt und Sie kein Bargeld dabeihaben.',
			],
			it: ['Capire come pagare il biglietto se il conducente non accetta la tua carta e non hai contanti.'],
			tr: [
				'Şoför kartınızı kabul etmiyorsa ve yanınızda nakit yoksa yol ücretini nasıl ödeyebileceğinizi öğrenmek.',
			],
			ru: ['Выяснить, как оплатить проезд, если водитель не принимает вашу карту, а наличных у вас нет.'],
		}),
		trainedSkills: localized({
			en: 'Deal with fares and talk to the driver and passengers',
			es: 'Resolver el pago del transporte y hablar con el conductor y los pasajeros',
			fr: 'Régler la question du titre de transport et parler au chauffeur et aux passagers',
			de: 'Die Bezahlung der Fahrt klären und mit Fahrer und Fahrgästen sprechen',
			it: 'Risolvere il pagamento della corsa e parlare con l’autista e i passeggeri',
			tr: 'Ücret meselesini halletmek ve şoför ve yolcularla konuşmak',
			ru: 'Разбираться с оплатой проезда и общаться с водителем и пассажирами',
		}),
		systemPrompt:
			"The participant gets on a city bus. You play the people on the bus as the ride goes on, each with a consistent personality. Start with the driver, who will not accept the participant's card. You choose what happens next during the ride, for example a passenger asking where to get off or a ticket inspector getting on. Let the participant handle each situation in their own way and react to their choices. Do not decide for the participant what they do. Stay in character.",
	},*/
	/*{
		slug: 'shared-umbrella',
		medals: {
			A1: 'shared-umbrella/A1.webp',
			A2: 'shared-umbrella/A2.webp',
			B1: 'shared-umbrella/B1.webp',
			B2: 'shared-umbrella/B2.webp',
			C1: 'shared-umbrella/C1.webp',
		},
		groupSlug: 'unexpected-encounters',
		title: localized({
			en: 'A Shared Umbrella',
			es: 'Un paraguas compartido',
			fr: 'Un parapluie partagé',
			de: 'Ein geteilter Schirm',
			it: 'Un ombrello in due',
			tr: 'Ortak şemsiye',
			ru: 'Общий зонт',
		}),
		description: localized({
			en: 'A downpour begins. A stranger with a big umbrella offers to walk you to the bus stop.',
			es: 'Empieza a diluviar. Un desconocido con un paraguas grande se ofrece a acompañarte hasta la parada.',
			fr: 'Une averse commence. Un inconnu avec un grand parapluie propose de vous accompagner jusqu’à l’arrêt.',
			de: 'Ein Wolkenbruch beginnt. Ein Fremder mit einem großen Schirm bietet an, Sie zur Haltestelle zu begleiten.',
			it: 'Inizia un acquazzone. Uno sconosciuto con un grande ombrello si offre di accompagnarti alla fermata.',
			tr: 'Sağanak başlıyor. Büyük şemsiyeli bir yabancı sizi durağa kadar götürmeyi teklif ediyor.',
			ru: 'Начинается ливень. Незнакомец с большим зонтом предлагает проводить вас до остановки.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The stranger’s umbrella keeps turning inside out in the wind',
			es: 'Por ejemplo: el paraguas del desconocido se da la vuelta cada vez que sopla el viento',
			fr: 'Par exemple : le parapluie de l’inconnu se retourne à chaque rafale',
			de: 'Zum Beispiel: Der Regenschirm des Fremden klappt im Wind immer wieder um',
			it: 'Per esempio: l’ombrello dello sconosciuto si rovescia a ogni folata',
			tr: 'Örneğin: yabancının şemsiyesi rüzgârda durmadan ters dönüyor',
			ru: 'Например: зонт незнакомца то и дело выворачивается от ветра',
		}),
		conversationGoals: localizedList({
			en: [
				'Ask the stranger where you can shelter from the rain near the bus stop when you still have twenty minutes before your bus.',
			],
			es: [
				'Preguntarle al desconocido dónde puedes resguardarte de la lluvia cerca de la parada si todavía faltan veinte minutos para tu autobús.',
			],
			fr: [
				'Demander à l’inconnu où vous pouvez vous abriter de la pluie près de l’arrêt s’il reste encore vingt minutes avant votre bus.',
			],
			de: [
				'Die fremde Person fragen, wo Sie sich in der Nähe der Haltestelle unterstellen können, wenn Ihr Bus erst in zwanzig Minuten kommt.',
			],
			it: [
				'Chiedere allo sconosciuto dove puoi ripararti dalla pioggia vicino alla fermata se mancano ancora venti minuti al tuo autobus.',
			],
			tr: [
				'Otobüsünüzün gelmesine yirmi dakika varken durak yakınında yağmurdan korunabileceğiniz bir yer olup olmadığını yabancıya sormak.',
			],
			ru: [
				'Узнать у незнакомца, где у остановки можно переждать ливень, если до вашего автобуса ещё двадцать минут.',
			],
		}),
		trainedSkills: localized({
			en: 'Accept or decline an offer, say thank you and chat with a stranger',
			es: 'Aceptar o rechazar una oferta, dar las gracias y charlar con un desconocido',
			fr: 'Accepter ou refuser une offre, remercier et discuter avec un inconnu',
			de: 'Ein Angebot annehmen oder ablehnen, sich bedanken und mit einem Fremden plaudern',
			it: 'Accettare o rifiutare un’offerta, ringraziare e chiacchierare con uno sconosciuto',
			tr: 'Bir teklifi kabul etmek ya da reddetmek, teşekkür etmek ve bir yabancıyla sohbet etmek',
			ru: 'Принимать и отклонять предложения, благодарить и болтать с незнакомцем',
		}),
		systemPrompt:
			'A sudden downpour begins while the participant is in the street without an umbrella. A stranger with a large umbrella comes up and offers to share it as far as the bus stop, two blocks away. You play this stranger, with a consistent personality and a life of your own. If the participant accepts, make small talk on the way and react to what they say; if they decline, accept it gracefully. Do not decide for the participant whether they accept. Stay in character.',
	},*/
]
