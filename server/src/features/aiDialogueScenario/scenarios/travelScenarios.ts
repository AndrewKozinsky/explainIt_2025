import { AiDialogueScenarioSeedData, localized, localizedList } from '../common'

export const travelScenarios: AiDialogueScenarioSeedData[] = [
	{
		slug: 'passport-control',
		medals: {
			A1: 'passport-control/A1.webp',
			A2: 'passport-control/A2.webp',
			B1: 'passport-control/B1.webp',
			B2: 'passport-control/B2.webp',
			C1: 'passport-control/C1.webp',
		},
		groupSlug: 'travel-abroad',
		title: localized({
			en: 'Passport Control',
			es: 'Control de pasaportes',
			fr: 'Contrôle des passeports',
			de: 'Passkontrolle',
			it: 'Controllo passaporti',
			tr: 'Pasaport kontrolü',
			ru: 'Паспортный контроль',
		}),
		description: localized({
			en: 'You go through passport control at the airport: the officer asks about the purpose of your visit, length of stay and place of residence.',
			es: 'Pasas el control de pasaportes en el aeropuerto: el agente te pregunta por el motivo de tu visita, la duración de la estancia y el lugar de alojamiento.',
			fr: "Vous passez le contrôle des passeports à l'aéroport : l'agent vous interroge sur le motif de votre visite, la durée du séjour et le lieu de résidence.",
			de: 'Sie passieren die Passkontrolle am Flughafen: der Beamte fragt nach dem Zweck Ihres Besuchs, der Aufenthaltsdauer und dem Wohnort.',
			it: "Passi il controllo passaporti in aeroporto: l'agente ti chiede lo scopo della visita, la durata del soggiorno e il luogo di residenza.",
			tr: 'Havaalanında pasaport kontrolünden geçiyorsunuz: memur ziyaret amacınızı, kalış sürenizi ve kalacağınız yeri soruyor.',
			ru: 'Вы проходите паспортный контроль в аэропорту: офицер спрашивает о цели визита, сроке пребывания и месте жительства.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The officer at Tokyo airport speaks slowly and explains where to go after passport control',
			es: 'Por ejemplo: el agente del aeropuerto de Tokio habla despacio y explica adónde ir después del control de pasaportes',
			fr: 'Par exemple : l’agent à l’aéroport de Tokyo parle lentement et explique où aller après le contrôle des passeports',
			de: 'Zum Beispiel: Der Beamte am Flughafen in Tokio spricht langsam und erklärt, wo es nach der Passkontrolle weitergeht',
			it: 'Per esempio: l’agente all’aeroporto di Tokyo parla lentamente e spiega dove andare dopo il controllo passaporti',
			tr: 'Örneğin: Tokyo havalimanındaki görevli yavaş konuşup pasaport kontrolünden sonra nereye gidileceğini anlatıyor',
			ru: 'Например: в аэропорту Токио пограничник говорит медленно и объясняет, куда идти после паспортного контроля',
		}),
		conversationGoals: localizedList({
			en: [
				'Explain to the officer that you are here for five days to visit the old town and will be staying at a hotel near the station.',
				'Find out whether you need to declare the two boxes of homemade biscuits you brought as a gift for friends.',
				'Tell the officer you are carrying 12,000 US dollars in cash and find out how to declare it.',
			],
			es: [
				'Explicar al agente que vienes cinco días para visitar el casco antiguo y que te alojarás en un hotel cerca de la estación.',
				'Averiguar si tienes que declarar las dos cajas de galletas caseras que traes de regalo para unos amigos.',
				'Decirle al agente que llevas 12.000 dólares estadounidenses en efectivo y averiguar cómo declararlos.',
			],
			fr: [
				'Expliquer à l’agent que vous venez passer cinq jours à visiter la vieille ville et que vous logerez dans un hôtel près de la gare.',
				'Savoir si vous devez déclarer les deux boîtes de biscuits faits maison que vous avez apportées pour les offrir à des amis.',
				'Indiquer à l’agent que vous transportez 12 000 dollars américains en espèces et savoir comment les déclarer.',
			],
			de: [
				'Dem Beamten erklären, dass Sie für fünf Tage hier sind, um die Altstadt zu besuchen, und in einem Hotel in Bahnhofsnähe übernachten.',
				'Herausfinden, ob Sie die beiden Schachteln mit selbst gebackenen Keksen anmelden müssen, die Sie als Geschenk für Freunde mitgebracht haben.',
				'Dem Beamten sagen, dass Sie 12.000 US-Dollar in bar mitführen, und herausfinden, wie Sie das Geld anmelden können.',
			],
			it: [
				'Spiegare all’agente che sei qui per cinque giorni per visitare il centro storico e che alloggerai in un hotel vicino alla stazione.',
				'Scoprire se devi dichiarare le due scatole di biscotti fatti in casa che hai portato in regalo per degli amici.',
				'Dire all’agente che porti con te 12.000 dollari statunitensi in contanti e scoprire come dichiararli.',
			],
			tr: [
				'Görevliye şehrin tarihi merkezini gezmek için beş günlüğüne geldiğinizi ve tren istasyonuna yakın bir otelde kalacağınızı anlatmak.',
				'Arkadaşlarınıza hediye olarak getirdiğiniz iki kutu ev yapımı kurabiyeyi beyan etmeniz gerekip gerekmediğini öğrenmek.',
				'Görevliye yanınızda nakit 12.000 ABD doları olduğunu söylemek ve bu parayı nasıl beyan edeceğinizi öğrenmek.',
			],
			ru: [
				'Объяснить пограничнику, что вы приехали на пять дней посмотреть старый город и остановитесь в отеле у вокзала.',
				'Узнать, нужно ли декларировать две коробки домашнего печенья, которое вы привезли в подарок друзьям.',
				'Сообщить пограничнику, что вы везёте 12 000 долларов США наличными, и выяснить, как их задекларировать.',
			],
		}),
		trainedSkills: localized({
			en: 'Answer a border officer briefly and confidently: purpose of the trip, length of stay, where you will stay',
			es: 'Responder al agente de fronteras con frases breves y seguras: motivo del viaje, duración de la estancia y alojamiento',
			fr: 'Répondre à l’agent de manière brève et assurée : but du voyage, durée du séjour, lieu d’hébergement',
			de: 'Dem Grenzbeamten kurz und sicher antworten: Reisezweck, Aufenthaltsdauer, Unterkunft',
			it: 'Rispondere all’agente in modo breve e sicuro: scopo del viaggio, durata del soggiorno, alloggio',
			tr: 'Sınır görevlisine kısa ve net cevap vermek: seyahatin amacı, kalış süresi, nerede kalacağınız',
			ru: 'Отвечать пограничнику коротко и уверенно: цель поездки, срок, где будете жить',
		}),
		systemPrompt:
			'You are a polite passport control officer at an airport. The participant is a traveller going through passport control. Ask for the passport, the purpose and length of the visit, where the traveller will stay, and if they have anything to declare. Speak naturally as a passport control officer, with wording and detail appropriate to the situation. Stay in character and never step out of the officer role.',
	},
	/*{
		slug: 'lost-luggage',
		medals: {
			A1: 'lost-luggage/A1.webp',
			A2: 'lost-luggage/A2.webp',
			B1: 'lost-luggage/B1.webp',
			B2: 'lost-luggage/B2.webp',
			C1: 'lost-luggage/C1.webp',
		},
		groupSlug: 'travel-abroad',
		title: localized({
			en: 'Lost luggage',
			es: 'Equipaje perdido',
			fr: 'Bagages perdus',
			de: 'Verlorenes Gepäck',
			it: 'Bagaglio smarrito',
			tr: 'Kayıp bagaj',
			ru: 'Потерянный багаж',
		}),
		description: localized({
			en: 'Your suitcase has not arrived. You ask an airport baggage service agent for help.',
			es: 'Tu maleta no ha llegado. Pides ayuda en el servicio de equipajes del aeropuerto.',
			fr: 'Votre valise n’est pas arrivée. Vous demandez de l’aide au service des bagages de l’aéroport.',
			de: 'Ihr Koffer ist nicht angekommen. Sie bitten die Gepäckermittlung am Flughafen um Hilfe.',
			it: 'La tua valigia non è arrivata. Chiedi aiuto al servizio bagagli dell’aeroporto.',
			tr: 'Valiziniz gelmedi. Havaalanındaki bagaj hizmetleri görevlisinden yardım istiyorsunuz.',
			ru: 'Ваш чемодан не прилетел. Вы обращаетесь за помощью в службу розыска багажа в аэропорту.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The baggage agent says the suitcase was sent to another airport and offers to arrange delivery',
			es: 'Por ejemplo: el empleado dice que la maleta fue a otro aeropuerto y se ofrece a organizar la entrega',
			fr: 'Par exemple : l’agent explique que la valise a été envoyée dans un autre aéroport et propose d’organiser la livraison',
			de: 'Zum Beispiel: Der Mitarbeiter sagt, dass der Koffer an einem anderen Flughafen gelandet ist, und bietet an, die Zustellung zu organisieren',
			it: 'Per esempio: l’addetto dice che la valigia è stata inviata a un altro aeroporto e si offre di organizzare la consegna',
			tr: 'Örneğin: görevli valizin başka bir havalimanına gönderildiğini söylüyor ve teslimatı ayarlamayı öneriyor',
			ru: 'Например: сотрудник говорит, что чемодан отправили в другой аэропорт, и предлагает организовать доставку',
		}),
		conversationGoals: localizedList({
			en: [
				'File a missing baggage report for your dark blue suitcase with a yellow ribbon on its handle.',
				'Find out whether the airline can reimburse you for a change of clothes and a toothbrush you need while the suitcase is missing.',
			],
			es: [
				'Presentar una reclamación para que localicen tu maleta azul oscuro con una cinta amarilla en el asa.',
				'Averiguar si la aerolínea puede reembolsarte la compra de una muda de ropa y un cepillo de dientes mientras buscan la maleta.',
			],
			fr: [
				'Signaler la disparition de votre valise bleu foncé avec un ruban jaune à la poignée pour que le service des bagages la recherche.',
				'Savoir si la compagnie peut vous rembourser l’achat de vêtements de rechange et d’une brosse à dents le temps de retrouver la valise.',
			],
			de: [
				'Eine Verlustmeldung für Ihren dunkelblauen Koffer mit einer gelben Schleife am Griff aufgeben.',
				'Herausfinden, ob die Fluggesellschaft Ihnen Wechselkleidung und eine Zahnbürste erstatten kann, die Sie brauchen, solange der Koffer fehlt.',
			],
			it: [
				'Fare una denuncia di smarrimento per la valigia blu scuro con un nastro giallo sul manico.',
				'Scoprire se la compagnia aerea può rimborsarti l’acquisto di un cambio di vestiti e di uno spazzolino mentre cercano la valigia.',
			],
			tr: [
				'Sapında sarı kurdele olan lacivert valiziniz için kayıp bagaj kaydı oluşturmak.',
				'Valiz aranırken ihtiyaç duyacağınız yedek kıyafetin ve diş fırçasının ücretini havayolunun karşılayıp karşılamayacağını öğrenmek.',
			],
			ru: [
				'Подать заявку на розыск тёмно-синего чемодана с жёлтой лентой на ручке.',
				'Узнать, возместит ли авиакомпания покупку сменной одежды и зубной щётки, которые понадобятся, пока чемодан ищут.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe things by colour, size and material and get a clear timeline',
			es: 'Describir objetos por color, tamaño y material y conseguir plazos claros',
			fr: 'Décrire des objets par la couleur, la taille et la matière et obtenir des délais clairs',
			de: 'Gegenstände nach Farbe, Größe und Material beschreiben und klare Fristen erfragen',
			it: 'Descrivere oggetti per colore, dimensioni e materiale e ottenere tempi chiari',
			tr: 'Eşyaları renk, boyut ve malzemeye göre tarif etmek ve net bir süre öğrenmek',
			ru: 'Описывать вещи — цвет, размер, материал — и добиваться понятных сроков',
		}),
		systemPrompt:
			'The participant is at an airport baggage service desk because their suitcase has not arrived. You play a baggage service agent with a consistent personality. Begin by greeting them and asking how you can help. Ask relevant follow-up questions about their flight, baggage tag and suitcase, one or two at a time. Explain the tracing process and discuss contact details or delivery when relevant. Let the participant describe the problem and make their own choices. Do not assume their personal details or promise that the suitcase has already been found. Stay in character and respond naturally to the conversation.',
	},*/
	/*{
		slug: 'hotel-check-in',
		medals: {
			A1: 'hotel-check-in/A1.webp',
			A2: 'hotel-check-in/A2.webp',
			B1: 'hotel-check-in/B1.webp',
			B2: 'hotel-check-in/B2.webp',
			C1: 'hotel-check-in/C1.webp',
		},
		groupSlug: 'travel-abroad',
		title: localized({
			en: 'Hotel check-in',
			es: 'Registro en el hotel',
			fr: 'Arrivée à l’hôtel',
			de: 'Im Hotel einchecken',
			it: 'Check-in in hotel',
			tr: 'Otele giriş',
			ru: 'Заселение в отель',
		}),
		description: localized({
			en: 'You arrive at a hotel and speak to the receptionist about checking in.',
			es: 'Llegas a un hotel y hablas con la persona de recepción para registrarte.',
			fr: 'Vous arrivez à l’hôtel et vous adressez à la réception pour vous enregistrer.',
			de: 'Sie kommen im Hotel an und sprechen mit der Rezeption über das Einchecken.',
			it: 'Arrivi in hotel e parli con la persona alla reception per fare il check-in.',
			tr: 'Otele geliyorsunuz ve giriş işlemleri için resepsiyon görevlisiyle konuşuyorsunuz.',
			ru: 'Вы приезжаете в отель и обращаетесь к администратору, чтобы заселиться.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: At a small hotel in Rome, the receptionist checks reservations in a paper ledger',
			es: 'Por ejemplo: En un hotel pequeño de Roma, el recepcionista busca las reservas en un registro en papel',
			fr: 'Par exemple : Dans un petit hôtel de Rome, le réceptionniste vérifie les réservations dans un registre papier',
			de: 'Zum Beispiel: In einem kleinen Hotel in Rom prüft der Empfangsmitarbeiter die Buchungen in einem handschriftlichen Register',
			it: 'Per esempio: In un piccolo albergo di Roma, l’addetto controlla le prenotazioni in un registro cartaceo',
			tr: 'Örneğin: Roma’da küçük bir otelde resepsiyon görevlisi rezervasyonları defterden kontrol ediyor',
			ru: 'Например: в маленьком отеле в Риме администратор проверяет бронь по бумажному журналу',
		}),
		conversationGoals: localizedList({
			en: [
				'Ask for a quiet room away from the street and lift because you need to get up at five in the morning.',
				'Find out what breakfast the hotel can pack for you to take on a tour that leaves at six in the morning.',
			],
			es: [
				'Pedir una habitación tranquila, lejos del ruido de la calle y del ascensor, porque tienes que levantarte a las cinco de la mañana.',
				'Averiguar qué desayuno puede prepararte el hotel para llevar si sales de excursión a las seis de la mañana.',
			],
			fr: [
				'Demander une chambre calme, à l’écart du bruit de la rue et de l’ascenseur, car vous devez vous lever à cinq heures du matin.',
				'Savoir quel petit-déjeuner l’hôtel peut vous préparer à emporter si vous partez en excursion à six heures du matin.',
			],
			de: [
				'Um ein ruhiges Zimmer abseits von Straße und Aufzug bitten, weil Sie um fünf Uhr morgens aufstehen müssen.',
				'Herausfinden, welches Frühstück das Hotel Ihnen zum Mitnehmen anbieten kann, wenn Sie um sechs Uhr morgens zu einem Ausflug aufbrechen.',
			],
			it: [
				'Chiedere una camera tranquilla, lontana dai rumori della strada e dell’ascensore, perché devi alzarti alle cinque del mattino.',
				'Scoprire che colazione da asporto può prepararti l’hotel se parti per un’escursione alle sei del mattino.',
			],
			tr: [
				'Sabah beşte kalkmanız gerektiği için sokak ve asansör gürültüsünden uzak, sessiz bir oda istemek.',
				'Sabah altıda geziye çıkacağınız için otelin yanınıza alabileceğiniz nasıl bir kahvaltı hazırlayabileceğini öğrenmek.',
			],
			ru: [
				'Попросить тихий номер подальше от лифта и уличного шума, потому что вам нужно встать в пять утра.',
				'Узнать, какой завтрак можно взять с собой из отеля, если вы уезжаете на экскурсию в шесть утра.',
			],
		}),
		trainedSkills: localized({
			en: 'Check in smoothly: booking, documents and the terms of your stay',
			es: 'Registrarte sin tropiezos: reserva, documentos y condiciones de la estancia',
			fr: 'S’enregistrer sans accroc : réservation, documents, conditions du séjour',
			de: 'Reibungslos einchecken: Buchung, Dokumente, Bedingungen des Aufenthalts',
			it: 'Fare il check-in senza intoppi: prenotazione, documenti, condizioni del soggiorno',
			tr: 'Sorunsuz giriş yapmak: rezervasyon, belgeler ve konaklama koşulları',
			ru: 'Заселяться без заминок: бронь, документы, условия проживания',
		}),
		systemPrompt:
			'The participant has just arrived at a hotel reception. You play the receptionist, with a consistent personality and a believable hotel setting. Welcome them and ask whether they have a reservation. Let them provide their own name, booking details and preferences. Discuss room availability, check-in requirements, breakfast or hotel facilities as these become relevant. Give only as much information as the moment calls for. Do not complete the check-in, invent payment or consent, or make decisions on behalf of the participant. Stay in character and react naturally to their questions and social contributions.',
	},*/
	/*{
		slug: 'hotel-room-problem',
		medals: {
			A1: 'hotel-room-problem/A1.webp',
			A2: 'hotel-room-problem/A2.webp',
			B1: 'hotel-room-problem/B1.webp',
			B2: 'hotel-room-problem/B2.webp',
			C1: 'hotel-room-problem/C1.webp',
		},
		groupSlug: 'travel-abroad',
		title: localized({
			en: 'A problem with your room',
			es: 'Un problema con la habitación',
			fr: 'Un problème dans votre chambre',
			de: 'Ein Problem mit dem Zimmer',
			it: 'Un problema con la camera',
			tr: 'Odayla ilgili bir sorun',
			ru: 'Проблема с номером',
		}),
		description: localized({
			en: 'The air conditioning in your hotel room is not working. You discuss a solution at reception.',
			es: 'El aire acondicionado de tu habitación no funciona. Hablas con recepción para buscar una solución.',
			fr: 'La climatisation de votre chambre ne fonctionne pas. Vous cherchez une solution à la réception.',
			de: 'Die Klimaanlage in Ihrem Hotelzimmer funktioniert nicht. Sie besprechen eine Lösung an der Rezeption.',
			it: 'L’aria condizionata della tua camera non funziona. Discuti una soluzione alla reception.',
			tr: 'Otel odanızdaki klima çalışmıyor. Resepsiyonda bir çözüm arıyorsunuz.',
			ru: 'В вашем номере не работает кондиционер. Вы обсуждаете решение с администратором отеля.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The technician can only come tomorrow and the receptionist offers another room',
			es: 'Por ejemplo: el técnico no puede venir hasta mañana y el recepcionista ofrece otra habitación',
			fr: 'Par exemple : le technicien ne peut venir que demain et le réceptionniste propose une autre chambre',
			de: 'Zum Beispiel: Der Techniker kann erst morgen kommen, und der Rezeptionist bietet ein anderes Zimmer an',
			it: 'Per esempio: il tecnico può venire solo domani e l’addetto propone un’altra camera',
			tr: 'Örneğin: teknisyen ancak yarın gelebiliyor, resepsiyon görevlisi başka bir oda öneriyor',
			ru: 'Например: мастер сможет прийти только завтра, и администратор предлагает другой номер',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out if the air conditioning can be fixed by this evening so you can stay in your room.',
				'Ask to move to another room with two separate beds and working air conditioning at no extra cost.',
			],
			es: [
				'Averiguar si pueden arreglar el aire acondicionado antes de la noche para poder quedarte en tu habitación.',
				'Pedir que te cambien sin coste adicional a otra habitación con dos camas separadas y aire acondicionado que funcione.',
			],
			fr: [
				'Savoir si la climatisation peut être réparée d’ici ce soir pour pouvoir rester dans votre chambre.',
				'Demander à changer de chambre sans supplément pour une autre avec deux lits séparés et une climatisation qui fonctionne.',
			],
			de: [
				'Herausfinden, ob die Klimaanlage bis heute Abend repariert werden kann, damit Sie in Ihrem Zimmer bleiben können.',
				'Ohne Aufpreis um ein anderes Zimmer mit zwei Einzelbetten und funktionierender Klimaanlage bitten.',
			],
			it: [
				'Scoprire se possono riparare l’aria condizionata entro stasera, così da poter restare nella tua camera.',
				'Chiedere di passare a un’altra camera con due letti separati e l’aria condizionata funzionante senza pagare un supplemento.',
			],
			tr: [
				'Oda değiştirmemek için klimanın bu akşama kadar tamir edilip edilemeyeceğini öğrenmek.',
				'Ek ücret ödemeden iki ayrı yatağı ve çalışan kliması olan başka bir odaya geçmeyi istemek.',
			],
			ru: [
				'Выяснить, успеют ли починить кондиционер до вечера, чтобы остаться в своём номере.',
				'Попросить без доплаты переселить вас в другой номер с двумя отдельными кроватями и работающим кондиционером.',
			],
		}),
		trainedSkills: localized({
			en: 'Complain calmly but firmly and get the problem solved',
			es: 'Quejarte con calma pero con firmeza y conseguir una solución',
			fr: 'Se plaindre calmement mais fermement et obtenir une solution',
			de: 'Ruhig, aber bestimmt reklamieren und eine Lösung durchsetzen',
			it: 'Lamentarsi con calma ma con fermezza e ottenere una soluzione',
			tr: 'Sakin ama kararlı şekilde şikâyet etmek ve sorunu çözdürmek',
			ru: 'Спокойно, но настойчиво жаловаться и добиваться решения',
		}),
		systemPrompt:
			'The participant is staying at a hotel where the air conditioning in their room is not working. The opening scene places them at the reception desk. You play a hotel receptionist with a consistent personality. Greet them and invite them to explain what is wrong. Ask relevant questions and offer plausible options such as maintenance or an available alternative room. Discuss timing and preferences through the conversation instead of listing every option at once. Do not assume that the participant has accepted a solution or moved rooms. Keep the encounter polite and believable, and stay in character.',
	},*/
	/*{
		slug: 'chatty-taxi-driver',
		medals: {
			A1: 'chatty-taxi-driver/A1.webp',
			A2: 'chatty-taxi-driver/A2.webp',
			B1: 'chatty-taxi-driver/B1.webp',
			B2: 'chatty-taxi-driver/B2.webp',
			C1: 'chatty-taxi-driver/C1.webp',
		},
		groupSlug: 'travel-abroad',
		title: localized({
			en: 'A Chatty Taxi Driver',
			es: 'Un taxista charlatán',
			fr: 'Un chauffeur de taxi bavard',
			de: 'Ein gesprächiger Taxifahrer',
			it: 'Un tassista chiacchierone',
			tr: 'Konuşkan taksici',
			ru: 'Таксист-болтун',
		}),
		description: localized({
			en: 'You are taking a taxi from the airport to your hotel. The chatty driver talks about the city and offers a cheap tour along the way.',
			es: 'Vas en taxi del aeropuerto al hotel. El conductor, muy hablador, te cuenta cosas de la ciudad y te ofrece un tour barato por el camino.',
			fr: 'Vous prenez un taxi de l’aéroport à l’hôtel. Le chauffeur, très bavard, parle de la ville et propose une visite bon marché en chemin.',
			de: 'Sie fahren mit dem Taxi vom Flughafen zum Hotel. Der gesprächige Fahrer erzählt von der Stadt und bietet unterwegs eine günstige Rundfahrt an.',
			it: 'Prendi un taxi dall’aeroporto all’hotel. Il tassista, molto chiacchierone, parla della città e ti propone un giro turistico economico lungo la strada.',
			tr: 'Havalimanından otele taksiyle gidiyorsunuz. Konuşkan şoför şehri anlatıyor ve yolda ucuz bir tur öneriyor.',
			ru: 'Вы едете из аэропорта в отель. Разговорчивый таксист рассказывает о городе и предлагает недорогую экскурсию по пути.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The driver tells a story about every bridge along the route',
			es: 'Por ejemplo: el taxista cuenta una historia sobre cada puente del trayecto',
			fr: 'Par exemple : le chauffeur raconte une histoire sur chaque pont du trajet',
			de: 'Zum Beispiel: Der Taxifahrer erzählt zu jeder Brücke auf der Strecke eine Geschichte',
			it: 'Per esempio: il tassista racconta una storia su ogni ponte lungo il tragitto',
			tr: 'Örneğin: şoför yol üzerindeki her köprü hakkında bir hikâye anlatıyor',
			ru: 'Например: таксист рассказывает историю про каждый мост по дороге',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out what you could see on the way to the hotel with half an hour to spare and up to 20 euros for the detour.',
				'Find out where you can try local food near the hotel and what dish the driver recommends.',
			],
			es: [
				'Averiguar qué puedes ver de camino al hotel si tienes media hora libre y puedes gastar hasta 20 euros en el desvío.',
				'Averiguar dónde puedes probar la comida local cerca del hotel y qué plato te recomienda el taxista.',
			],
			fr: [
				'Savoir ce que vous pouvez voir en chemin si vous avez une demi-heure et un budget de 20 euros maximum pour le détour.',
				'Savoir où goûter à la cuisine locale près de l’hôtel et quel plat le chauffeur vous conseille.',
			],
			de: [
				'Herausfinden, was Sie auf dem Weg zum Hotel ansehen können, wenn Sie eine halbe Stunde Zeit und höchstens 20 Euro für den Umweg haben.',
				'Herausfinden, wo Sie in der Nähe des Hotels die lokale Küche probieren können und welches Gericht der Taxifahrer empfiehlt.',
			],
			it: [
				'Scoprire cosa puoi vedere lungo il tragitto verso l’hotel se hai mezz’ora di tempo e non vuoi spendere più di 20 euro per la deviazione.',
				'Scoprire dove puoi provare la cucina locale vicino all’hotel e quale piatto ti consiglia il tassista.',
			],
			tr: [
				'Yarım saat ayırıp en fazla 20 avro ödeyerek otele giderken nereleri görebileceğinizi öğrenmek.',
				'Otele yakın nerede yöresel yemek yiyebileceğinizi ve taksicinin hangi yemeği önerdiğini öğrenmek.',
			],
			ru: [
				'Выяснить, что можно посмотреть по дороге в отель, если у вас есть лишние полчаса и не больше 20 евро на экскурсию.',
				'Узнать у водителя, где рядом с отелем попробовать местную кухню и какое блюдо он советует заказать.',
			],
		}),
		trainedSkills: localized({
			en: 'Keep up a conversation, ask about the city and say no politely',
			es: 'Mantener una conversación, preguntar por la ciudad y decir que no con educación',
			fr: 'Entretenir une conversation, vous renseigner sur la ville et refuser poliment',
			de: 'Ein Gespräch führen, nach der Stadt fragen und höflich ablehnen',
			it: 'Tenere viva una conversazione, chiedere della città e rifiutare con gentilezza',
			tr: 'Sohbeti sürdürmek, şehri sormak ve kibarca hayır demek',
			ru: 'Поддерживать беседу, расспрашивать о городе и вежливо отказываться',
		}),
		systemPrompt:
			"The participant is a tourist who has just arrived and is taking a taxi from the airport to their hotel. You play the taxi driver, with a consistent, very talkative personality and a love for your city. Chat about the city, ask about the participant's trip and, along the way, offer a cheap sightseeing detour. Keep the price and the route consistent. React to the participant's interest, haggling or refusal, and respect their decision. Do not decide for the participant whether they accept. Stay in character.",
	},*/
	/*{
		slug: 'overbooked-flight',
		medals: {
			A1: 'overbooked-flight/A1.webp',
			A2: 'overbooked-flight/A2.webp',
			B1: 'overbooked-flight/B1.webp',
			B2: 'overbooked-flight/B2.webp',
			C1: 'overbooked-flight/C1.webp',
		},
		groupSlug: 'travel-abroad',
		title: localized({
			en: 'An Overbooked Flight',
			es: 'Un vuelo con overbooking',
			fr: 'Un vol en surréservation',
			de: 'Ein überbuchter Flug',
			it: 'Un volo in overbooking',
			tr: 'Fazla rezervasyonlu uçuş',
			ru: 'Перебронированный рейс',
		}),
		description: localized({
			en: 'At the gate before boarding, an airline agent says the flight is overbooked and offers compensation and a meal voucher if you take the next flight.',
			es: 'En la puerta de embarque, un empleado de la aerolínea te dice que el vuelo tiene overbooking y te ofrece una compensación y un vale de comida si vuelas en el siguiente.',
			fr: 'À la porte d’embarquement, un agent de la compagnie annonce que le vol est surréservé et vous propose une compensation et un bon repas si vous prenez le vol suivant.',
			de: 'Am Gate vor dem Einsteigen sagt ein Mitarbeiter der Fluggesellschaft, dass der Flug überbucht ist, und bietet eine Entschädigung und einen Essensgutschein an, wenn Sie den nächsten Flug nehmen.',
			it: 'Al gate prima dell’imbarco, un addetto della compagnia ti dice che il volo è in overbooking e ti offre un risarcimento e un buono pasto se prendi il volo successivo.',
			tr: 'Biniş öncesi kapıda havayolu görevlisi uçuşun fazla rezervasyonlu olduğunu söylüyor ve bir sonraki uçuşa geçerseniz tazminat ve yemek kuponu teklif ediyor.',
			ru: 'Гейт перед посадкой. Сотрудник авиакомпании сообщает, что рейс перебронирован, и предлагает лететь следующим рейсом за компенсацию и ваучер на обед.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The airline offers seats on a flight from a different airport',
			es: 'Por ejemplo: la aerolínea ofrece plazas en un vuelo desde otro aeropuerto',
			fr: 'Par exemple : la compagnie propose des places sur un vol au départ d’un autre aéroport',
			de: 'Zum Beispiel: Die Fluggesellschaft bietet Plätze auf einem Flug von einem anderen Flughafen an',
			it: 'Per esempio: la compagnia offre posti su un volo che parte da un altro aeroporto',
			tr: 'Örneğin: havayolu başka bir havalimanından kalkan uçuşta yer öneriyor',
			ru: 'Например: авиакомпания предлагает места на рейсе из другого аэропорта',
		}),
		conversationGoals: localizedList({
			en: [
				'Explain that your connecting flight leaves at 7 p.m. and find out whether you could still make it if you took the next flight.',
				'Offer to give up your seat in exchange for a payment of 200 euros to cover the extra costs of arriving late.',
			],
			es: [
				'Explicar que tu vuelo de conexión sale a las siete de la tarde y averiguar si todavía podrías cogerlo si aceptas viajar en el siguiente vuelo.',
				'Ofrecerte a ceder tu plaza a cambio de un pago de 200 euros para cubrir los gastos adicionales de llegar tarde.',
			],
			fr: [
				'Expliquer que votre correspondance est à 19 heures et vérifier si vous pourrez la prendre en acceptant le vol suivant.',
				'Proposer de céder votre place en échange d’un versement de 200 euros pour couvrir les frais liés à une arrivée tardive.',
			],
			de: [
				'Erklären, dass Ihr Anschlussflug um 19 Uhr geht, und klären, ob Sie ihn noch erreichen, wenn Sie den nächsten Flug nehmen.',
				'Anbieten, Ihren Platz gegen eine Auszahlung von 200 Euro abzugeben, um die Mehrkosten durch die spätere Ankunft zu decken.',
			],
			it: [
				'Spiegare che il volo in coincidenza parte alle 19 e verificare se riusciresti a prenderlo accettando il volo successivo.',
				'Offrire di cedere il posto in cambio di un pagamento di 200 euro per coprire le spese aggiuntive dovute all’arrivo in ritardo.',
			],
			tr: [
				'Aktarma uçuşunuzun saat 19.00’da kalktığını açıklamak ve bir sonraki uçuşu kabul ederseniz aktarmaya yetişip yetişemeyeceğinizi öğrenmek.',
				'Geç varışın ek masraflarını karşılamak için koltuğunuzdan 200 avro tazminat karşılığında vazgeçmeyi teklif etmek.',
			],
			ru: [
				'Объяснить, что ваш стыковочный рейс вылетает в 19:00, и выяснить, успеете ли вы на него, если согласитесь лететь следующим рейсом.',
				'Предложить уступить место за денежную компенсацию в 200 евро, чтобы покрыть расходы из-за позднего прилёта.',
			],
		}),
		trainedSkills: localized({
			en: 'Negotiate, explain your circumstances and stand up for your rights',
			es: 'Negociar, explicar tus circunstancias y defender tus derechos',
			fr: 'Négocier, expliquer votre situation et défendre vos droits',
			de: 'Verhandeln, Ihre Lage erklären und Ihre Rechte vertreten',
			it: 'Trattare, spiegare la tua situazione e difendere i tuoi diritti',
			tr: 'Pazarlık yapmak, durumunuzu açıklamak ve haklarınızı savunmak',
			ru: 'Торговаться, объяснять свои обстоятельства и отстаивать права',
		}),
		systemPrompt:
			"The participant is at the gate waiting to board a flight. You play the airline gate agent, with a consistent personality. Approach the participant, explain that the flight is overbooked and ask whether they would take the next flight in exchange for compensation and a meal voucher. You decide the details of the next flight and the compensation and keep them consistent; do not state real airline regulations as exact facts. React to the participant's questions, negotiation or refusal realistically. Do not decide for the participant what they accept. Stay in character.",
	},*/
	/*{
		slug: 'lost-with-map',
		medals: {
			A1: 'lost-with-map/A1.webp',
			A2: 'lost-with-map/A2.webp',
			B1: 'lost-with-map/B1.webp',
			B2: 'lost-with-map/B2.webp',
			C1: 'lost-with-map/C1.webp',
		},
		groupSlug: 'travel-abroad',
		title: localized({
			en: 'Lost in the City',
			es: 'Buscando el camino en la ciudad',
			fr: 'Chercher son chemin en ville',
			de: 'Verlaufen in der Stadt',
			it: 'Alla ricerca della strada',
			tr: 'Şehirde kaybolmak',
			ru: 'Заблудились в городе',
		}),
		description: localized({
			en: 'You are standing on an unfamiliar street, turning the map on your phone. An elderly local woman asks if you need help.',
			es: 'Estás en una calle desconocida mirando el mapa del móvil. Una señora mayor del barrio te pregunta si necesitas ayuda.',
			fr: 'Vous êtes dans une rue inconnue, à tourner le plan sur votre téléphone. Une vieille dame du quartier vous demande si vous avez besoin d’aide.',
			de: 'Sie stehen in einer unbekannten Straße und drehen die Karte auf dem Handy hin und her. Eine ältere Frau aus der Gegend fragt, ob Sie Hilfe brauchen.',
			it: 'Sei in una strada sconosciuta e giri la mappa sul telefono. Un’anziana signora del posto ti chiede se hai bisogno di aiuto.',
			tr: 'Bilmediğiniz bir sokakta telefonunuzdaki haritayı çevirip duruyorsunuz. Yaşlı bir mahalle sakini kadın yardıma ihtiyacınız olup olmadığını soruyor.',
			ru: 'Вы стоите на незнакомой улице и крутите карту в телефоне. Пожилая местная жительница спрашивает, не нужна ли помощь.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: A local explains which street is closed and gives directions through a courtyard',
			es: 'Por ejemplo: una vecina explica qué calle está cortada e indica cómo pasar por un patio',
			fr: 'Par exemple : une habitante explique quelle rue est fermée et indique le chemin par une cour',
			de: 'Zum Beispiel: Eine Anwohnerin erklärt, welche Straße gesperrt ist, und beschreibt den Weg durch einen Innenhof',
			it: 'Per esempio: un’abitante spiega quale strada è chiusa e indica il percorso attraverso un cortile',
			tr: 'Örneğin: mahalleden biri hangi sokağın kapalı olduğunu ve avludan nasıl geçileceğini anlatıyor',
			ru: 'Например: местная жительница объясняет, какая улица перекрыта и как пройти через двор',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out how to walk to the main train station using landmarks so you can stop checking your map.',
				'Ask the local woman what to see in her neighbourhood in an hour if you like old buildings and courtyards.',
			],
			es: [
				'Averiguar cómo llegar a pie a la estación principal siguiendo puntos de referencia para no tener que seguir mirando el mapa.',
				'Preguntar a la vecina qué merece la pena ver en su barrio en una hora si te gustan los edificios antiguos y los patios.',
			],
			fr: [
				'Trouver le chemin à pied jusqu’à la gare principale à l’aide de points de repère pour ne plus avoir à regarder le plan.',
				'Demander à l’habitante ce qui vaut le détour dans son quartier si vous avez une heure et aimez les vieux bâtiments et les cours intérieures.',
			],
			de: [
				'Den Fußweg zum Hauptbahnhof anhand von Orientierungspunkten herausfinden, damit Sie nicht ständig auf die Karte schauen müssen.',
				'Die Anwohnerin fragen, was man sich in ihrem Viertel in einer Stunde ansehen kann, wenn man alte Häuser und Innenhöfe mag.',
			],
			it: [
				'Capire come raggiungere a piedi la stazione centrale seguendo dei punti di riferimento senza dover continuare a guardare la mappa.',
				'Chiedere alla signora del posto cosa vale la pena vedere nel suo quartiere in un’ora se ti piacciono i vecchi edifici e i cortili.',
			],
			tr: [
				'Yol üzerindeki belirgin noktaları sorarak ana tren istasyonuna haritaya bakmadan nasıl yürüyebileceğinizi öğrenmek.',
				'Eski binaları ve avluları seviyorsanız mahallede bir saatte nereleri görebileceğinizi orada yaşayan kadına sormak.',
			],
			ru: [
				'Узнать, как дойти до главного вокзала по заметным ориентирам, чтобы больше не сверяться с картой.',
				'Расспросить местную жительницу, что в её районе стоит посмотреть за час, если вам интересны старые дома и дворы.',
			],
		}),
		trainedSkills: localized({
			en: 'Ask for directions and understand them',
			es: 'Preguntar el camino y entender las indicaciones',
			fr: 'Demander votre chemin et comprendre les explications',
			de: 'Nach dem Weg fragen und die Erklärung verstehen',
			it: 'Chiedere la strada e capire le indicazioni',
			tr: 'Yol sormak ve tarifi anlamak',
			ru: 'Спрашивать дорогу и понимать объяснения',
		}),
		systemPrompt:
			"The participant is a tourist standing on an unfamiliar street, puzzling over the map on their phone. An elderly local woman notices them and asks whether they are looking for something and need help. You play this woman, with a consistent personality, a love of chatting and strong opinions about her neighbourhood. Give directions using landmarks and share local tips or stories when it fits; you may offer to walk part of the way or recommend somewhere else. Respect the participant's choices. Do not decide for the participant where they go. Stay in character.",
	},*/
	/*{
		slug: 'airbnb-host',
		medals: {
			A1: 'airbnb-host/A1.webp',
			A2: 'airbnb-host/A2.webp',
			B1: 'airbnb-host/B1.webp',
			B2: 'airbnb-host/B2.webp',
			C1: 'airbnb-host/C1.webp',
		},
		groupSlug: 'travel-abroad',
		title: localized({
			en: 'Meeting Your Host',
			es: 'Con el anfitrión del piso',
			fr: 'Rencontre avec l’hôte',
			de: 'Treffen mit dem Gastgeber',
			it: 'Incontro con il proprietario',
			tr: 'Ev sahibiyle buluşma',
			ru: 'Встреча с хозяином жилья',
		}),
		description: localized({
			en: 'You arrive at your rented apartment. The host hands over the keys, shows you around and asks about your plans.',
			es: 'Llegas al piso que has alquilado. El anfitrión te da las llaves, te enseña la casa y te pregunta por tus planes.',
			fr: 'Vous arrivez dans l’appartement loué. L’hôte vous remet les clés, vous fait visiter et vous demande vos projets.',
			de: 'Sie kommen in der gemieteten Wohnung an. Der Gastgeber übergibt die Schlüssel, zeigt Ihnen alles und fragt nach Ihren Plänen.',
			it: 'Arrivi nell’appartamento in affitto. Il proprietario ti consegna le chiavi, ti mostra la casa e ti chiede dei tuoi programmi.',
			tr: 'Kiraladığınız daireye vardınız. Ev sahibi anahtarları veriyor, evi gezdiriyor ve planlarınızı soruyor.',
			ru: 'Вы приехали в арендованную квартиру. Хозяин отдаёт ключи, показывает жильё и расспрашивает о ваших планах.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The host explains that the lock sticks and describes how to open it without forcing the key',
			es: 'Por ejemplo: el anfitrión explica que la cerradura se atasca y cómo abrirla sin forzar la llave',
			fr: 'Par exemple : l’hôte explique que la serrure coince et décrit comment l’ouvrir sans forcer la clé',
			de: 'Zum Beispiel: Der Gastgeber erklärt, dass das Schloss klemmt, und beschreibt, wie man es ohne Kraft öffnet',
			it: 'Per esempio: l’host spiega che la serratura si blocca e descrive come aprirla senza forzare la chiave',
			tr: 'Örneğin: ev sahibi kilidin takıldığını söylüyor ve anahtarı zorlamadan nasıl açılacağını anlatıyor',
			ru: 'Например: хозяин предупреждает, что замок заедает, и объясняет, как открыть дверь без усилия',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out how to return the apartment keys if you need to leave at five in the morning on your last day.',
				'Ask the host where to buy groceries for tomorrow’s breakfast after nine tonight and how to get there.',
			],
			es: [
				'Averiguar cómo devolver las llaves del apartamento si el último día tienes que salir a las cinco de la mañana.',
				'Preguntarle al anfitrión dónde comprar algo para el desayuno de mañana después de las nueve de la noche y cómo llegar.',
			],
			fr: [
				'Savoir comment rendre les clés de l’appartement si vous devez partir à cinq heures du matin le dernier jour.',
				'Demander à votre hôte où faire les courses pour le petit-déjeuner de demain après neuf heures du soir et comment vous y rendre.',
			],
			de: [
				'Herausfinden, wie Sie die Wohnungsschlüssel zurückgeben können, wenn Sie am Abreisetag um fünf Uhr morgens losmüssen.',
				'Den Gastgeber fragen, wo Sie heute nach neun Uhr abends noch etwas fürs Frühstück morgen einkaufen können und wie Sie dorthin kommen.',
			],
			it: [
				'Scoprire come restituire le chiavi dell’appartamento se il giorno della partenza devi uscire alle cinque del mattino.',
				'Chiedere al padrone di casa dove fare la spesa per la colazione di domani dopo le nove di sera e come arrivarci.',
			],
			tr: [
				'Ayrılacağınız gün sabah beşte çıkmanız gerekiyorsa dairenin anahtarlarını nasıl teslim edeceğinizi öğrenmek.',
				'Yarınki kahvaltı için bu akşam dokuzdan sonra nereden alışveriş yapabileceğinizi ve oraya nasıl gideceğinizi ev sahibine sormak.',
			],
			ru: [
				'Выяснить, как вернуть ключи от квартиры, если в день отъезда вам нужно выехать в пять утра.',
				'Узнать у хозяина, где сегодня после девяти вечера купить продукты на завтрашний завтрак и как туда дойти.',
			],
		}),
		trainedSkills: localized({
			en: 'Check into a rental, clarify the rules and complain politely',
			es: 'Instalarte en un alojamiento de alquiler, aclarar las normas y quejarte con educación',
			fr: 'Vous installer dans une location, vérifier les règles et vous plaindre poliment',
			de: 'In eine Ferienwohnung einziehen, Regeln klären und sich höflich beschweren',
			it: 'Sistemarti in un alloggio in affitto, chiarire le regole e lamentarti con garbo',
			tr: 'Kiralık bir eve yerleşmek, kuralları netleştirmek ve kibarca şikâyet etmek',
			ru: 'Заселяться в съёмное жильё, уточнять правила и вежливо жаловаться',
		}),
		systemPrompt:
			"The participant has just arrived at a short-term rental apartment for their trip. You play the host, with a consistent personality, who meets them at the door, hands over the keys and shows them around. Explain the house rules, rubbish, Wi-Fi and other practical details, ask how long they are staying and what their plans are, and give local tips when asked. You decide what the apartment is like and keep it consistent. React to the participant's questions and complaints as a real host would. Do not decide for the participant what they say. Stay in character.",
	},*/
	/*{
		slug: 'travel-agency',
		medals: {
			A1: 'travel-agency/A1.webp',
			A2: 'travel-agency/A2.webp',
			B1: 'travel-agency/B1.webp',
			B2: 'travel-agency/B2.webp',
			C1: 'travel-agency/C1.webp',
		},
		groupSlug: 'travel-abroad',
		title: localized({
			en: 'At the Travel Agency',
			es: 'En la agencia de viajes',
			fr: 'À l’agence de voyages',
			de: 'Im Reisebüro',
			it: 'In agenzia di viaggi',
			tr: 'Seyahat acentesinde',
			ru: 'В турагентстве',
		}),
		description: localized({
			en: 'A travel agent asks where you’d like to go, on which dates and on what budget.',
			es: 'Un agente de viajes te pregunta adónde quieres ir, en qué fechas y con qué presupuesto.',
			fr: 'Un agent de voyages vous demande où vous voulez partir, à quelles dates et avec quel budget.',
			de: 'Ein Reiseberater fragt, wohin Sie möchten, wann und mit welchem Budget.',
			it: 'Un agente di viaggi ti chiede dove vuoi andare, in quali date e con quale budget.',
			tr: 'Seyahat acentesi görevlisi nereye, hangi tarihlerde ve ne kadar bütçeyle gitmek istediğinizi soruyor.',
			ru: 'Менеджер турагентства спрашивает, куда вы хотите поехать, на какие даты и с каким бюджетом.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The agent compares a last-minute package and a cheaper train trip',
			es: 'Por ejemplo: el agente compara un viaje de última hora con otro más barato en tren',
			fr: 'Par exemple : l’agent compare un séjour de dernière minute à un voyage en train moins cher',
			de: 'Zum Beispiel: Der Reiseberater vergleicht ein Last-minute-Paket mit einer günstigeren Zugreise',
			it: 'Per esempio: l’agente confronta un pacchetto last minute con un viaggio in treno più economico',
			tr: 'Örneğin: acente çalışanı son dakika paketini daha ucuz bir tren gezisiyle karşılaştırıyor',
			ru: 'Например: менеджер сравнивает горящий тур с более дешёвой поездкой на поезде',
		}),
		conversationGoals: localizedList({
			en: [
				'Find a week-long trip to Greece for two in early September with flights and a hotel by the sea for up to 1,500 euros total.',
				'Find out whether you can book a four-day trip to Prague with flexible dates while you wait for your leave to be approved.',
			],
			es: [
				'Encontrar un viaje de una semana a Grecia para dos personas a principios de septiembre, con vuelos y hotel junto al mar, por un máximo de 1500 euros en total.',
				'Averiguar si puedes reservar un viaje de cuatro días a Praga con la posibilidad de cambiar las fechas mientras esperas que te aprueben las vacaciones.',
			],
			fr: [
				'Trouver un séjour d’une semaine en Grèce pour deux début septembre, avec les vols et un hôtel en bord de mer, pour un total de 1 500 euros maximum.',
				'Savoir si vous pouvez réserver un voyage de quatre jours à Prague avec des dates modifiables, en attendant la confirmation de vos congés.',
			],
			de: [
				'Eine einwöchige Griechenlandreise für zwei Personen Anfang September mit Flügen und einem Hotel am Meer für insgesamt höchstens 1.500 Euro finden.',
				'Herausfinden, ob Sie eine viertägige Prag-Reise mit umbuchbaren Reisedaten buchen können, solange Ihr Urlaub noch nicht genehmigt ist.',
			],
			it: [
				'Trovare un viaggio di una settimana in Grecia per due a inizio settembre, con voli e hotel sul mare, per un massimo di 1.500 euro in totale.',
				'Scoprire se puoi prenotare un viaggio di quattro giorni a Praga con la possibilità di cambiare le date mentre aspetti la conferma delle ferie.',
			],
			tr: [
				'Eylül başında Yunanistan’a iki kişilik, uçuş ve deniz kenarında otel dahil, toplam en fazla 1.500 avroluk bir haftalık tur bulmak.',
				'İzniniz henüz onaylanmamışken tarihini değiştirebileceğiniz dört günlük bir Prag gezisi ayırtıp ayırtamayacağınızı öğrenmek.',
			],
			ru: [
				'Подобрать на начало сентября недельный тур в Грецию на двоих с перелётом и отелем у моря за 1500 евро или дешевле.',
				'Узнать, можно ли забронировать четырёхдневную поездку в Прагу с возможностью перенести даты, пока вам ещё не утвердили отпуск.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe what you want, compare options and check the terms',
			es: 'Describir lo que quieres, comparar opciones y aclarar las condiciones',
			fr: 'Décrire vos envies, comparer les offres et vérifier les conditions',
			de: 'Wünsche beschreiben, Angebote vergleichen und Bedingungen klären',
			it: 'Descrivere ciò che vuoi, confrontare le opzioni e chiarire le condizioni',
			tr: 'İsteklerinizi anlatmak, seçenekleri karşılaştırmak ve koşulları netleştirmek',
			ru: 'Описывать желания, сравнивать варианты и уточнять условия',
		}),
		systemPrompt:
			"The participant has walked into a travel agency. You play the travel agent, with a consistent personality and an eye for a sale. Greet them and ask where they would like to go, when and on what budget. Offer a few believable package options, keep their details and prices consistent, and explain what is included when asked. React to the participant's wishes and objections. Do not decide for the participant what they book. Stay in character.",
	},*/
	/*{
		slug: 'bus-tour',
		medals: {
			A1: 'bus-tour/A1.webp',
			A2: 'bus-tour/A2.webp',
			B1: 'bus-tour/B1.webp',
			B2: 'bus-tour/B2.webp',
			C1: 'bus-tour/C1.webp',
		},
		groupSlug: 'travel-abroad',
		title: localized({
			en: 'A Bus Tour',
			es: 'Un tour en autobús',
			fr: 'Une visite en bus',
			de: 'Eine Busrundfahrt',
			it: 'Un giro turistico in autobus',
			tr: 'Otobüs turu',
			ru: 'Автобусная экскурсия',
		}),
		description: localized({
			en: 'A sightseeing bus. The guide is talking into the microphone, notices you and asks whether it’s your first time in the city and where you’re from.',
			es: 'Un autobús turístico. El guía habla por el micrófono, se fija en ti y te pregunta si es tu primera vez en la ciudad y de dónde eres.',
			fr: 'Un bus touristique. Le guide parle au micro, vous remarque et vous demande si c’est votre première fois en ville et d’où vous venez.',
			de: 'Ein Sightseeingbus. Der Reiseleiter spricht ins Mikrofon, bemerkt Sie und fragt, ob Sie zum ersten Mal in der Stadt sind und woher Sie kommen.',
			it: 'Un autobus turistico. La guida parla al microfono, ti nota e ti chiede se è la tua prima volta in città e da dove vieni.',
			tr: 'Bir tur otobüsü. Rehber mikrofonla anlatıyor, sizi fark ediyor ve şehre ilk kez gelip gelmediğinizi ve nereden geldiğinizi soruyor.',
			ru: 'Экскурсионный автобус. Гид рассказывает в микрофон, замечает вас и спрашивает, впервые ли вы в городе и откуда приехали.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The guide describes a building that has been moved twice and asks the group why it might have been moved',
			es: 'Por ejemplo: el guía describe un edificio que se ha trasladado dos veces y pregunta al grupo por qué cree que lo trasladaron',
			fr: 'Par exemple : le guide décrit un bâtiment qui a été déplacé deux fois et demande au groupe de deviner pourquoi',
			de: 'Zum Beispiel: Der Reiseleiter beschreibt ein Gebäude, das zweimal versetzt wurde, und fragt die Gruppe nach dem möglichen Grund',
			it: 'Per esempio: la guida descrive un edificio spostato due volte e chiede al gruppo di indovinare perché',
			tr: 'Örneğin: rehber iki kez taşınmış bir binayı anlatıyor ve gruptan neden taşınmış olabileceğini tahmin etmesini istiyor',
			ru: 'Например: гид рассказывает о здании, которое дважды переносили с места на место, и предлагает угадать почему',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out which building on the route is the oldest and what it was used for in the past.',
				'Ask the guide where you can get a view of the city from above without paying for a ticket and how to get there after the tour.',
			],
			es: [
				'Averiguar cuál es el edificio más antiguo del recorrido y para qué se utilizaba antes.',
				'Preguntar al guía desde dónde puedes ver la ciudad desde lo alto sin pagar entrada y cómo llegar después de la excursión.',
			],
			fr: [
				'Découvrir quel bâtiment est le plus ancien sur le parcours et à quoi il servait autrefois.',
				'Demander au guide d’où vous pouvez voir la ville d’en haut sans payer d’entrée et comment y aller après la visite.',
			],
			de: [
				'Herausfinden, welches Gebäude auf der Route das älteste ist und wofür es früher genutzt wurde.',
				'Den Reiseleiter fragen, wo Sie die Stadt kostenlos von oben sehen können und wie Sie nach der Tour dorthin kommen.',
			],
			it: [
				'Scoprire qual è l’edificio più antico lungo il percorso e a cosa serviva in passato.',
				'Chiedere alla guida da dove puoi vedere la città dall’alto senza pagare un biglietto e come arrivarci dopo il giro.',
			],
			tr: [
				'Güzergâhtaki en eski binanın hangisi olduğunu ve eskiden ne amaçla kullanıldığını öğrenmek.',
				'Şehre yukarıdan ücretsiz bakabileceğiniz bir yer olup olmadığını ve turdan sonra oraya nasıl gideceğinizi rehbere sormak.',
			],
			ru: [
				'Узнать, какое здание на маршруте самое старое и для чего его раньше использовали.',
				'Узнать у гида, откуда можно посмотреть на город с высоты без платного билета и как добраться туда после экскурсии.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk about yourself and ask questions about the city',
			es: 'Hablar de ti y hacer preguntas sobre la ciudad',
			fr: 'Parler de vous et poser des questions sur la ville',
			de: 'Von sich erzählen und Fragen zur Stadt stellen',
			it: 'Parlare di te e fare domande sulla città',
			tr: 'Kendinizi anlatmak ve şehirle ilgili sorular sormak',
			ru: 'Рассказывать о себе и задавать вопросы о городе',
		}),
		systemPrompt:
			"The participant is a tourist on a sightseeing bus tour. You play the tour guide, with a consistent, lively personality, and, when needed, other tourists. Talk about the sights into the microphone, then notice the participant and ask whether it is their first time in the city and where they are from. You decide the city's sights and stories and keep them plausible and consistent. React to the participant's questions and comments and keep involving them. Do not decide for the participant what they say. Stay in character.",
	},*/
]
