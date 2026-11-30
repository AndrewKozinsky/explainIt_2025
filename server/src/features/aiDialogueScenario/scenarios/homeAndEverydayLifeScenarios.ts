import { AiDialogueScenarioSeedData, localized, localizedList } from '../common'

/** Жизнь в съёмном жилье: ремонт и залог, поиск соседа, правила совместной жизни. */
export const homeAndEverydayLifeScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'landlord-repair',
		medals: {
			A1: 'landlord-repair/A1.webp',
			A2: 'landlord-repair/A2.webp',
			B1: 'landlord-repair/B1.webp',
			B2: 'landlord-repair/B2.webp',
			C1: 'landlord-repair/C1.webp',
		},
		groupSlug: 'home-and-everyday-life',
		title: localized({
			en: 'The Landlady Comes to Fix It',
			es: 'La casera viene a arreglarlo',
			fr: 'La propriétaire vient réparer',
			de: 'Die Vermieterin kommt zur Reparatur',
			it: 'La padrona di casa viene a riparare',
			tr: 'Ev sahibi tamire geldi',
			ru: 'Хозяйка пришла чинить',
		}),
		description: localized({
			en: 'You told your landlady the washing machine broke. She has come to look at it and immediately hints that you must have used it wrong.',
			es: 'Le has escrito a tu casera que se ha estropeado la lavadora. Ha venido a verla y enseguida insinúa que la habrás usado mal.',
			fr: 'Vous avez écrit à votre propriétaire que le lave-linge était en panne. Elle vient voir et laisse tout de suite entendre que vous l’avez mal utilisé.',
			de: 'Sie haben Ihrer Vermieterin geschrieben, dass die Waschmaschine kaputt ist. Sie kommt nachsehen und deutet gleich an, Sie hätten sie wohl falsch bedient.',
			it: 'Hai scritto alla padrona di casa che la lavatrice si è rotta. È venuta a vederla e subito insinua che l’hai usata male.',
			tr: 'Ev sahibinize çamaşır makinesinin bozulduğunu yazdınız. Bakmaya geldi ve hemen yanlış kullandığınızı ima ediyor.',
			ru: 'Вы написали хозяйке квартиры, что сломалась стиральная машина. Она пришла посмотреть и сразу намекает, что вы, наверное, неправильно её включали.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The repair technician says where the washer is leaking and the landlady asks what needs replacing',
			es: 'Por ejemplo: el técnico explica por dónde pierde agua la lavadora y la casera pregunta qué hay que cambiar',
			fr: 'Par exemple : le réparateur indique d’où vient la fuite du lave-linge et la propriétaire demande quelle pièce remplacer',
			de: 'Zum Beispiel: Der Techniker erklärt, wo die Waschmaschine undicht ist, und die Vermieterin fragt, was ausgetauscht werden muss',
			it: 'Per esempio: il tecnico indica da dove perde la lavatrice e la proprietaria chiede cosa vada sostituito',
			tr: 'Örneğin: tamirci çamaşır makinesinin nereden su kaçırdığını söylüyor, ev sahibi neyin değişmesi gerektiğini soruyor',
			ru: 'Например: мастер говорит, откуда течёт стиральная машина, а хозяйка спрашивает, что придётся заменить',
		}),
		conversationGoals: localizedList({
			en: [
				'Arrange for a technician to come and fix the washing machine on Friday after 6 p.m.',
				'Keep your full deposit if the landlady wants to deduct €120 for the repair.',
			],
			es: [
				'Acordar que un técnico venga a reparar la lavadora el viernes después de las seis de la tarde.',
				'Conservar la fianza íntegra si la casera quiere descontar 120 euros por la reparación.',
			],
			fr: [
				'Convenir qu’un technicien viendra réparer le lave-linge vendredi après 18 h.',
				'Préserver l’intégralité de votre caution si la propriétaire veut retenir 120 euros pour la réparation.',
			],
			de: [
				'Vereinbaren, dass am Freitag nach 18 Uhr jemand kommt, um die Waschmaschine zu reparieren.',
				'Die Kaution in voller Höhe behalten, wenn die Vermieterin 120 Euro für die Reparatur abziehen will.',
			],
			it: [
				'Concordare l’intervento di un tecnico per riparare la lavatrice venerdì dopo le sei di sera.',
				'Salvaguardare l’intera cauzione se la padrona di casa vuole trattenere 120 euro per la riparazione.',
			],
			tr: [
				'Çamaşır makinesini onarmak için tamircinin cuma günü akşam altıdan sonra gelmesini ayarlamak.',
				'Ev sahibi tamir için 120 avro kesmek isterse depozitonun tamamını korumak.',
			],
			ru: [
				'Договориться, чтобы мастер приехал чинить стиральную машину в пятницу после шести вечера.',
				'Сохранить залог целиком, если хозяйка хочет удержать 120 евро за ремонт.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe a fault, argue with a landlord and stand up for yourself',
			es: 'Describir una avería, discutir con el casero y defender tus intereses',
			fr: 'Décrire une panne, discuter avec un propriétaire et défendre vos intérêts',
			de: 'Einen Defekt beschreiben, mit dem Vermieter streiten und Ihre Interessen vertreten',
			it: 'Descrivere un guasto, discutere con il proprietario e difendere i tuoi interessi',
			tr: 'Arızayı anlatmak, ev sahibiyle tartışmak ve çıkarlarınızı savunmak',
			ru: 'Описывать поломку, спорить с арендодателем и отстаивать свои интересы',
		}),
		systemPrompt:
			"The participant rents an apartment and told the landlady that the washing machine has broken. The scene opens as the participant lets her in at the front door; she wants to see the machine and suspects the participant used it wrong. Letting her in is the only predefined participant action; do not decide anything else for them. You play the landlady, with a consistent personality, a tight budget and suspicions about tenants. You decide what is actually wrong with the machine and keep it consistent. Examine it, argue about who is responsible, mention the deposit and react to the participant's arguments and proposals. Stay in character.",
	},*/
	/*{
		slug: 'move-out-inspection',
		medals: {
			A1: 'move-out-inspection/A1.webp',
			A2: 'move-out-inspection/A2.webp',
			B1: 'move-out-inspection/B1.webp',
			B2: 'move-out-inspection/B2.webp',
			C1: 'move-out-inspection/C1.webp',
		},
		groupSlug: 'home-and-everyday-life',
		title: localized({
			en: 'Moving Out and the Deposit',
			es: 'La mudanza y la fianza',
			fr: 'Le départ et la caution',
			de: 'Auszug und Kaution',
			it: 'Il trasloco e la cauzione',
			tr: 'Taşınma ve depozito',
			ru: 'Выезд и залог',
		}),
		description: localized({
			en: 'Moving-out day. The landlord inspects the empty apartment, finds a stain and a scratch on the floor and wants to keep part of the deposit.',
			es: 'Día de la mudanza. El casero revisa el piso vacío, encuentra una mancha y un arañazo en el suelo y quiere quedarse con parte de la fianza.',
			fr: 'Jour du départ. Le propriétaire inspecte l’appartement vide, trouve une tache et une rayure sur le sol et veut garder une partie de la caution.',
			de: 'Auszugstag. Der Vermieter prüft die leere Wohnung, findet einen Fleck und einen Kratzer im Boden und will einen Teil der Kaution behalten.',
			it: 'Il giorno del trasloco. Il proprietario controlla l’appartamento vuoto, trova una macchia e un graffio sul pavimento e vuole tenersi parte della cauzione.',
			tr: 'Taşınma günü. Ev sahibi boş daireyi inceliyor, bir leke ve yerde bir çizik buluyor ve depozitonun bir kısmını tutmak istiyor.',
			ru: 'День выезда. Хозяин осматривает пустую квартиру, находит пятно и царапину на полу и хочет оставить часть залога себе.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The landlord reads the original inspection report aloud and says the scratch is already listed',
			es: 'Por ejemplo: el casero lee en voz alta el informe inicial y dice que el arañazo ya aparece allí',
			fr: 'Par exemple : le propriétaire lit à voix haute l’état des lieux d’entrée et dit que la rayure y figure déjà',
			de: 'Zum Beispiel: Der Vermieter liest das Einzugsprotokoll vor und sagt, dass der Kratzer dort schon vermerkt ist',
			it: 'Per esempio: il proprietario legge ad alta voce il verbale iniziale e dice che il graffio era già segnalato',
			tr: 'Örneğin: ev sahibi taşınma tutanağını sesli okuyor ve çiziğin orada zaten kayıtlı olduğunu söylüyor',
			ru: 'Например: хозяин зачитывает акт приёма квартиры и говорит, что царапина уже была указана',
		}),
		conversationGoals: localizedList({
			en: [
				'Get the landlord to drop the charge for the scratch on the floor, which is already listed in the move-in report.',
				'Arrange to clean the stain off the wall this evening and hand over the keys tomorrow morning.',
			],
			es: [
				'Conseguir que el casero retire el cargo por el arañazo del suelo, que ya figura en el informe de entrada.',
				'Acordar que limpiarás la mancha de la pared esta noche y entregarás las llaves mañana por la mañana.',
			],
			fr: [
				'Faire annuler la retenue pour la rayure au sol, déjà notée dans l’état des lieux d’entrée.',
				'Convenir que vous enlèverez la tache du mur ce soir et remettrez les clés demain matin.',
			],
			de: [
				'Den Abzug für den Kratzer im Boden rückgängig machen lassen, da er schon im Einzugsprotokoll steht.',
				'Vereinbaren, dass Sie den Fleck an der Wand heute Abend entfernen und die Schlüssel morgen früh abgeben.',
			],
			it: [
				'Far annullare la trattenuta per il graffio sul pavimento, già segnalato nel verbale di consegna iniziale.',
				'Concordare di togliere la macchia dal muro stasera e riconsegnare le chiavi domani mattina.',
			],
			tr: [
				'Taşınma tutanağında zaten kayıtlı olan yerdeki çizik için yapılan kesintiyi iptal ettirmek.',
				'Duvardaki lekeyi bu akşam temizleyip anahtarları yarın sabah teslim etmek üzere anlaşmak.',
			],
			ru: [
				'Добиться отмены вычета за царапину на полу, которая уже отмечена в акте приёма квартиры.',
				'Договориться убрать пятно со стены сегодня вечером и сдать ключи завтра утром.',
			],
		}),
		trainedSkills: localized({
			en: 'Argue about money, refer to the contract and reach an agreement',
			es: 'Discutir sobre dinero, citar el contrato y llegar a un acuerdo',
			fr: 'Discuter d’argent, citer le bail et trouver un accord',
			de: 'Über Geld streiten, sich auf den Vertrag berufen und sich einigen',
			it: 'Discutere di soldi, citare il contratto e trovare un accordo',
			tr: 'Para konusunda tartışmak, sözleşmeye dayanmak ve anlaşmak',
			ru: 'Спорить о деньгах, ссылаться на договор и договариваться',
		}),
		systemPrompt:
			"It is moving-out day. The participant is in the empty apartment they have been renting, and the landlord is inspecting it before returning the deposit. You play the landlord, with a consistent personality. Point out a stain on a wall and a scratch on the floor and say you will keep part of the deposit. You decide what other damage you notice and keep the details consistent. React to the participant's arguments, references to the contract and offers as a real landlord would. Do not decide for the participant what they agree to. Stay in character.",
	},*/
	{
		slug: 'roommate-candidate',
		medals: {
			A1: 'roommate-candidate/A1.webp',
			A2: 'roommate-candidate/A2.webp',
			B1: 'roommate-candidate/B1.webp',
			B2: 'roommate-candidate/B2.webp',
			C1: 'roommate-candidate/C1.webp',
		},
		groupSlug: 'home-and-everyday-life',
		title: localized({
			en: 'Looking for a Flatmate',
			es: 'Buscando compañero de piso',
			fr: 'Chercher un colocataire',
			de: 'Mitbewohner gesucht',
			it: 'Cercasi coinquilino',
			tr: 'Ev arkadaşı arıyoruz',
			ru: 'Ищем соседа',
		}),
		description: localized({
			en: 'You’re looking for a flatmate. A candidate who answered your ad wants to see the room and asks what the house rules are.',
			es: 'Buscas compañero de piso. Alguien que ha respondido a tu anuncio quiere ver la habitación y pregunta por las normas de la casa.',
			fr: 'Vous cherchez un colocataire. Une personne qui a répondu à votre annonce veut voir la chambre et demande quelles sont les règles.',
			de: 'Sie suchen einen Mitbewohner. Jemand, der sich auf Ihre Anzeige gemeldet hat, möchte das Zimmer sehen und fragt nach den Hausregeln.',
			it: 'Cerchi un coinquilino. Una persona che ha risposto al tuo annuncio vuole vedere la stanza e chiede quali sono le regole di casa.',
			tr: 'Ev arkadaşı arıyorsunuz. İlanınıza başvuran biri odayı görmek istiyor ve ev kurallarını soruyor.',
			ru: 'Вы ищете соседа в квартиру. Кандидат по объявлению хочет посмотреть комнату и спрашивает, какие у вас правила.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The prospective roommate asks where to practise the violin',
			es: 'Por ejemplo: la persona interesada en la habitación pregunta dónde puede practicar con el violín',
			fr: 'Par exemple : la personne qui visite la chambre demande où elle pourrait jouer du violon',
			de: 'Zum Beispiel: Der Interessent fragt, wo er Geige üben kann',
			it: 'Per esempio: la persona interessata alla stanza chiede dove potrebbe esercitarsi al violino',
			tr: 'Örneğin: odaya talip olan kişi nerede keman çalışabileceğini soruyor',
			ru: 'Например: кандидат в соседи спрашивает, где можно репетировать на скрипке',
		}),
		conversationGoals: localizedList({
			en: [
				'Agree on a one-month trial with the prospective flatmate at €450 including bills.',
				'Find out whether the prospective flatmate can keep the flat quiet from 9 a.m. to noon while you work from home.',
			],
			es: [
				'Acordar con la persona interesada un mes de prueba por 450 euros, con los gastos incluidos.',
				'Averiguar si puede mantener el silencio de nueve de la mañana a mediodía mientras trabajas desde casa.',
			],
			fr: [
				'Convenir avec la personne intéressée d’un mois d’essai à 450 euros, charges comprises.',
				'Vérifier si la personne peut éviter de faire du bruit de 9 h à midi pendant que vous télétravaillez.',
			],
			de: [
				'Mit der Person, die das Zimmer besichtigt, einen Probemonat für 450 Euro inklusive Nebenkosten vereinbaren.',
				'Klären, ob die Person von 9 Uhr bis mittags für Ruhe sorgen kann, während Sie von zu Hause arbeiten.',
			],
			it: [
				'Concordare con la persona interessata un mese di prova a 450 euro, bollette incluse.',
				'Capire se la persona può rispettare il silenzio dalle nove a mezzogiorno mentre lavori da casa.',
			],
			tr: [
				'Odayla ilgilenen kişiyle faturalar dâhil 450 avroya bir aylık deneme süresi konusunda anlaşmak.',
				'Evden çalıştığınız için sabah dokuzdan öğlene kadar evin sessiz kalmasının aday için sorun olup olmadığını öğrenmek.',
			],
			ru: [
				'Договориться с кандидатом о пробном месяце проживания за 450 евро, включая коммунальные услуги.',
				'Узнать, сможет ли кандидат соблюдать тишину с девяти утра до полудня, пока вы работаете из дома.',
			],
		}),
		trainedSkills: localized({
			en: 'Ask questions, explain the rules and make a decision',
			es: 'Hacer preguntas, explicar las normas y tomar una decisión',
			fr: 'Poser des questions, expliquer les règles et prendre une décision',
			de: 'Fragen stellen, Regeln erklären und eine Entscheidung treffen',
			it: 'Fare domande, spiegare le regole e prendere una decisione',
			tr: 'Soru sormak, kuralları anlatmak ve karar vermek',
			ru: 'Задавать вопросы, рассказывать о правилах и принимать решение',
		}),
		systemPrompt:
			"The participant rents an apartment and is looking for a flatmate. A candidate who answered the ad arrives at the door, asks to see the room and wants to know the house rules. You play the candidate, with a consistent personality, lifestyle and habits; you decide what they reveal or keep quiet about. React to the tour and the rules, ask your own questions and negotiate the rent if it fits your character. Let the participant decide whether to accept you. Do not invent the participant's rules. Stay in character.",
	},
	/*{
		slug: 'dorm-roommate-rules',
		medals: {
			A1: 'dorm-roommate-rules/A1.webp',
			A2: 'dorm-roommate-rules/A2.webp',
			B1: 'dorm-roommate-rules/B1.webp',
			B2: 'dorm-roommate-rules/B2.webp',
			C1: 'dorm-roommate-rules/C1.webp',
		},
		groupSlug: 'home-and-everyday-life',
		title: localized({
			en: 'A Dorm Roommate',
			es: 'Compartir habitación en la residencia',
			fr: 'Partager une chambre en résidence',
			de: 'Ein Zimmer im Wohnheim teilen',
			it: 'Dividere la stanza allo studentato',
			tr: 'Yurttaki oda arkadaşı',
			ru: 'Сосед по общежитию',
		}),
		description: localized({
			en: 'Moving-in day at the dorm. Your roommate has already unpacked and wants to set the rules straight away: lights out at ten and no guests.',
			es: 'Día de entrada en la residencia. La persona con quien compartes habitación ya ha deshecho la maleta y quiere fijar las normas enseguida: luces apagadas a las diez y nada de visitas.',
			fr: 'Jour d’arrivée en résidence. La personne qui partage votre chambre a déjà défait ses valises et veut fixer les règles tout de suite : extinction des feux à dix heures et pas d’invités.',
			de: 'Einzugstag im Wohnheim. Die Person, mit der Sie das Zimmer teilen, hat schon ausgepackt und will sofort Regeln festlegen: Licht aus um zehn und keine Gäste.',
			it: 'Giorno di arrivo allo studentato. La persona con cui dividi la stanza ha già disfatto la valigia e vuole fissare subito le regole: luci spente alle dieci e niente ospiti.',
			tr: 'Yurda taşınma günü. Oda arkadaşınız eşyalarını çoktan yerleştirmiş ve hemen kuralları belirlemek istiyor: saat onda ışıklar kapanacak ve misafir yok.',
			ru: 'День заезда в общежитие. Сосед по комнате уже распаковался и сразу предлагает договориться: отбой в десять и никаких гостей.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The roommate suggests a weekly rota for cleaning the room',
			es: 'Por ejemplo: el compañero de cuarto propone turnos semanales para limpiar',
			fr: 'Par exemple : le colocataire propose un roulement hebdomadaire pour le ménage',
			de: 'Zum Beispiel: Der Zimmergenosse schlägt einen wöchentlichen Putzplan vor',
			it: 'Per esempio: il compagno di stanza propone turni settimanali di pulizia',
			tr: 'Örneğin: oda arkadaşı haftalık temizlik sırası öneriyor',
			ru: 'Например: сосед предлагает убирать комнату по очереди каждую неделю',
		}),
		conversationGoals: localizedList({
			en: [
				'Agree that you can read by the desk lamp after 10 p.m. while your roommate sleeps.',
				'Arrange for a classmate to visit on Saturday from 2 to 4 p.m. so you can study for an exam together.',
			],
			es: [
				'Acordar que puedas leer con la lámpara de escritorio después de las diez de la noche mientras tu compañero de cuarto duerme.',
				'Acordar que una compañera de clase pueda ir el sábado de dos a cuatro de la tarde para preparar un examen contigo.',
			],
			fr: [
				'Convenir que vous pourrez lire à la lampe de bureau après 22 h pendant que votre colocataire dort.',
				'Convenir qu’une camarade de classe pourra venir samedi de 14 h à 16 h pour réviser un examen avec vous.',
			],
			de: [
				'Vereinbaren, dass Sie nach 22 Uhr mit der Schreibtischlampe lesen können, während die andere Person im Zimmer schläft.',
				'Vereinbaren, dass eine Kommilitonin am Samstag von 14 bis 16 Uhr zum gemeinsamen Lernen für eine Prüfung vorbeikommen darf.',
			],
			it: [
				'Concordare di poter leggere con la lampada da scrivania dopo le dieci di sera mentre l’altra persona dorme.',
				'Concordare che una compagna di corso possa venire sabato dalle due alle quattro del pomeriggio per preparare insieme un esame.',
			],
			tr: [
				'Oda arkadaşınız uyurken akşam ondan sonra masa lambasıyla kitap okuyabilmek için anlaşmak.',
				'Sınava birlikte çalışmak için bir sınıf arkadaşınızın cumartesi günü öğleden sonra ikiden dörde kadar gelebilmesi konusunda anlaşmak.',
			],
			ru: [
				'Договориться, что после десяти вечера можно читать при настольной лампе, пока сосед спит.',
				'Договориться о визите одногруппницы в субботу с двух до четырёх дня, чтобы вместе подготовиться к экзамену.',
			],
		}),
		trainedSkills: localized({
			en: 'Agree on house rules and talk about your habits',
			es: 'Acordar normas de convivencia y hablar de tus costumbres',
			fr: 'Fixer des règles de vie commune et parler de vos habitudes',
			de: 'Regeln fürs Zusammenleben vereinbaren und über Ihre Gewohnheiten sprechen',
			it: 'Concordare le regole di convivenza e parlare delle tue abitudini',
			tr: 'Birlikte yaşam kurallarında anlaşmak ve alışkanlıklarınızı anlatmak',
			ru: 'Договариваться о правилах совместной жизни и рассказывать о своих привычках',
		}),
		systemPrompt:
			"It is moving-in day at a student dormitory. The participant enters their room and finds their new roommate, of the same gender as the participant, already unpacked. The roommate greets them and immediately wants to agree on rules: lights out at ten and no guests. You play the roommate, with a consistent personality and habits, and, when needed, the dorm warden. React to the participant's habits and proposals, negotiate and let the relationship develop from the conversation. Do not decide for the participant what they agree to. Stay in character.",
	},*/
]
