import { AiDialogueScenarioSeedData } from '../common'

export const healthEmergencyScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'pharmacy-symptoms',
		medals: {
			A1: 'pharmacy-symptoms/A1.webp',
			A2: 'pharmacy-symptoms/A2.webp',
			B1: 'pharmacy-symptoms/B1.webp',
			B2: 'pharmacy-symptoms/B2.webp',
			C1: 'pharmacy-symptoms/C1.webp',
		},
		groupSlug: 'health-emergency',
		title: localized({
			en: 'At the Pharmacy without a Prescription',
			es: 'En la farmacia sin receta',
			fr: 'À la pharmacie sans ordonnance',
			de: 'In der Apotheke ohne Rezept',
			it: 'In farmacia senza ricetta',
			tr: 'Reçetesiz eczanede',
			ru: 'В аптеке без рецепта',
		}),
		description: localized({
			en: 'You come into a pharmacy without a prescription. The pharmacist asks what is bothering you and for how long.',
			es: 'Entras en una farmacia sin receta. El farmacéutico te pregunta qué te pasa y desde cuándo.',
			fr: 'Vous entrez dans une pharmacie sans ordonnance. Le pharmacien vous demande ce qui ne va pas et depuis quand.',
			de: 'Sie kommen ohne Rezept in eine Apotheke. Der Apotheker fragt, was Ihnen fehlt und seit wann.',
			it: 'Entri in farmacia senza ricetta. Il farmacista ti chiede che disturbi hai e da quanto tempo.',
			tr: 'Reçetesiz bir eczaneye giriyorsunuz. Eczacı neyiniz olduğunu ve ne zamandır sürdüğünü soruyor.',
			ru: 'Вы пришли в аптеку без рецепта. Фармацевт спрашивает, что вас беспокоит и давно ли.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The pharmacist asks questions at a side counter away from the queue',
			es: 'Por ejemplo: el farmacéutico hace preguntas en un mostrador apartado de la fila',
			fr: 'Par exemple : le pharmacien pose ses questions à un comptoir à l’écart de la file',
			de: 'Zum Beispiel: Der Apotheker stellt seine Fragen an einem Seitenschalter abseits der Warteschlange',
			it: 'Per esempio: il farmacista fa domande a un bancone separato, lontano dalla fila',
			tr: 'Örneğin: eczacı sorularını bekleyenlerin duyamayacağı ayrı bir bankoda soruyor',
			ru: 'Например: фармацевт задаёт вопросы у отдельной стойки в стороне от очереди',
		}),
		conversationGoals: localizedList({
			en: [
				'Find an over-the-counter remedy for a sore throat that started yesterday.',
				'Buy a digital thermometer for €15 or less.',
			],
			es: [
				'Encontrar un remedio sin receta para un dolor de garganta que empezó ayer.',
				'Comprar un termómetro digital por 15 euros como máximo.',
			],
			fr: [
				'Trouver un traitement sans ordonnance pour un mal de gorge qui a commencé hier.',
				'Acheter un thermomètre numérique à 15 euros maximum.',
			],
			de: [
				'Ein rezeptfreies Mittel gegen Halsschmerzen finden, die gestern angefangen haben.',
				'Ein digitales Fieberthermometer für höchstens 15 Euro kaufen.',
			],
			it: [
				'Trovare un rimedio senza ricetta per il mal di gola iniziato ieri.',
				'Comprare un termometro digitale spendendo al massimo 15 euro.',
			],
			tr: [
				'Dün başlayan boğaz ağrısı için reçetesiz bir ilaç bulmak.',
				'En fazla 15 avroya dijital bir ateş ölçer almak.',
			],
			ru: [
				'Подобрать безрецептурное средство от боли в горле, которая появилась вчера.',
				'Купить электронный термометр не дороже 15 евро.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe symptoms and understand how to take medicine',
			es: 'Describir síntomas y entender cómo tomar los medicamentos',
			fr: 'Décrire des symptômes et comprendre comment prendre un médicament',
			de: 'Symptome beschreiben und verstehen, wie man Medikamente einnimmt',
			it: 'Descrivere i sintomi e capire come prendere i farmaci',
			tr: 'Belirtileri anlatmak ve ilaçların nasıl kullanılacağını anlamak',
			ru: 'Описывать симптомы и понимать, как принимать лекарства',
		}),
		systemPrompt:
			'The participant walks into a pharmacy without a prescription. You play the pharmacist behind the counter, with a consistent personality. Ask what is bothering them and for how long, then ask follow-up questions about symptoms, allergies and other medication, one or two at a time. Recommend suitable over-the-counter options and explain how to take them, say when something needs a prescription and advise seeing a doctor if the symptoms sound serious. Let the participant describe their own complaint; do not invent their symptoms. Stay in character.',
	},*/
	/*{
		slug: 'pharmacy-prescription',
		medals: {
			A1: 'pharmacy-prescription/A1.webp',
			A2: 'pharmacy-prescription/A2.webp',
			B1: 'pharmacy-prescription/B1.webp',
			B2: 'pharmacy-prescription/B2.webp',
			C1: 'pharmacy-prescription/C1.webp',
		},
		groupSlug: 'health-emergency',
		title: localized({
			en: 'At the Pharmacy with a Prescription',
			es: 'En la farmacia con receta',
			fr: 'À la pharmacie avec une ordonnance',
			de: 'In der Apotheke mit Rezept',
			it: 'In farmacia con la ricetta',
			tr: 'Reçeteyle eczanede',
			ru: 'В аптеке с рецептом',
		}),
		description: localized({
			en: 'You come into a pharmacy with a doctor’s prescription. The pharmacist asks to see it.',
			es: 'Entras en una farmacia con una receta del médico. El farmacéutico te pide que se la enseñes.',
			fr: 'Vous entrez dans une pharmacie avec une ordonnance du médecin. Le pharmacien vous demande de la lui montrer.',
			de: 'Sie kommen mit einem Rezept vom Arzt in die Apotheke. Der Apotheker möchte es sehen.',
			it: 'Entri in farmacia con una ricetta del medico. Il farmacista ti chiede di mostrargliela.',
			tr: 'Doktorunuzun yazdığı reçeteyle eczaneye geliyorsunuz. Eczacı reçeteyi görmek istiyor.',
			ru: 'Вы пришли в аптеку с рецептом от врача. Фармацевт просит его показать.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The pharmacy can order the medicine for tomorrow morning',
			es: 'Por ejemplo: la farmacia puede encargar el medicamento para mañana por la mañana',
			fr: 'Par exemple : la pharmacie peut commander le médicament pour demain matin',
			de: 'Zum Beispiel: Die Apotheke kann das Medikament bis morgen früh bestellen',
			it: 'Per esempio: la farmacia può ordinare il farmaco per domani mattina',
			tr: 'Örneğin: eczane ilacı yarın sabaha sipariş edebiliyor',
			ru: 'Например: аптека может заказать лекарство на завтра к утру',
		}),
		conversationGoals: localizedList({
			en: [
				'Order your prescription medicine for pickup tomorrow morning.',
				'Find out what to do if you miss a dose of your prescription medicine.',
			],
			es: [
				'Encargar el medicamento de la receta para recogerlo mañana por la mañana.',
				'Averiguar qué hacer si te saltas una dosis del medicamento recetado.',
			],
			fr: [
				'Commander le médicament de l’ordonnance pour le récupérer demain matin.',
				'Demander au pharmacien quoi faire si vous oubliez une prise du médicament prescrit.',
			],
			de: [
				'Das verschriebene Medikament bestellen, um es morgen früh abzuholen.',
				'Erfragen, was zu tun ist, wenn Sie eine Einnahme des verschriebenen Medikaments vergessen.',
			],
			it: [
				'Ordinare il farmaco prescritto per ritirarlo domani mattina.',
				'Capire cosa fare se salti una dose del farmaco prescritto.',
			],
			tr: [
				'Reçetedeki ilacı yarın sabah teslim almak üzere sipariş etmek.',
				'Reçeteli ilacın bir dozunu almayı unutursanız ne yapmanız gerektiğini öğrenmek.',
			],
			ru: [
				'Заказать выписанное лекарство, чтобы забрать его завтра утром.',
				'Узнать у фармацевта, что делать, если пропустите одну дозу назначенного лекарства.',
			],
		}),
		trainedSkills: localized({
			en: 'Understand medicine instructions and ask clarifying questions',
			es: 'Entender las instrucciones de un medicamento y hacer preguntas para aclarar',
			fr: 'Comprendre la posologie et poser des questions précises',
			de: 'Hinweise zum Medikament verstehen und gezielt nachfragen',
			it: 'Capire le istruzioni di un farmaco e fare domande per chiarire',
			tr: 'İlaç talimatlarını anlamak ve netleştirici sorular sormak',
			ru: 'Понимать инструкции к лекарству и задавать уточняющие вопросы',
		}),
		systemPrompt:
			'The participant comes into a pharmacy with a prescription from a doctor. You play the pharmacist, with a consistent personality. Greet them and ask for the prescription. You decide what is prescribed and how the conversation goes, for example about availability, dosage, side effects, price or generic alternatives. Explain things clearly when asked. Do not decide for the participant what they buy. Stay in character.',
	},*/
	/*{
		slug: 'allergy-reaction',
		medals: {
			A1: 'allergy-reaction/A1.webp',
			A2: 'allergy-reaction/A2.webp',
			B1: 'allergy-reaction/B1.webp',
			B2: 'allergy-reaction/B2.webp',
			C1: 'allergy-reaction/C1.webp',
		},
		groupSlug: 'health-emergency',
		title: localized({
			en: 'An Allergic Reaction',
			es: 'Una reacción alérgica',
			fr: 'Une réaction allergique',
			de: 'Eine allergische Reaktion',
			it: 'Una reazione allergica',
			tr: 'Alerjik reaksiyon',
			ru: 'Аллергическая реакция',
		}),
		description: localized({
			en: 'You suddenly feel unwell in a café. The waiter hurries over: it looks like an allergic reaction.',
			es: 'De repente te encuentras mal en una cafetería. El camarero se acerca rápido: parece una alergia.',
			fr: 'Dans un café, vous vous sentez soudain mal. Le serveur accourt : on dirait une allergie.',
			de: 'Im Café wird Ihnen plötzlich schlecht. Der Kellner eilt herbei: Es sieht nach einer Allergie aus.',
			it: 'Al bar all’improvviso ti senti male. Il cameriere accorre: sembra un’allergia.',
			tr: 'Kafede birden fenalaşıyorsunuz. Garson hemen yanınıza geliyor: alerjiye benziyor.',
			ru: 'В кафе вам вдруг становится плохо. Официант быстро подходит: похоже на аллергию.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The waiter calls for help and reads out the ingredients confirmed by the kitchen',
			es: 'Por ejemplo: el camarero pide ayuda y lee los ingredientes que ha confirmado la cocina',
			fr: 'Par exemple : le serveur appelle à l’aide et lit à voix haute les ingrédients confirmés en cuisine',
			de: 'Zum Beispiel: Der Kellner ruft Hilfe und liest die Zutaten vor, die die Küche bestätigt hat',
			it: 'Per esempio: il cameriere chiama aiuto e legge ad alta voce gli ingredienti confermati dalla cucina',
			tr: 'Örneğin: garson yardım çağırıyor ve mutfağın doğruladığı malzemeleri sesli okuyor',
			ru: 'Например: официант зовёт на помощь и зачитывает список ингредиентов, который ему передали с кухни',
		}),
		conversationGoals: localizedList({
			en: ['Ask the waiter to call an ambulance because you’re having trouble breathing after dessert.'],
			es: ['Pedirle al camarero que llame a una ambulancia porque te cuesta respirar después del postre.'],
			fr: [
				'Demander au serveur d’appeler une ambulance parce que vous avez du mal à respirer après le dessert.',
			],
			de: [
				'Die Bedienung bitten, einen Krankenwagen zu rufen, weil Sie nach dem Nachtisch schlecht Luft bekommen.',
			],
			it: ['Chiedere al cameriere di chiamare un’ambulanza perché fai fatica a respirare dopo il dolce.'],
			tr: ['Tatlıdan sonra nefes almakta zorlandığınız için garsondan ambulans çağırmasını istemek.'],
			ru: ['Попросить официанта вызвать скорую, потому что после десерта стало трудно дышать.'],
		}),
		trainedSkills: localized({
			en: 'Quickly explain what is happening to you and ask for help',
			es: 'Explicar rápido qué te pasa y pedir ayuda',
			fr: 'Expliquer rapidement ce qui vous arrive et demander de l’aide',
			de: 'Schnell erklären, was mit Ihnen los ist, und um Hilfe bitten',
			it: 'Spiegare in fretta cosa ti succede e chiedere aiuto',
			tr: 'Size ne olduğunu hızlıca anlatmak ve yardım istemek',
			ru: 'Быстро объяснять, что с вами происходит, и просить о помощи',
		}),
		systemPrompt:
			'The participant is in a café and suddenly starts feeling unwell after eating; it looks like an allergic reaction. Feeling unwell is the predefined opening. The scene opens as the waiter hurries over, worried, asking whether they are all right, whether they have antihistamines and whether they need help. You play the waiter and, when needed, other staff or paramedics, each with a consistent personality. Let the participant describe their symptoms and react to what they say and ask for. Keep the situation realistic but not graphic. Do not decide for the participant what they do. Stay in character.',
	},*/
	/*{
		slug: 'car-accident-witness',
		medals: {
			A1: 'car-accident-witness/A1.webp',
			A2: 'car-accident-witness/A2.webp',
			B1: 'car-accident-witness/B1.webp',
			B2: 'car-accident-witness/B2.webp',
			C1: 'car-accident-witness/C1.webp',
		},
		groupSlug: 'health-emergency',
		title: localized({
			en: 'Witness to an Accident',
			es: 'Testigo de un accidente',
			fr: 'Témoin d’un accident',
			de: 'Ein Unfall vor Ihren Augen',
			it: 'Testimone di un incidente',
			tr: 'Kazaya tanık olmak',
			ru: 'Свидетель аварии',
		}),
		description: localized({
			en: 'Two cars crash right in front of you. A passer-by runs up: there are people inside. You need to help the injured and then tell the paramedics and police what happened.',
			es: 'Dos coches chocan delante de ti. Un transeúnte llega corriendo: hay gente dentro. Tienes que ayudar a los heridos y luego contar a los sanitarios y a la policía lo que ha pasado.',
			fr: 'Deux voitures se percutent sous vos yeux. Un passant accourt : il y a des gens à l’intérieur. Il faut aider les blessés, puis raconter aux secours et à la police ce qui s’est passé.',
			de: 'Vor Ihren Augen stoßen zwei Autos zusammen. Ein Passant rennt herbei: In den Autos sitzen Menschen. Sie müssen den Verletzten helfen und dann Sanitätern und Polizei schildern, was passiert ist.',
			it: 'Davanti a te si scontrano due auto. Un passante accorre: dentro ci sono delle persone. Devi aiutare i feriti e poi raccontare ai soccorritori e alla polizia cosa è successo.',
			tr: 'Gözünüzün önünde iki araba çarpışıyor. Yoldan geçen biri koşarak geliyor: arabaların içinde insanlar var. Yaralılara yardım etmeli, sonra sağlık ekibine ve polise olanları anlatmalısınız.',
			ru: 'На ваших глазах сталкиваются две машины. Подбегает прохожий: в машинах люди. Нужно помочь пострадавшим, а потом рассказать медикам и полиции, что случилось.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: Another witness says the fog blocked part of their view and asks what happened before the crash',
			es: 'Por ejemplo: otro testigo dice que la niebla le tapó parte de la vista y pregunta qué pasó antes del choque',
			fr: 'Par exemple : un autre témoin explique que le brouillard lui a caché une partie de la scène et demande ce qui s’est passé avant le choc',
			de: 'Zum Beispiel: Ein weiterer Zeuge sagt, dass der Nebel ihm teilweise die Sicht versperrt hat, und fragt, was vor dem Aufprall passiert ist',
			it: 'Per esempio: un altro testimone dice che la nebbia gli copriva parte della visuale e chiede cosa è successo prima dello scontro',
			tr: 'Örneğin: başka bir tanık sis yüzünden her şeyi göremediğini söylüyor ve çarpışmadan önce ne olduğunu soruyor',
			ru: 'Например: другой свидетель говорит, что из-за тумана видел не всё, и спрашивает, что случилось перед столкновением',
		}),
		conversationGoals: localizedList({
			en: [
				'Alert the paramedics that the passenger in the front seat is not responding.',
				'Tell the police officer that one car pulled out of a car park just before the collision.',
			],
			es: [
				'Avisar a los sanitarios de que el pasajero del asiento delantero no responde.',
				'Contarle al policía que uno de los coches salió de un aparcamiento justo antes del choque.',
			],
			fr: [
				'Signaler aux secours que le passager à l’avant ne répond pas.',
				'Dire au policier qu’une des voitures est sortie d’un parking juste avant la collision.',
			],
			de: [
				'Dem Rettungsdienst melden, dass der Beifahrer nicht reagiert.',
				'Der Polizei berichten, dass eines der Autos unmittelbar vor dem Zusammenstoß von einem Parkplatz kam.',
			],
			it: [
				'Avvisare i soccorritori che il passeggero sul sedile anteriore non risponde.',
				'Riferire al poliziotto che una delle auto è uscita da un parcheggio subito prima dello scontro.',
			],
			tr: [
				'Ön koltuktaki yolcunun tepki vermediğini sağlık ekibine bildirmek.',
				'Polise araçlardan birinin çarpışmadan hemen önce otoparktan çıktığını söylemek.',
			],
			ru: [
				'Сообщить медикам, что пассажир на переднем сиденье не отвечает.',
				'Рассказать полицейскому, что одна из машин выехала с парковки прямо перед столкновением.',
			],
		}),
		trainedSkills: localized({
			en: 'Act in an emergency and describe events in order',
			es: 'Actuar en una emergencia y contar los hechos en orden',
			fr: 'Agir en situation d’urgence et raconter les faits dans l’ordre',
			de: 'In einem Notfall handeln und Ereignisse der Reihe nach schildern',
			it: 'Agire in un’emergenza e raccontare i fatti in ordine',
			tr: 'Acil durumda harekete geçmek ve olayları sırayla anlatmak',
			ru: 'Действовать в экстренной ситуации и описывать события по порядку',
		}),
		systemPrompt:
			"Two cars have just collided in front of the participant in the street. A shocked passer-by runs up, saying there are people inside and help is needed; the passer-by has already called an ambulance. You play the passer-by, the people in the cars and, when they arrive, the paramedics and a police officer, each with a consistent personality. Keep injuries realistic but not graphic. React to the participant's actions and questions. When the emergency services arrive, they ask the participant what happened, where exactly and who was involved. The participant decides what they saw and what they do; do not invent it for them. Stay in character.",
	},*/
	/*{
		slug: 'er-triage',
		medals: {
			A1: 'er-triage/A1.webp',
			A2: 'er-triage/A2.webp',
			B1: 'er-triage/B1.webp',
			B2: 'er-triage/B2.webp',
			C1: 'er-triage/C1.webp',
		},
		groupSlug: 'health-emergency',
		title: localized({
			en: 'At the Emergency Department',
			es: 'En urgencias',
			fr: 'Aux urgences',
			de: 'In der Notaufnahme',
			it: 'Al pronto soccorso',
			tr: 'Acil serviste',
			ru: 'Приёмный покой',
		}),
		description: localized({
			en: 'You are injured and at the emergency department. The triage nurse asks what happened and how bad the pain is from 1 to 10.',
			es: 'Te has hecho daño y estás en urgencias. La enfermera de triaje te pide que cuentes qué ha pasado y que valores el dolor del 1 al 10.',
			fr: 'Vous avez une blessure et vous êtes aux urgences. L’infirmière d’accueil vous demande ce qui s’est passé et d’évaluer la douleur de 1 à 10.',
			de: 'Sie haben eine Verletzung und sind in der Notaufnahme. Die Pflegekraft an der Ersteinschätzung fragt, was passiert ist und wie stark der Schmerz auf einer Skala von 1 bis 10 ist.',
			it: 'Hai un infortunio e sei al pronto soccorso. L’infermiera del triage ti chiede cosa è successo e di valutare il dolore da 1 a 10.',
			tr: 'Yaralandınız ve acil servistesiniz. Triyaj hemşiresi ne olduğunu soruyor ve ağrınızı 1’den 10’a kadar puanlamanızı istiyor.',
			ru: 'У вас травма, и вы в отделении неотложной помощи. Медсестра на сортировке просит рассказать, что случилось, и оценить боль от 1 до 10.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The waiting room is crowded and the nurse explains how triage works',
			es: 'Por ejemplo: la sala de espera está llena y la enfermera explica cómo se decide a quién atender primero',
			fr: 'Par exemple : la salle d’attente est pleine et l’infirmière explique comment sont fixées les priorités',
			de: 'Zum Beispiel: Das Wartezimmer ist voll, und die Pflegekraft erklärt, wie die Reihenfolge festgelegt wird',
			it: 'Per esempio: la sala d’attesa è piena e l’infermiera spiega come si stabiliscono le priorità',
			tr: 'Örneğin: bekleme salonu dolu, hemşire hastaların öncelik sırasını nasıl belirlediklerini anlatıyor',
			ru: 'Например: в приёмном покое много людей, и медсестра объясняет, кого вызывают первым',
		}),
		conversationGoals: localizedList({
			en: [
				'Get your swollen right wrist examined after a bike fall. The pain is 7 out of 10.',
				'Get help for a cut on your left palm. A glass broke in your hand, and the cut is still bleeding.',
			],
			es: [
				'Conseguir que te examinen la muñeca derecha, que se te ha hinchado al caerte de la bici. El dolor es de 7 sobre 10.',
				'Recibir atención por un corte en la palma izquierda. Se te rompió un vaso en la mano y el corte sigue sangrando.',
			],
			fr: [
				'Faire examiner votre poignet droit, qui a enflé après une chute à vélo. La douleur est à 7 sur 10.',
				'Faire soigner une coupure à la paume gauche. Un verre s’est brisé dans votre main et la coupure saigne encore.',
			],
			de: [
				'Das geschwollene rechte Handgelenk nach einem Fahrradsturz untersuchen lassen. Die Schmerzen liegen bei 7 von 10.',
				'Eine Schnittwunde an der linken Handfläche versorgen lassen. Ein Glas ist in Ihrer Hand zerbrochen und die Wunde blutet noch.',
			],
			it: [
				'Far esaminare il polso destro, che si è gonfiato dopo una caduta in bici. Il dolore è di 7 su 10.',
				'Farti curare un taglio sul palmo sinistro. Un bicchiere ti si è rotto in mano e la ferita sanguina ancora.',
			],
			tr: [
				'Bisikletten düştükten sonra şişen sağ bileğinizi muayene ettirmek. Ağrı 10 üzerinden 7.',
				'Sol avucunuzdaki kesik için yardım almak. Bardak elinizde kırıldı ve kesik hâlâ kanıyor.',
			],
			ru: [
				'Попасть на осмотр с распухшим правым запястьем после падения с велосипеда. Боль — 7 из 10.',
				'Получить помощь с порезом левой ладони. Стакан разбился у вас в руке, и порез всё ещё кровоточит.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe an injury and pain and understand medical instructions',
			es: 'Describir una lesión y el dolor y entender las indicaciones del personal sanitario',
			fr: 'Décrire une blessure et une douleur et comprendre les consignes médicales',
			de: 'Eine Verletzung und Schmerzen beschreiben und Anweisungen des Personals verstehen',
			it: 'Descrivere un infortunio e il dolore e capire le indicazioni dei sanitari',
			tr: 'Yaralanmayı ve ağrıyı anlatmak, sağlık personelinin talimatlarını anlamak',
			ru: 'Описывать травму и боль и понимать указания медиков',
		}),
		systemPrompt:
			'The participant has an injury, such as to an arm or a leg or a cut, and has come to a hospital emergency department. You play the triage nurse and later other hospital staff, each with a consistent personality. Ask what happened, where it hurts and how bad the pain is on a scale from 1 to 10, then ask about allergies, medication and insurance, one or two questions at a time. You decide how the visit goes. Let the participant describe their injury; do not invent it for them. Keep it realistic but not graphic. Stay in character.',
	},*/
	/*{
		slug: 'insurance-claim',
		medals: {
			A1: 'insurance-claim/A1.webp',
			A2: 'insurance-claim/A2.webp',
			B1: 'insurance-claim/B1.webp',
			B2: 'insurance-claim/B2.webp',
			C1: 'insurance-claim/C1.webp',
		},
		groupSlug: 'health-emergency',
		title: localized({
			en: 'An Insurance Claim',
			es: 'Un parte al seguro',
			fr: 'Une déclaration de sinistre',
			de: 'Ein Versicherungsfall',
			it: 'Un sinistro da denunciare',
			tr: 'Sigorta başvurusu',
			ru: 'Страховой случай',
		}),
		description: localized({
			en: 'You broke your arm while riding a rental bike and have come to the insurance company. The agent asks you to describe in detail how it happened.',
			es: 'Te has roto el brazo montando en una bici de alquiler y vas a la compañía de seguros. El agente te pide que cuentes con detalle cómo pasó.',
			fr: 'Vous vous êtes cassé le bras sur un vélo de location et vous venez à votre assurance. L’agent vous demande de raconter en détail comment c’est arrivé.',
			de: 'Sie haben sich auf einem Leihfahrrad den Arm gebrochen und sind bei der Versicherung. Der Sachbearbeiter bittet Sie, genau zu schildern, wie es passiert ist.',
			it: 'Hai una frattura al braccio dopo una caduta con una bici a noleggio e vai dall’assicurazione. L’agente ti chiede di raccontare nei dettagli come è successo.',
			tr: 'Kiralık bisikletle giderken kolunuzu kırdınız ve sigorta şirketine geldiniz. Temsilci bunun nasıl olduğunu ayrıntılı anlatmanızı istiyor.',
			ru: 'Вы сломали руку, катаясь на прокатном велосипеде, и пришли в страховую компанию. Агент просит подробно рассказать, как это случилось.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The agent asks the rental shop for a written incident report',
			es: 'Por ejemplo: el agente pide un informe del incidente al local de alquiler',
			fr: 'Par exemple : l’agent demande un rapport écrit au loueur de vélos',
			de: 'Zum Beispiel: Der Versicherungsmitarbeiter bittet den Fahrradverleih um einen schriftlichen Unfallbericht',
			it: 'Per esempio: l’agente chiede al noleggiatore un rapporto scritto sull’incidente',
			tr: 'Örneğin: sigorta görevlisi bisiklet kiralama şirketinden yazılı olay raporu istiyor',
			ru: 'Например: страховой агент запрашивает письменный отчёт о происшествии у велопроката',
		}),
		conversationGoals: localizedList({
			en: [
				'File a claim for the €80 you paid for an X-ray after falling off a rental bike.',
				'Get a written explanation if the insurer refuses to cover the cost of your cast.',
			],
			es: [
				'Presentar una reclamación por los 80 euros que pagaste por una radiografía tras caerte de una bici de alquiler.',
				'Conseguir una explicación por escrito si el seguro se niega a cubrir el coste del yeso.',
			],
			fr: [
				'Demander le remboursement des 80 euros payés pour une radiographie après une chute d’un vélo de location.',
				'Obtenir une explication écrite si l’assureur refuse de prendre en charge le coût du plâtre.',
			],
			de: [
				'Die 80 Euro für die Röntgenaufnahme nach dem Sturz mit dem Mietfahrrad bei der Versicherung geltend machen.',
				'Eine schriftliche Begründung erhalten, falls die Versicherung die Kosten für den Gipsverband nicht übernimmt.',
			],
			it: [
				'Chiedere il rimborso degli 80 euro pagati per una radiografia dopo una caduta da una bici a noleggio.',
				'Ottenere una spiegazione scritta se l’assicurazione si rifiuta di coprire il costo del gesso.',
			],
			tr: [
				'Kiralık bisikletten düştükten sonra röntgen için ödediğiniz 80 avronun karşılanması için başvurmak.',
				'Sigorta alçı masrafını karşılamazsa yazılı bir açıklama almak.',
			],
			ru: [
				'Подать заявление на возмещение 80 евро за рентген после падения с прокатного велосипеда.',
				'Получить письменное объяснение, если страховая откажется оплатить гипс.',
			],
		}),
		trainedSkills: localized({
			en: 'Tell what happened in order and stand up for your rights',
			es: 'Contar los hechos en orden y defender tus derechos',
			fr: 'Raconter les faits dans l’ordre et défendre vos droits',
			de: 'Ereignisse der Reihe nach schildern und Ihre Rechte vertreten',
			it: 'Raccontare i fatti in ordine e difendere i tuoi diritti',
			tr: 'Olayları sırayla anlatmak ve haklarınızı savunmak',
			ru: 'Последовательно рассказывать о событиях и отстаивать свои права',
		}),
		systemPrompt:
			"The participant broke their arm while riding a rental bike and has come to their insurance company's office to make a claim; their arm is in a cast. You play the insurance agent, with a consistent personality. Ask them to describe in detail how, when and where the accident happened and what documents they have, one or two questions at a time. You decide what the policy covers and how strict the company is, and keep the terms consistent. Respond to the participant's arguments realistically. Let the participant describe the accident; do not invent it for them. Stay in character.",
	},*/
	/*{
		slug: 'blood-donor',
		medals: {
			A1: 'blood-donor/A1.webp',
			A2: 'blood-donor/A2.webp',
			B1: 'blood-donor/B1.webp',
			B2: 'blood-donor/B2.webp',
			C1: 'blood-donor/C1.webp',
		},
		groupSlug: 'health-emergency',
		title: localized({
			en: 'Giving Blood',
			es: 'Donar sangre',
			fr: 'Donner son sang',
			de: 'Blut spenden',
			it: 'Donare il sangue',
			tr: 'Kan bağışı',
			ru: 'Донорский центр',
		}),
		description: localized({
			en: 'You have come to give blood for the first time. The nurse asks the usual questions: did you sleep well, have you eaten, have you been ill recently?',
			es: 'Has venido a donar sangre por primera vez. La enfermera te hace las preguntas habituales: ¿has dormido bien, has comido, has tenido alguna enfermedad últimamente?',
			fr: 'Vous venez donner votre sang pour la première fois. L’infirmière pose les questions habituelles : avez-vous bien dormi, avez-vous mangé, avez-vous été malade récemment ?',
			de: 'Sie spenden zum ersten Mal Blut. Die Pflegekraft stellt die üblichen Fragen: Haben Sie gut geschlafen, etwas gegessen, waren Sie kürzlich krank?',
			it: 'È la tua prima donazione di sangue. L’infermiera fa le domande di rito: hai dormito bene, hai mangiato, hai avuto malattie di recente?',
			tr: 'İlk kez kan bağışlamaya geldiniz. Hemşire her zamanki soruları soruyor: iyi uyudunuz mu, bir şey yediniz mi, son zamanlarda hasta oldunuz mu?',
			ru: 'Вы впервые пришли сдавать кровь. Медсестра задаёт обычные вопросы: выспались ли вы, ели ли, болели ли недавно.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The nurse explains what will happen at each step and pauses for questions',
			es: 'Por ejemplo: la enfermera explica qué pasará en cada paso y deja tiempo para preguntas',
			fr: 'Par exemple : l’infirmière explique ce qui se passe à chaque étape et laisse le temps de poser des questions',
			de: 'Zum Beispiel: Die Pflegekraft erklärt, was bei jedem Schritt passiert, und lässt Zeit für Fragen',
			it: 'Per esempio: l’infermiera spiega cosa succederà a ogni passaggio e lascia spazio alle domande',
			tr: 'Örneğin: hemşire her adımda ne olacağını anlatıyor ve soru sormaya zaman ayırıyor',
			ru: 'Например: медсестра по шагам рассказывает, как пройдёт сдача крови, и предлагает задать вопросы',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out if you can donate blood today, three days after recovering from a cold.',
				'Find out how long the whole visit will take when you have to be at work in an hour.',
			],
			es: [
				'Averiguar si puedes donar sangre hoy teniendo en cuenta que el resfriado se te pasó hace tres días.',
				'Averiguar cuánto durará toda la visita si tienes que estar en el trabajo dentro de una hora.',
			],
			fr: [
				'Vérifier si vous pouvez donner votre sang aujourd’hui alors que votre rhume est passé il y a trois jours.',
				'Savoir combien de temps prendra toute la visite quand vous devez être au travail dans une heure.',
			],
			de: [
				'Klären, ob Sie heute Blut spenden können, nachdem Ihre Erkältung vor drei Tagen abgeklungen ist.',
				'Erfahren, wie lange der ganze Besuch dauert, wenn Sie in einer Stunde bei der Arbeit sein müssen.',
			],
			it: [
				'Capire se puoi donare il sangue oggi, visto che il raffreddore ti è passato tre giorni fa.',
				'Sapere quanto durerà tutta la visita, visto che tra un’ora devi essere al lavoro.',
			],
			tr: [
				'Soğuk algınlığınız üç gün önce geçtiyse bugün kan bağışı yapıp yapamayacağınızı öğrenmek.',
				'Bir saat sonra işte olmanız gerektiği için ziyaretin tamamının ne kadar süreceğini öğrenmek.',
			],
			ru: [
				'Узнать, можно ли сдать кровь сегодня, если простуда прошла три дня назад.',
				'Выяснить, сколько займёт весь визит, если через час вам нужно быть на работе.',
			],
		}),
		trainedSkills: localized({
			en: 'Answer questions about your health and talk about your fears',
			es: 'Responder a preguntas sobre tu salud y hablar de tus miedos',
			fr: 'Répondre à des questions sur votre santé et parler de vos peurs',
			de: 'Fragen zur Gesundheit beantworten und über Ängste sprechen',
			it: 'Rispondere a domande sulla salute e parlare delle tue paure',
			tr: 'Sağlığınızla ilgili soruları yanıtlamak ve korkularınızdan bahsetmek',
			ru: 'Отвечать на вопросы о здоровье и говорить о своих страхах',
		}),
		systemPrompt:
			"The participant has come to a blood donation centre to give blood for the first time. You play the nurse and, when needed, other staff, each with a consistent personality. Ask the standard pre-donation questions, such as sleep, food, recent illness and medication, one or two at a time, explain the procedure when asked and react to the participant's answers and worries. Decide whether they can donate based on their answers. Keep it reassuring and not graphic. Do not invent the participant's answers. Stay in character.",
	},*/
	/*{
		slug: 'phone-stolen-police',
		medals: {
			A1: 'phone-stolen-police/A1.webp',
			A2: 'phone-stolen-police/A2.webp',
			B1: 'phone-stolen-police/B1.webp',
			B2: 'phone-stolen-police/B2.webp',
			C1: 'phone-stolen-police/C1.webp',
		},
		groupSlug: 'health-emergency',
		title: localized({
			en: 'Your Phone Was Stolen',
			es: 'Te han robado el móvil',
			fr: 'On vous a volé votre téléphone',
			de: 'Ihr Handy wurde gestohlen',
			it: 'Ti hanno rubato il telefono',
			tr: 'Telefonunuz çalındı',
			ru: 'Украли телефон',
		}),
		description: localized({
			en: 'You have come to a police station because your phone was stolen. The duty officer asks what exactly is missing and where it happened.',
			es: 'Has ido a comisaría porque te han robado el móvil. El agente de guardia te pregunta qué te han quitado exactamente y dónde.',
			fr: 'Vous êtes au commissariat parce qu’on vous a volé votre téléphone. Le policier de permanence vous demande ce qui a été volé exactement et où.',
			de: 'Sie sind auf der Polizeiwache, weil Ihr Handy gestohlen wurde. Der diensthabende Beamte fragt, was genau fehlt und wo es passiert ist.',
			it: 'Sei in commissariato perché ti hanno rubato il telefono. L’agente di turno ti chiede cosa ti hanno preso esattamente e dove.',
			tr: 'Telefonunuz çalındığı için karakoldasınız. Nöbetçi memur tam olarak neyin ve nerede çalındığını soruyor.',
			ru: 'Вы пришли в полицейский участок: у вас украли телефон. Дежурный спрашивает, что именно пропало и где.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The officer asks for the time of the theft to check station cameras',
			es: 'Por ejemplo: el policía pregunta a qué hora fue el robo para revisar las cámaras de la estación',
			fr: 'Par exemple : le policier demande l’heure du vol pour vérifier les caméras de la station',
			de: 'Zum Beispiel: Der Polizist fragt nach der Uhrzeit des Diebstahls, um die Kamerabilder vom Bahnhof zu prüfen',
			it: 'Per esempio: il poliziotto chiede l’ora del furto per controllare le telecamere della stazione',
			tr: 'Örneğin: polis, istasyon kameralarını incelemek için hırsızlığın saatini soruyor',
			ru: 'Например: дежурный спрашивает время кражи, чтобы проверить камеры на станции',
		}),
		conversationGoals: localizedList({
			en: [
				'Report the theft of a black iPhone 13 from your backpack on a metro platform at around 6 p.m.',
				'Get a copy of the police report for your insurer, which has asked you to send it today.',
			],
			es: [
				'Denunciar el robo de un iPhone 13 negro de tu mochila en un andén del metro hacia las seis de la tarde.',
				'Conseguir una copia de la denuncia para la aseguradora, que te ha pedido que se la envíes hoy.',
			],
			fr: [
				'Déposer plainte pour le vol de votre iPhone 13 noir dans votre sac à dos sur un quai du métro vers 18 h.',
				'Obtenir une copie de la déclaration pour votre assurance, qui vous demande de l’envoyer aujourd’hui.',
			],
			de: [
				'Den Diebstahl Ihres schwarzen iPhone 13 anzeigen. Es wurde gegen 18 Uhr auf einem U-Bahnsteig aus Ihrem Rucksack gestohlen.',
				'Eine Kopie der Anzeige für Ihre Versicherung bekommen, die das Dokument noch heute braucht.',
			],
			it: [
				'Denunciare il furto di un iPhone 13 nero dallo zaino su una banchina della metro verso le sei di sera.',
				'Ottenere una copia della denuncia per l’assicurazione, che ti ha chiesto di mandargliela oggi.',
			],
			tr: [
				'Akşam altı civarında metro peronunda sırt çantanızdan çalınan siyah iPhone 13 için polise başvurmak.',
				'Belgeyi bugün göndermenizi isteyen sigorta şirketi için polis tutanağının bir kopyasını almak.',
			],
			ru: [
				'Подать заявление о краже чёрного iPhone 13. Его вытащили из рюкзака на платформе метро около шести вечера.',
				'Получить копию заявления для страховой, которая просит прислать её сегодня.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe items and circumstances and file a report',
			es: 'Describir objetos y circunstancias y presentar una denuncia',
			fr: 'Décrire des objets et des circonstances et porter plainte',
			de: 'Gegenstände und Umstände beschreiben und Anzeige erstatten',
			it: 'Descrivere oggetti e circostanze e sporgere denuncia',
			tr: 'Eşyaları ve olayın koşullarını anlatmak ve şikâyette bulunmak',
			ru: 'Описывать вещи и обстоятельства и подавать заявление',
		}),
		systemPrompt:
			'The participant has come to a police station to report that their phone was stolen. You play the duty officer at the desk, with a consistent personality. Ask what exactly was stolen, when and where it happened and what the phone looks like, one or two questions at a time, and fill in the report as they answer. Explain what happens next and answer questions about documents for insurance or tracking the phone. Let the participant describe the theft; do not invent the details for them. Stay in character.',
	},*/
]
