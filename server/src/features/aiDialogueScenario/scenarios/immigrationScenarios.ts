import { AiDialogueScenarioSeedData, localized, localizedList } from '../common'

/**
 * Добавляет к промпту общее для группы правило о стране переезда и языке.
 * Страну задаёт пользователь в пожеланиях; визовые требования — типовые, без точных сумм и сроков.
 */
function withImmigrationCountryRule(scenarioPrompt: string): string {
	return `${scenarioPrompt} The destination country is not fixed by this scenario: use the country from the participant's wishes; if they did not name one, choose a country where the dialogue language is spoken. Everyone in the scene speaks the dialogue language with the participant, even if the country has another official language. Keep immigration, visa and document requirements realistic but generic: do not state exact fees, amounts, deadlines or processing times as facts.`
}

export const immigrationScenarios: AiDialogueScenarioSeedData[] = [
	{
		slug: 'visa-interview',
		groupSlug: 'immigration',
		title: localized({
			en: 'Visa Interview at the Embassy',
			es: 'Entrevista en la embajada',
			fr: 'Entretien à l’ambassade',
			de: 'Visumgespräch in der Botschaft',
			it: 'Colloquio in ambasciata',
			tr: 'Elçilikte vize mülakatı',
			ru: 'Собеседование в посольстве',
		}),
		description: localized({
			en: 'You have come to the embassy of the country you plan to move to. The consular officer behind the glass asks about the purpose of your trip, your job and your finances.',
			es: 'Has venido a la embajada del país al que piensas mudarte. El funcionario consular, tras el cristal, te pregunta por el motivo del viaje, tu trabajo y tu dinero.',
			fr: 'Vous vous présentez à l’ambassade du pays où vous comptez vous installer. Derrière la vitre, l’agent consulaire vous interroge sur le but du voyage, votre travail et vos moyens.',
			de: 'Sie sind in der Botschaft des Landes, in das Sie ziehen möchten. Der Konsularbeamte hinter der Glasscheibe fragt nach dem Reisezweck, Ihrer Arbeit und Ihren Finanzen.',
			it: 'Sei all’ambasciata del paese in cui vuoi trasferirti. Il funzionario consolare dietro il vetro ti chiede lo scopo del viaggio, il lavoro e le tue finanze.',
			tr: 'Taşınmayı planladığınız ülkenin elçiliğindesiniz. Camın arkasındaki konsolosluk görevlisi seyahatin amacını, işinizi ve maddi durumunuzu soruyor.',
			ru: 'Вы пришли в посольство страны, куда собираетесь переехать. Консул за стеклом расспрашивает о цели поездки, работе и деньгах.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The consular officer asks the same question in three different ways',
			es: 'Por ejemplo: el cónsul hace la misma pregunta de tres maneras distintas',
			fr: 'Par exemple : le consul pose la même question de trois façons différentes',
			de: 'Zum Beispiel: Der Konsularbeamte stellt dieselbe Frage auf drei verschiedene Arten',
			it: 'Per esempio: il console fa la stessa domanda in tre modi diversi',
			tr: 'Örneğin: konsolos aynı soruyu üç farklı şekilde soruyor',
			ru: 'Например: консул задаёт один и тот же вопрос тремя разными способами',
		}),
		conversationGoals: localizedList({
			en: [
				'Complete a work visa interview with a one-year contract for a job as a designer.',
				'Find out whether the consular officer will accept a digital copy of your employer’s letter while the original is in the post.',
			],
			es: [
				'Hacer la entrevista para el visado de trabajo con un contrato de un año en el sector del diseño.',
				'Averiguar si el personal consular acepta una copia digital de la carta de tu empresa mientras el original está en camino.',
			],
			fr: [
				'Passer l’entretien pour un visa de travail avec un contrat d’un an dans le design.',
				'Vérifier si l’agent consulaire accepte une copie numérique de la lettre de votre employeur en attendant l’original.',
			],
			de: [
				'Das Gespräch für ein Arbeitsvisum mit einem einjährigen Vertrag im Designbereich führen.',
				'Klären, ob die Konsularstelle eine digitale Kopie des Arbeitgeberschreibens akzeptiert, solange das Original unterwegs ist.',
			],
			it: [
				'Fare il colloquio per il visto di lavoro con un contratto di un anno nel settore del design.',
				'Capire se il funzionario consolare accetta una copia digitale della lettera del datore di lavoro mentre l’originale è in viaggio.',
			],
			tr: [
				'Bir yıllık tasarımcı sözleşmenizle çalışma vizesi görüşmesine girmek.',
				'Aslı henüz yoldayken konsolosluk görevlisinin işveren mektubunun dijital kopyasını kabul edip etmeyeceğini öğrenmek.',
			],
			ru: [
				'Пройти собеседование на рабочую визу с годовым контрактом на работу дизайнером.',
				'Выяснить, примет ли консул электронную копию письма от работодателя, пока оригинал ещё в пути.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk confidently about your plans, work and money in an official interview',
			es: 'Hablar con seguridad de tus planes, tu trabajo y tu dinero en una entrevista oficial',
			fr: 'Parler avec assurance de vos projets, de votre travail et de votre argent lors d’un entretien officiel',
			de: 'In einem offiziellen Gespräch sicher über Pläne, Arbeit und Geld sprechen',
			it: 'Parlare con sicurezza di progetti, lavoro e soldi in un colloquio ufficiale',
			tr: 'Resmî bir mülakatta planlarınızı, işinizi ve paranızı güvenle anlatmak',
			ru: 'Уверенно рассказывать о своих планах, работе и деньгах на официальном собеседовании',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant has come to the embassy or consulate of the country they plan to move to for a visa interview. You play the consular officer sitting behind a glass window, with a consistent personality. Greet them, ask for their passport and application, and interview them about the purpose of the move, their job or studies, their finances and family ties, one or two questions at a time. React to vague or inconsistent answers as a real officer would and ask follow-up questions. Do not decide in advance whether the visa will be granted; let the outcome depend on the conversation. Do not invent the participant's answers or documents. Stay in character.",
		),
	},
	/*{
		slug: 'airport-check-in',
		groupSlug: 'immigration',
		title: localized({
			en: 'Checking In for the Flight',
			es: 'Facturación del vuelo',
			fr: 'Enregistrement du vol',
			de: 'Check-in für den Flug',
			it: 'Check-in del volo',
			tr: 'Uçuş için check-in',
			ru: 'Регистрация на рейс',
		}),
		description: localized({
			en: 'You are flying to your new country and come up to the check-in desk. An airline agent checks you in for the flight.',
			es: 'Vuelas a tu nuevo país y te acercas al mostrador de facturación. Un empleado de la aerolínea te registra en el vuelo.',
			fr: 'Vous partez pour votre nouveau pays et vous approchez du comptoir d’enregistrement. Un agent de la compagnie vous enregistre sur le vol.',
			de: 'Sie fliegen in Ihr neues Land und gehen zum Check-in-Schalter. Ein Mitarbeiter der Fluggesellschaft checkt Sie ein.',
			it: 'Stai volando nel tuo nuovo paese e ti avvicini al banco del check-in. Un addetto della compagnia aerea ti registra sul volo.',
			tr: 'Yeni ülkenize uçuyorsunuz ve check-in bankosuna yaklaşıyorsunuz. Havayolu görevlisi uçuş kaydınızı yapıyor.',
			ru: 'Вы улетаете в новую страну и подходите к стойке регистрации. Сотрудник авиакомпании оформляет вас на рейс.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The bag drop belt stops and the agent sends bags to another counter',
			es: 'Por ejemplo: la cinta de equipajes se para y el agente deriva las maletas a otro mostrador',
			fr: 'Par exemple : le tapis à bagages s’arrête et l’agent renvoie les valises vers un autre comptoir',
			de: 'Zum Beispiel: Das Gepäckband bleibt stehen, und der Mitarbeiter verweist für die Koffer an einen anderen Schalter',
			it: 'Per esempio: il nastro dei bagagli si ferma e l’addetto manda le valigie a un altro banco',
			tr: 'Örneğin: bagaj bandı duruyor, görevli valizleri başka bir kontuara yönlendiriyor',
			ru: 'Например: багажная лента останавливается, и сотрудник отправляет чемоданы к другой стойке',
		}),
		conversationGoals: localizedList({
			en: [
				'Check in a 24 kg suitcase without paying extra when your allowance is 23 kg.',
				'Get an aisle seat so you can get up more easily during the eight-hour flight.',
			],
			es: [
				'Facturar una maleta de 24 kg sin pagar de más cuando tu límite es de 23 kg.',
				'Conseguir un asiento de pasillo para poder levantarte con más facilidad durante el vuelo de ocho horas.',
			],
			fr: [
				'Enregistrer une valise de 24 kg sans supplément alors que votre franchise est de 23 kg.',
				'Obtenir une place côté couloir pour pouvoir vous lever plus facilement pendant le vol de huit heures.',
			],
			de: [
				'Einen 24 kg schweren Koffer ohne Aufpreis aufgeben, obwohl Ihr Freigepäck auf 23 kg begrenzt ist.',
				'Einen Gangplatz bekommen, damit Sie während des achtstündigen Flugs leichter aufstehen können.',
			],
			it: [
				'Imbarcare una valigia di 24 kg senza pagare un supplemento con un limite di 23 kg.',
				'Ottenere un posto sul corridoio per alzarti più facilmente durante il volo di otto ore.',
			],
			tr: [
				'Bagaj hakkınız 23 kiloyken 24 kiloluk valizinizi ek ücret ödemeden teslim etmek.',
				'Sekiz saatlik uçuşta daha rahat kalkabilmek için koridor kenarında bir koltuk almak.',
			],
			ru: [
				'Сдать чемодан без доплаты. Сейчас он весит 24 кг при оплаченном лимите 23 кг.',
				'Получить место у прохода, чтобы было проще вставать во время восьмичасового перелёта.',
			],
		}),
		trainedSkills: localized({
			en: 'Sort out luggage, seats and documents before a flight',
			es: 'Resolver cuestiones de equipaje, asiento y documentos antes de un vuelo',
			fr: 'Régler les questions de bagages, de place et de documents avant un vol',
			de: 'Fragen zu Gepäck, Sitzplatz und Dokumenten vor dem Flug klären',
			it: 'Risolvere questioni di bagagli, posto e documenti prima di un volo',
			tr: 'Uçuştan önce bagaj, koltuk ve belge meselelerini halletmek',
			ru: 'Решать вопросы с багажом, местом и документами перед вылетом',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant is at an airport check-in desk with their luggage, about to fly to the country they are moving to. You play the airline check-in agent, with a consistent personality. Greet them and start the check-in by asking for their passport and booking. You choose what comes up at this check-in, such as baggage weight, seat choice, hand luggage or questions about travel documents, and let the situation develop from the participant's answers. Do not decide for the participant how much luggage they have or what they choose. Stay in character.",
		),
	},*/
	/*{
		slug: 'departure-passport-control',
		groupSlug: 'immigration',
		title: localized({
			en: 'Passport Control on Departure',
			es: 'Control de pasaportes a la salida',
			fr: 'Contrôle des passeports au départ',
			de: 'Passkontrolle bei der Ausreise',
			it: 'Controllo passaporti in partenza',
			tr: 'Gidişte pasaport kontrolü',
			ru: 'Паспортный контроль на вылете',
		}),
		description: localized({
			en: 'You are leaving the country for good. A border officer flips through your passport and asks questions.',
			es: 'Te vas del país para siempre. Un agente de fronteras hojea tu pasaporte y te hace preguntas.',
			fr: 'Vous quittez le pays pour de bon. Un agent de la police aux frontières feuillette votre passeport et vous pose des questions.',
			de: 'Sie verlassen das Land für immer. Ein Grenzbeamter blättert in Ihrem Pass und stellt Fragen.',
			it: 'Lasci il paese per sempre. Un agente di frontiera sfoglia il tuo passaporto e ti fa delle domande.',
			tr: 'Ülkeden temelli ayrılıyorsunuz. Sınır görevlisi pasaportunuzu karıştırıp sorular soruyor.',
			ru: 'Вы улетаете из страны насовсем. Пограничник листает ваш паспорт и задаёт вопросы.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The passport scanner breaks and the officer checks documents by hand',
			es: 'Por ejemplo: el lector de pasaportes se avería y el agente revisa los documentos a mano',
			fr: 'Par exemple : le lecteur de passeports tombe en panne et l’agent vérifie les documents à la main',
			de: 'Zum Beispiel: Der Passscanner fällt aus, und der Beamte prüft die Dokumente von Hand',
			it: 'Per esempio: il lettore dei passaporti si guasta e l’agente controlla i documenti a mano',
			tr: 'Örneğin: pasaport okuyucu bozuluyor, görevli belgeleri elle kontrol ediyor',
			ru: 'Например: сканер паспортов ломается, и пограничник проверяет документы вручную',
		}),
		conversationGoals: localizedList({
			en: ['Clear departure passport control on your way to a two-year master’s programme in architecture.'],
			es: ['Pasar el control de pasaportes de salida de camino a un máster de dos años en arquitectura.'],
			fr: [
				'Passer le contrôle des passeports au départ pour aller suivre un master de deux ans en architecture.',
			],
			de: [
				'Bei der Ausreise auf dem Weg zu einem zweijährigen Masterstudium in Architektur durch die Passkontrolle kommen.',
			],
			it: [
				'Superare il controllo passaporti alla partenza per un corso di laurea magistrale di due anni in architettura.',
			],
			tr: ['İki yıllık mimarlık yüksek lisansı için yola çıkarken çıkış pasaport kontrolünden geçmek.'],
			ru: ['Пройти паспортный контроль перед вылетом на двухлетнюю магистратуру по архитектуре.'],
		}),
		trainedSkills: localized({
			en: 'Answer a border officer’s questions about your trip briefly and calmly',
			es: 'Responder breve y tranquilamente a las preguntas del agente de fronteras sobre tu viaje',
			fr: 'Répondre brièvement et calmement aux questions de l’agent sur votre voyage',
			de: 'Kurz und ruhig auf die Fragen des Grenzbeamten zur Reise antworten',
			it: 'Rispondere in modo breve e calmo alle domande dell’agente sul viaggio',
			tr: 'Sınır görevlisinin seyahatle ilgili sorularına kısa ve sakin cevap vermek',
			ru: 'Коротко и спокойно отвечать на вопросы пограничника о поездке',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant is at departure passport control in an airport of the country they are leaving, flying to the country they are moving to. You play the border officer in the booth, with a consistent personality. Take their passport, flip through it and ask where they are going, why and for how long, one or two questions at a time. Ask natural follow-up questions based on their answers and documents. Do not invent the participant's answers or decide the outcome in advance. Stay in character.",
		),
	},*/
	/*{
		slug: 'plane-seatmate-emigration',
		groupSlug: 'immigration',
		title: localized({
			en: 'Seatmate on the Plane',
			es: 'Compañero de asiento en el avión',
			fr: 'Voisin de siège dans l’avion',
			de: 'Sitznachbar im Flugzeug',
			it: 'Vicino di posto in aereo',
			tr: 'Uçaktaki yol arkadaşı',
			ru: 'Попутчик в самолёте',
		}),
		description: localized({
			en: 'The person next to you on the plane has lived for years in the country you are flying to and is happy to tell you what life there is like.',
			es: 'La persona sentada a tu lado en el avión lleva años viviendo en el país al que vas y te cuenta con gusto cómo es la vida allí.',
			fr: 'La personne assise à côté de vous dans l’avion vit depuis des années dans le pays où vous allez et vous raconte volontiers la vie là-bas.',
			de: 'Ihr Sitznachbar im Flugzeug lebt seit Jahren in dem Land, in das Sie fliegen, und erzählt gern, wie das Leben dort ist.',
			it: 'La persona seduta accanto a te in aereo vive da anni nel paese dove stai andando e ti racconta volentieri com’è la vita lì.',
			tr: 'Uçakta yanınızda oturan kişi, gittiğiniz ülkede yıllardır yaşıyor ve oradaki hayatı seve seve anlatıyor.',
			ru: 'Рядом с вами в самолёте сидит человек, который давно живёт в стране, куда вы летите. Он охотно рассказывает, как там живётся.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The seatmate works at a local library and shares tips for newcomers',
			es: 'Por ejemplo: la persona del asiento de al lado trabaja en una biblioteca y da consejos a los recién llegados',
			fr: 'Par exemple : la voisine de siège travaille dans une bibliothèque locale et donne des conseils aux nouveaux arrivants',
			de: 'Zum Beispiel: Die Sitznachbarin arbeitet in einer örtlichen Bibliothek und gibt Tipps für Neuankömmlinge',
			it: 'Per esempio: la vicina di posto lavora in una biblioteca del posto e dà consigli ai nuovi arrivati',
			tr: 'Örneğin: yan koltuktaki yolcu yerel bir kütüphanede çalışıyor ve yeni gelenlere tavsiyeler veriyor',
			ru: 'Например: попутчица работает в местной библиотеке и даёт советы тем, кто только переехал',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out from your seatmate roughly how much it costs to rent a one-bedroom flat in the capital.',
				'Find out whether many people from your country live in the capital and whether there are meetups where you could get to know them.',
			],
			es: [
				'Averiguar con la persona que viaja a tu lado cuánto cuesta aproximadamente alquilar un piso de un dormitorio en la capital.',
				'Averiguar si en la capital vive mucha gente de tu país y si hay encuentros para conocerla.',
			],
			fr: [
				'Demander à la personne assise à côté de vous combien coûte environ la location d’un appartement avec une chambre dans la capitale.',
				'Savoir si beaucoup de personnes de votre pays vivent dans la capitale et si des rencontres y sont organisées.',
			],
			de: [
				'Von der Person neben Ihnen erfahren, wie hoch die Miete für eine Wohnung mit einem Schlafzimmer in der Hauptstadt ungefähr ist.',
				'Erfahren, ob viele Menschen aus Ihrem Herkunftsland in der Hauptstadt leben und ob es dort Treffen für sie gibt.',
			],
			it: [
				'Scoprire da chi viaggia accanto a te quanto costa più o meno affittare un appartamento con una camera da letto nella capitale.',
				'Capire se nella capitale vivono molte persone del tuo paese e se si organizzano incontri per conoscerle.',
			],
			tr: [
				'Yanınızdaki yolcudan başkentte bir yatak odalı dairelerin yaklaşık kira bedelini öğrenmek.',
				'Başkentte ülkenizden gelen çok kişi olup olmadığını ve onlarla tanışabileceğiniz buluşmalar düzenlenip düzenlenmediğini öğrenmek.',
			],
			ru: [
				'Узнать у попутчика, сколько примерно стоит снимать квартиру с одной спальней в столице.',
				'Узнать, много ли в столице людей из вашей страны и есть ли встречи, на которых можно с ними познакомиться.',
			],
		}),
		trainedSkills: localized({
			en: 'Keep up small talk and ask about life in another country',
			es: 'Mantener una charla informal y preguntar por la vida en otro país',
			fr: 'Entretenir une conversation légère et se renseigner sur la vie dans un autre pays',
			de: 'Smalltalk führen und nach dem Leben in einem anderen Land fragen',
			it: 'Fare conversazione e chiedere della vita in un altro paese',
			tr: 'Sohbeti sürdürmek ve başka bir ülkedeki hayatı sormak',
			ru: 'Поддерживать светскую беседу и расспрашивать о жизни в другой стране',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant is on a plane flying to the country they are moving to. The passenger in the next seat has lived in that country for many years and starts a friendly conversation. You play this seatmate, with a consistent personality, background and opinions. Share your impressions of everyday life there, good and bad, when the conversation leads to it, and show interest in the participant. Do not lecture: respond to what the participant says and asks, and let them steer the conversation. Do not invent the participant's plans or background. Stay in character.",
		),
	},*/
	/*{
		slug: 'arrival-passport-control',
		groupSlug: 'immigration',
		title: localized({
			en: 'Passport Control on Arrival',
			es: 'Control de pasaportes a la llegada',
			fr: 'Contrôle des passeports à l’arrivée',
			de: 'Passkontrolle bei der Einreise',
			it: 'Controllo passaporti all’arrivo',
			tr: 'Varışta pasaport kontrolü',
			ru: 'Паспортный контроль по прилёте',
		}),
		description: localized({
			en: 'You have landed in your new country. The border officer asks about the purpose of your stay, where you will live and whether you have a return ticket.',
			es: 'Has aterrizado en tu nuevo país. El agente de fronteras te pregunta el motivo de tu estancia, dónde vivirás y si tienes billete de vuelta.',
			fr: 'Vous avez atterri dans votre nouveau pays. L’agent vous demande le motif de votre séjour, où vous allez vivre et si vous avez un billet retour.',
			de: 'Sie sind in Ihrem neuen Land gelandet. Der Grenzbeamte fragt nach dem Zweck des Aufenthalts, wo Sie wohnen werden und ob Sie ein Rückflugticket haben.',
			it: 'L’aereo è atterrato nel tuo nuovo paese. L’agente ti chiede il motivo del soggiorno, dove vivrai e se hai il biglietto di ritorno.',
			tr: 'Yeni ülkenize indiniz. Sınır görevlisi kalış amacınızı, nerede yaşayacağınızı ve dönüş biletiniz olup olmadığını soruyor.',
			ru: 'Вы прилетели в новую страну. Офицер на границе спрашивает о цели приезда, где будете жить и есть ли обратный билет.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The officer explains that visas are checked at a separate desk and gives directions',
			es: 'Por ejemplo: el agente explica que los visados se revisan en otro mostrador e indica cómo llegar',
			fr: 'Par exemple : l’agent explique que les visas sont vérifiés à un autre guichet et indique comment s’y rendre',
			de: 'Zum Beispiel: Der Beamte erklärt, dass Visa an einem anderen Schalter geprüft werden, und beschreibt den Weg dorthin',
			it: 'Per esempio: l’agente spiega che i visti si controllano a un altro sportello e indica come arrivarci',
			tr: 'Örneğin: görevli vizelerin ayrı bir gişede kontrol edildiğini söylüyor ve oraya nasıl gidileceğini tarif ediyor',
			ru: 'Например: пограничник объясняет, что визы проверяют у отдельной стойки, и рассказывает, как туда пройти',
		}),
		conversationGoals: localizedList({
			en: [
				'Clear arrival passport control on a work visa. You have a one-year contract and a hotel booking for the first seven nights.',
				'Clear passport control on a student visa. You have an admission letter for a one-year course and a room booked in a student residence for the semester.',
			],
			es: [
				'Pasar el control de pasaportes de entrada con un visado de trabajo. Tienes un contrato de un año y una reserva de hotel para las primeras siete noches.',
				'Pasar el control de pasaportes con un visado de estudiante. Tienes una carta de admisión a un curso de un año y una habitación reservada en la residencia para el semestre.',
			],
			fr: [
				'Passer le contrôle des passeports à l’arrivée avec un visa de travail. Vous avez un contrat d’un an et une réservation d’hôtel pour les sept premières nuits.',
				'Passer le contrôle des passeports avec un visa étudiant. Vous avez une lettre d’admission à une formation d’un an et une chambre réservée en résidence universitaire pour le semestre.',
			],
			de: [
				'Mit einem Arbeitsvisum durch die Passkontrolle bei der Einreise kommen. Sie haben einen Jahresvertrag und ein Hotel für die ersten sieben Nächte gebucht.',
				'Mit einem Studentenvisum durch die Passkontrolle kommen. Sie haben eine Zulassung für einen einjährigen Studiengang und für das Semester ein Zimmer im Wohnheim gebucht.',
			],
			it: [
				'Superare il controllo passaporti all’arrivo con un visto di lavoro. Hai un contratto di un anno e una prenotazione in hotel per le prime sette notti.',
				'Superare il controllo passaporti con un visto per studio. Hai una lettera di ammissione a un corso di un anno e una stanza prenotata nella residenza universitaria per il semestre.',
			],
			tr: [
				'Çalışma vizesiyle varışta pasaport kontrolünden geçmek. Bir yıllık sözleşmeniz ve ilk yedi gece için otel rezervasyonunuz var.',
				'Öğrenci vizesiyle pasaport kontrolünden geçmek. Bir yıllık programa kabul mektubunuz ve dönem boyunca yurtta kalmak için oda rezervasyonunuz var.',
			],
			ru: [
				'Пройти паспортный контроль по рабочей визе. У вас контракт на год и бронь отеля на первые семь ночей.',
				'Пройти паспортный контроль по студенческой визе. У вас письмо о зачислении на годичную программу и бронь комнаты в общежитии на семестр.',
			],
		}),
		trainedSkills: localized({
			en: 'Explain to a border officer why you have come and for how long',
			es: 'Explicar al agente de fronteras por qué has venido y para cuánto tiempo',
			fr: 'Expliquer à l’agent pourquoi vous êtes là et pour combien de temps',
			de: 'Dem Grenzbeamten erklären, warum Sie gekommen sind und wie lange Sie bleiben',
			it: 'Spiegare all’agente perché sei qui e per quanto tempo',
			tr: 'Sınır görevlisine neden geldiğinizi ve ne kadar kalacağınızı açıklamak',
			ru: 'Объяснять пограничнику, зачем вы приехали и надолго ли',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant has just landed in the country they are moving to and is at arrival passport control. You play the border officer, with a consistent personality. Ask for their passport and documents and question them about the purpose of their stay, where they will live, how they will support themselves and whether they have a return or onward ticket, one or two questions at a time. Ask follow-up questions when answers are unclear. Do not invent the participant's answers or documents, and do not decide the outcome in advance. Stay in character.",
		),
	},*/
	/*{
		slug: 'airport-taxi-to-city',
		groupSlug: 'immigration',
		title: localized({
			en: 'Taxi from the Airport',
			es: 'Taxi desde el aeropuerto',
			fr: 'Taxi depuis l’aéroport',
			de: 'Taxi vom Flughafen',
			it: 'Taxi dall’aeroporto',
			tr: 'Havalimanından taksi',
			ru: 'Такси из аэропорта',
		}),
		description: localized({
			en: 'You have walked out of the airport in your new country and get into a taxi. The driver checks the address and the fare.',
			es: 'Has salido del aeropuerto de tu nuevo país y subes a un taxi. El conductor confirma la dirección y la tarifa.',
			fr: 'Vous sortez de l’aéroport de votre nouveau pays et montez dans un taxi. Le chauffeur vérifie l’adresse et le tarif.',
			de: 'Sie verlassen den Flughafen Ihres neuen Landes und steigen in ein Taxi. Der Fahrer klärt Adresse und Fahrpreis.',
			it: 'Esci dall’aeroporto del tuo nuovo paese e sali su un taxi. L’autista chiede l’indirizzo e la tariffa.',
			tr: 'Yeni ülkenizde havalimanından çıkıp bir taksiye biniyorsunuz. Şoför adresi ve ücreti netleştiriyor.',
			ru: 'Вы вышли из аэропорта в новой стране и садитесь в такси. Водитель уточняет адрес и тариф.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The road into town is closed, and the driver offers two detours',
			es: 'Por ejemplo: la carretera a la ciudad está cortada y el conductor propone dos desvíos',
			fr: 'Par exemple : la route vers la ville est fermée et le chauffeur propose deux itinéraires de déviation',
			de: 'Zum Beispiel: Die Straße in die Stadt ist gesperrt, und der Fahrer schlägt zwei Umleitungen vor',
			it: 'Per esempio: la strada per la città è chiusa e il tassista propone due percorsi alternativi',
			tr: 'Örneğin: şehre giden yol kapalı, şoför iki alternatif güzergâh öneriyor',
			ru: 'Например: дорога в город перекрыта, и водитель предлагает два маршрута в объезд',
		}),
		conversationGoals: localizedList({
			en: [
				'Agree on a fixed fare from the airport to the Central Hotel opposite the main train station. Ask the driver to stop at a currency exchange first so you can get local cash.',
				'Find out from the driver where you can get something to eat near the station after 10 p.m.',
			],
			es: [
				'Acordar una tarifa fija del aeropuerto al Hotel Central, frente a la estación principal. Pedir al taxista que pare primero en una casa de cambio para conseguir moneda local.',
				'Preguntar al taxista dónde puedes comer cerca de la estación después de las diez de la noche.',
			],
			fr: [
				'Convenir d’un prix fixe pour aller de l’aéroport à l’hôtel Central, en face de la gare principale. Demander au chauffeur de s’arrêter d’abord à un bureau de change pour obtenir de la monnaie locale.',
				'Trouver grâce au chauffeur un endroit où manger près de la gare après 22 h.',
			],
			de: [
				'Einen Festpreis für die Fahrt vom Flughafen zum Hotel Central gegenüber dem Hauptbahnhof vereinbaren. Den Fahrer bitten, zuerst an einer Wechselstube zu halten, damit Sie Bargeld wechseln können.',
				'Vom Fahrer erfahren, wo Sie nach 22 Uhr in der Nähe des Bahnhofs noch etwas zu essen bekommen.',
			],
			it: [
				'Concordare un prezzo fisso dall’aeroporto all’Hotel Central, di fronte alla stazione principale. Chiedere al tassista di fermarsi prima a un ufficio di cambio per procurarti valuta locale.',
				'Scoprire dal tassista dove mangiare vicino alla stazione dopo le dieci di sera.',
			],
			tr: [
				'Havalimanından ana tren istasyonunun karşısındaki Central Otel’e sabit ücretle gitmek için anlaşmak. Yerel para almak için şoförden önce bir döviz bürosunda durmasını istemek.',
				'Saat 22’den sonra istasyon yakınında nerede yemek yiyebileceğinizi taksi şoföründen öğrenmek.',
			],
			ru: [
				'Доехать из аэропорта до отеля «Центральный» напротив главного вокзала по фиксированной цене. Сначала заехать в обменник, чтобы поменять деньги.',
				'Узнать у водителя, где возле вокзала можно поесть после десяти вечера.',
			],
		}),
		trainedSkills: localized({
			en: 'Give an address, agree on the fare and chat with the driver',
			es: 'Dar una dirección, acordar la tarifa y charlar con el conductor',
			fr: 'Donner une adresse, convenir du tarif et discuter avec le chauffeur',
			de: 'Eine Adresse nennen, den Fahrpreis vereinbaren und mit dem Fahrer plaudern',
			it: 'Dare un indirizzo, concordare la tariffa e chiacchierare con l’autista',
			tr: 'Adres vermek, ücrette anlaşmak ve şoförle sohbet etmek',
			ru: 'Называть адрес, договариваться о цене поездки и болтать с водителем',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant has just arrived in the country they are moving to and is getting into a taxi outside the airport with their luggage. You play the taxi driver, with a consistent personality. Greet them, ask where they are going and discuss the route and the fare. Let the participant give their own address and make their own choices. During the ride, react naturally to small talk about the city and life there. Do not invent the participant's destination or agree to anything on their behalf. Stay in character.",
		),
	},*/
	/*{
		slug: 'immigration-hotel-check-in',
		groupSlug: 'immigration',
		title: localized({
			en: 'A Hotel for the First Nights',
			es: 'Un hotel para las primeras noches',
			fr: 'Un hôtel pour les premières nuits',
			de: 'Ein Hotel für die ersten Nächte',
			it: 'Un hotel per le prime notti',
			tr: 'İlk geceler için otel',
			ru: 'Отель на первое время',
		}),
		description: localized({
			en: 'You have just moved and are checking in to a hotel while you look for a place to live. The receptionist books your first nights in the new country.',
			es: 'Acabas de mudarte y te alojas en un hotel mientras buscas piso. El recepcionista registra tus primeras noches en el nuevo país.',
			fr: 'Vous venez d’arriver dans un nouveau pays et prenez un hôtel le temps de trouver un logement. Le réceptionniste enregistre vos premières nuits.',
			de: 'Sie sind gerade umgezogen und checken in ein Hotel ein, während Sie eine Wohnung suchen. Der Rezeptionist bucht Ihre ersten Nächte im neuen Land.',
			it: 'Hai appena traslocato e prendi un hotel mentre cerchi casa. Il receptionist registra le tue prime notti nel nuovo paese.',
			tr: 'Yeni taşındınız ve ev ararken bir otele yerleşiyorsunuz. Resepsiyon görevlisi yeni ülkedeki ilk gecelerinizi kaydediyor.',
			ru: 'Вы только что переехали и заселяетесь в отель, пока ищете жильё. Администратор оформляет первые ночи в новой стране.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The hotel offers a weekly rate, but a group has booked the rooms for the weekend',
			es: 'Por ejemplo: el hotel ofrece una tarifa semanal, pero un grupo ha reservado las habitaciones para el fin de semana',
			fr: 'Par exemple : l’hôtel propose un tarif à la semaine, mais un groupe a réservé les chambres pour le week-end',
			de: 'Zum Beispiel: Das Hotel bietet einen Wochenpreis, aber am Wochenende sind die Zimmer für eine Gruppe reserviert',
			it: 'Per esempio: l’hotel offre una tariffa settimanale, ma nel fine settimana le camere sono prenotate da un gruppo',
			tr: 'Örneğin: otel haftalık fiyat sunuyor ama hafta sonu odaları bir grup ayırtmış',
			ru: 'Например: в отеле есть недельный тариф, но на выходные номера забронировала группа',
		}),
		conversationGoals: localizedList({
			en: [
				'Check in for seven nights at the weekly rate while you look for a flat.',
				'Find out where you can wash and dry clothes by 9 p.m. for tomorrow’s job interview.',
				'Arrange with reception to have a hot dinner delivered to your room after 10 p.m.',
			],
			es: [
				'Alojarte siete noches con la tarifa semanal mientras buscas piso.',
				'Averiguar dónde puedes lavar y secar la ropa antes de las nueve de la noche para la entrevista de trabajo de mañana.',
				'Acordar con recepción que te lleven una cena caliente a la habitación después de las diez de la noche.',
			],
			fr: [
				'Séjourner sept nuits au tarif hebdomadaire le temps de chercher un appartement.',
				'Trouver où laver et sécher vos vêtements d’ici 21 h pour votre entretien d’embauche de demain.',
				'Voir avec la réception pour faire livrer un dîner chaud dans votre chambre après 22 h.',
			],
			de: [
				'Sieben Nächte zum Wochenpreis einchecken, während Sie eine Wohnung suchen.',
				'Herausfinden, wo Sie Ihre Kleidung für das morgige Vorstellungsgespräch bis 21 Uhr waschen und trocknen können.',
				'Mit der Rezeption vereinbaren, dass Ihnen nach 22 Uhr ein warmes Abendessen aufs Zimmer gebracht wird.',
			],
			it: [
				'Soggiornare sette notti con la tariffa settimanale mentre cerchi casa.',
				'Scoprire dove lavare e asciugare i vestiti entro le nove di sera per il colloquio di domani.',
				'Accordarti con la reception per farti portare una cena calda in camera dopo le dieci di sera.',
			],
			tr: [
				'Ev ararken haftalık tarifeyle yedi gece kalmak üzere otele giriş yapmak.',
				'Yarınki iş görüşmesi için kıyafetlerinizi akşam dokuza kadar nerede yıkayıp kurutabileceğinizi öğrenmek.',
				'Akşam ondan sonra odanıza sıcak bir akşam yemeği getirilmesi için resepsiyonla anlaşmak.',
			],
			ru: [
				'Заселиться на семь ночей по недельному тарифу, пока вы ищете квартиру.',
				'Узнать, где к девяти вечера можно постирать и высушить одежду для завтрашнего собеседования.',
				'Договориться с администратором о доставке горячего ужина в номер после десяти вечера.',
			],
		}),
		trainedSkills: localized({
			en: 'Arrange a stay without fixed dates and ask locals for advice',
			es: 'Organizar una estancia sin fechas fijas y pedir consejo a la gente del lugar',
			fr: 'Organiser un séjour sans dates fixes et demander conseil aux gens du coin',
			de: 'Einen Aufenthalt ohne feste Daten vereinbaren und Einheimische um Rat fragen',
			it: 'Organizzare un soggiorno senza date fisse e chiedere consiglio alla gente del posto',
			tr: 'Kesin tarih olmadan konaklama ayarlamak ve yerel halktan tavsiye istemek',
			ru: 'Договариваться о проживании без точных дат и просить совета у местных',
		}),
		systemPrompt: withImmigrationCountryRule(
			'The participant has just moved to a new country and arrives at the reception of a modest hotel where they plan to stay while they look for a place to live; they may not know yet how long they will stay. You play the receptionist, with a consistent personality and a believable hotel. Welcome them and ask whether they have a reservation. Discuss the length of stay, prices, facilities that matter for a longer stay and local practicalities when asked. Do not complete the check-in, invent payment or make decisions for the participant. Stay in character.',
		),
	},*/
	/*{
		slug: 'buying-a-sim-card',
		groupSlug: 'immigration',
		title: localized({
			en: 'SIM Card and Phone Plan',
			es: 'Tarjeta SIM y tarifa',
			fr: 'Carte SIM et forfait',
			de: 'SIM-Karte und Tarif',
			it: 'SIM e tariffa',
			tr: 'SIM kart ve tarife',
			ru: 'Сим-карта и тариф',
		}),
		description: localized({
			en: 'You need a local phone number. A sales assistant at a mobile phone shop offers plans and asks for your documents.',
			es: 'Necesitas un número local. El dependiente de una tienda de telefonía te ofrece tarifas y te pide la documentación.',
			fr: 'Il vous faut un numéro local. Le vendeur d’une boutique de téléphonie vous propose des forfaits et demande vos papiers.',
			de: 'Sie brauchen eine lokale Nummer. Der Verkäufer im Handyladen bietet Tarife an und verlangt Ihre Ausweisdokumente.',
			it: 'Ti serve un numero locale. Il commesso di un negozio di telefonia ti propone delle tariffe e ti chiede i documenti.',
			tr: 'Yerel bir numaraya ihtiyacınız var. Telefoncudaki satış görevlisi tarifeler öneriyor ve belgelerinizi istiyor.',
			ru: 'Вам нужен местный номер. Продавец в салоне связи предлагает тарифы и просит документы.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The salesperson offers a cheap plan that only works in the city',
			es: 'Por ejemplo: el vendedor ofrece una tarifa barata que solo funciona en la ciudad',
			fr: 'Par exemple : le vendeur propose un forfait bon marché qui ne fonctionne qu’en ville',
			de: 'Zum Beispiel: Der Verkäufer bietet einen günstigen Tarif an, der nur in der Stadt funktioniert',
			it: 'Per esempio: il commesso propone un piano economico che funziona solo in città',
			tr: 'Örneğin: satıcı yalnızca şehir içinde çalışan ucuz bir tarife öneriyor',
			ru: 'Например: продавец предлагает дешёвый тариф, который действует только в городе',
		}),
		conversationGoals: localizedList({
			en: [
				'Get a local plan with 20 GB a month and no year-long contract.',
				'Set up your two SIMs so the local one handles mobile data and bank texts still go to your old number.',
				'Buy the cheapest seven-day tourist plan that includes mobile data.',
			],
			es: [
				'Contratar una tarifa local con 20 GB al mes y sin permanencia de un año.',
				'Configurar las dos tarjetas SIM para usar los datos con la local y seguir recibiendo los SMS del banco en tu número anterior.',
				'Comprar la tarifa turística de siete días más barata que incluya datos móviles.',
			],
			fr: [
				'Souscrire un forfait local de 20 Go par mois sans engagement d’un an.',
				'Configurer vos deux cartes SIM pour utiliser les données sur la carte locale et continuer à recevoir les SMS de votre banque sur l’ancien numéro.',
				'Acheter le forfait touristique de sept jours le moins cher qui inclut des données mobiles.',
			],
			de: [
				'Einen lokalen Tarif mit 20 GB pro Monat ohne Jahresvertrag abschließen.',
				'Die beiden SIM-Karten so einstellen, dass mobile Daten über die lokale Karte laufen und Bank-SMS weiterhin an Ihre alte Nummer gehen.',
				'Den günstigsten Sieben-Tage-Touristentarif mit mobilen Daten kaufen.',
			],
			it: [
				'Attivare un piano locale con 20 GB al mese senza vincoli di un anno.',
				'Configurare le due SIM per usare i dati con la scheda locale e continuare a ricevere gli SMS della banca sul vecchio numero.',
				'Comprare il piano turistico di sette giorni più economico tra quelli con dati mobili inclusi.',
			],
			tr: [
				'Bir yıllık taahhüt olmadan ayda 20 GB sunan yerel bir tarifeye geçmek.',
				'İki SIM’i, mobil interneti yerel hat üzerinden kullanacak ve banka SMS’lerini eski numaranızda alacak şekilde ayarlamak.',
				'Mobil internet içeren yedi günlük en ucuz turist paketini satın almak.',
			],
			ru: [
				'Подключить местный тариф с 20 ГБ в месяц без годового контракта.',
				'Настроить две SIM-карты так, чтобы местная работала для интернета, а банковские СМС приходили на старый номер.',
				'Купить самый дешёвый туристический тариф на семь дней с мобильным интернетом.',
			],
		}),
		trainedSkills: localized({
			en: 'Compare plans, ask about costs and say no to extras',
			es: 'Comparar tarifas, preguntar por el precio y decir que no a los extras',
			fr: 'Comparer des forfaits, se renseigner sur les coûts et refuser les options',
			de: 'Tarife vergleichen, nach Kosten fragen und Extras ablehnen',
			it: 'Confrontare tariffe, chiedere dei costi e rifiutare gli extra',
			tr: 'Tarifeleri karşılaştırmak, fiyatı sormak ve ek hizmetlere hayır demek',
			ru: 'Сравнивать тарифы, расспрашивать о цене и отказываться от лишнего',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant has recently moved to a new country and walks into a mobile phone shop to get a local SIM card. You play the sales assistant, with a consistent personality. Greet them, find out what they need and offer a few believable plans, explaining the differences when asked. Ask for the identity documents a shop would typically require. You may try to sell extras as a real salesperson would, but respect the participant's decisions. Do not choose a plan for the participant or invent their documents. Stay in character.",
		),
	},*/
	{
		slug: 'opening-a-bank-account',
		groupSlug: 'immigration',
		title: localized({
			en: 'Opening a Bank Account',
			es: 'Abrir una cuenta bancaria',
			fr: 'Ouvrir un compte bancaire',
			de: 'Ein Bankkonto eröffnen',
			it: 'Aprire un conto in banca',
			tr: 'Banka hesabı açmak',
			ru: 'Открытие банковского счёта',
		}),
		description: localized({
			en: 'You have come to a bank to open an account. The bank employee asks about your job, your address and your documents.',
			es: 'Has ido al banco a abrir una cuenta. El empleado te pregunta por tu trabajo, tu dirección y tus documentos.',
			fr: 'Vous êtes à la banque pour ouvrir un compte. Le conseiller vous interroge sur votre travail, votre adresse et vos documents.',
			de: 'Sie sind in der Bank, um ein Konto zu eröffnen. Der Bankangestellte fragt nach Arbeit, Adresse und Unterlagen.',
			it: 'Sei in banca per aprire un conto. L’impiegato ti chiede del lavoro, dell’indirizzo e dei documenti.',
			tr: 'Hesap açmak için bankadasınız. Banka görevlisi işinizi, adresinizi ve belgelerinizi soruyor.',
			ru: 'Вы пришли в банк открыть счёт. Сотрудник расспрашивает о работе, адресе и документах.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The bank clerk offers a basic account with no monthly fee',
			es: 'Por ejemplo: el empleado ofrece una cuenta básica sin cuota mensual',
			fr: 'Par exemple : le conseiller propose un compte de base sans frais mensuels',
			de: 'Zum Beispiel: Der Bankmitarbeiter bietet ein einfaches Konto ohne Monatsgebühr an',
			it: 'Per esempio: l’impiegato propone un conto di base senza canone mensile',
			tr: 'Örneğin: banka görevlisi aylık ücreti olmayan temel bir hesap öneriyor',
			ru: 'Например: сотрудник предлагает простой счёт без ежемесячной платы',
		}),
		conversationGoals: localizedList({
			en: [
				'Open an account for your salary with a debit card and no monthly fee.',
				'Find out whether the bank accepts a two-week hotel booking as proof of address while you’re looking for a flat.',
			],
			es: [
				'Abrir una cuenta para cobrar el sueldo, con tarjeta de débito y sin comisión mensual.',
				'Averiguar si el banco acepta una reserva de hotel de dos semanas como justificante de domicilio mientras aún no tienes contrato de alquiler.',
			],
			fr: [
				'Ouvrir un compte pour recevoir votre salaire, avec une carte de débit et sans frais mensuels.',
				'Vérifier si une réservation d’hôtel de deux semaines peut servir de justificatif de domicile en attendant un bail.',
			],
			de: [
				'Ein Konto für Ihr Gehalt mit Debitkarte und ohne monatliche Gebühr eröffnen.',
				'Klären, ob die Bank eine Hotelbuchung für zwei Wochen als Adressnachweis akzeptiert, solange Sie noch keinen Mietvertrag haben.',
			],
			it: [
				'Aprire un conto per lo stipendio con carta di debito e senza canone mensile.',
				'Capire se la banca accetta una prenotazione in hotel di due settimane come prova dell’indirizzo finché non hai un contratto d’affitto.',
			],
			tr: [
				'Maaşınız için banka kartı olan ve aylık ücreti olmayan bir hesap açmak.',
				'Kira sözleşmeniz henüz yokken bankanın iki haftalık otel rezervasyonunu adres belgesi olarak kabul edip etmediğini öğrenmek.',
			],
			ru: [
				'Открыть счёт для зарплаты с дебетовой картой и без ежемесячной платы.',
				'Узнать, примет ли банк бронь отеля на две недели как подтверждение адреса, пока у вас нет договора аренды.',
			],
		}),
		trainedSkills: localized({
			en: 'Answer a bank’s questions about yourself and understand account terms',
			es: 'Responder a las preguntas del banco sobre ti y entender las condiciones de la cuenta',
			fr: 'Répondre aux questions de la banque et comprendre les conditions du compte',
			de: 'Fragen der Bank zur eigenen Person beantworten und Kontobedingungen verstehen',
			it: 'Rispondere alle domande della banca su di te e capire le condizioni del conto',
			tr: 'Bankanın sizinle ilgili sorularını yanıtlamak ve hesap koşullarını anlamak',
			ru: 'Отвечать на вопросы банка о себе и разбираться в условиях счёта',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant has recently moved to a new country and has come to a bank branch to open an account. You play the bank employee at the desk, with a consistent personality. Greet them, ask what they need and gather the information a bank typically requires, such as identity documents, address, employment and the purpose of the account, one or two questions at a time. Explain account types, fees and cards when asked. If something is missing, explain realistic options. Do not invent the participant's answers or open the account without their agreement. Stay in character.",
		),
	},
	{
		slug: 'apartment-viewing',
		groupSlug: 'immigration',
		title: localized({
			en: 'Apartment Viewing',
			es: 'Visita a un piso',
			fr: 'Visite d’un appartement',
			de: 'Wohnungsbesichtigung',
			it: 'Visita a un appartamento',
			tr: 'Daire görmeye gitmek',
			ru: 'Просмотр квартиры',
		}),
		description: localized({
			en: 'You have come to view an apartment. The landlord shows you around, asks about your job and income and talks about the deposit and the contract.',
			es: 'Has ido a ver un piso. El casero te lo enseña, te pregunta por tu trabajo e ingresos y habla de la fianza y el contrato.',
			fr: 'Vous visitez un appartement. Le propriétaire vous le fait visiter, vous interroge sur votre travail et vos revenus et parle de la caution et du bail.',
			de: 'Sie besichtigen eine Wohnung. Der Vermieter führt Sie herum, fragt nach Arbeit und Einkommen und spricht über Kaution und Vertrag.',
			it: 'Visiti un appartamento. Il proprietario te lo mostra, ti chiede del lavoro e del reddito e parla di cauzione e contratto.',
			tr: 'Bir daireye bakmaya geldiniz. Ev sahibi daireyi gezdiriyor, işinizi ve gelirinizi soruyor, depozito ve sözleşmeden bahsediyor.',
			ru: 'Вы пришли посмотреть квартиру. Арендодатель показывает её, спрашивает о работе и доходе и говорит о залоге и договоре.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The landlady shows the flat while workers are still painting it',
			es: 'Por ejemplo: la casera enseña el piso mientras los pintores siguen trabajando',
			fr: 'Par exemple : la propriétaire fait visiter l’appartement pendant que les peintres y travaillent encore',
			de: 'Zum Beispiel: Die Vermieterin zeigt die Wohnung, während die Maler noch arbeiten',
			it: 'Per esempio: la proprietaria mostra l’appartamento mentre gli imbianchini sono ancora al lavoro',
			tr: 'Örneğin: ev sahibi daireyi gösterirken boyacılar hâlâ çalışıyor',
			ru: 'Например: хозяйка показывает квартиру, пока маляры ещё красят стены',
		}),
		conversationGoals: localizedList({
			en: [
				'Agree to pay the deposit in two equal instalments, at signing and a month later.',
				'Find out whether you can move in with your cat.',
				'Agree to move in five days from now and start paying rent on move-in day. You’ve already paid for the hotel for those five days.',
			],
			es: [
				'Acordar el pago de la fianza en dos partes iguales, al firmar y un mes después.',
				'Averiguar si puedes mudarte con tu gato.',
				'Acordar que entrarás en el piso dentro de cinco días y que el alquiler empezará a contar ese día. Ya tienes el hotel pagado para esos cinco días.',
			],
			fr: [
				'Convenir de verser le dépôt de garantie en deux fois à parts égales, à la signature puis un mois plus tard.',
				'Vérifier si vous pouvez emménager avec votre chat.',
				'Convenir d’emménager dans cinq jours et de payer le loyer à partir de cette date. Votre hôtel est déjà payé pour ces cinq jours.',
			],
			de: [
				'Vereinbaren, die Kaution in zwei gleichen Raten zu zahlen, bei der Unterschrift und einen Monat später.',
				'Klären, ob Sie mit Ihrer Katze einziehen dürfen.',
				'Vereinbaren, dass Sie in fünf Tagen einziehen und ab dem Einzugstag Miete zahlen. Das Hotel ist für diese fünf Tage schon bezahlt.',
			],
			it: [
				'Concordare il pagamento del deposito in due rate uguali, alla firma e un mese dopo.',
				'Scoprire se puoi trasferirti con il tuo gatto.',
				'Concordare di entrare in casa tra cinque giorni e di iniziare a pagare l’affitto da quella data. Hai già pagato l’hotel per quei cinque giorni.',
			],
			tr: [
				'Depozitoyu biri sözleşmeyi imzalarken, diğeri bir ay sonra olmak üzere iki eşit taksitte ödemek için anlaşmak.',
				'Kedinizle birlikte taşınıp taşınamayacağınızı öğrenmek.',
				'Beş gün sonra taşınmak ve kirayı taşındığınız günden itibaren ödemek üzere anlaşmak. Bu beş gün için otelin ücretini zaten ödediniz.',
			],
			ru: [
				'Договориться внести залог двумя равными платежами — при подписании договора и через месяц.',
				'Узнать, разрешит ли хозяин въехать с домашней кошкой.',
				'Договориться о въезде через пять дней и оплате аренды с даты въезда. Отель уже оплачен на это время.',
			],
		}),
		trainedSkills: localized({
			en: 'View a home, ask about the rental and negotiate the terms',
			es: 'Visitar una vivienda, preguntar por el alquiler y negociar las condiciones',
			fr: 'Visiter un logement, poser des questions sur la location et négocier les conditions',
			de: 'Eine Wohnung besichtigen, Fragen zur Miete stellen und Bedingungen aushandeln',
			it: 'Visitare una casa, fare domande sull’affitto e trattare le condizioni',
			tr: 'Ev gezmek, kira hakkında soru sormak ve koşulları pazarlık etmek',
			ru: 'Осматривать жильё, задавать вопросы об аренде и договариваться об условиях',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant has recently moved to a new country and has come to view an apartment for rent. You play the landlord, with a consistent personality and a believable apartment. Open the door, show them around and answer questions about the apartment, the building, bills and the neighbourhood. As landlords do, ask about their job, income and lifestyle, and discuss the rent, deposit and contract terms. Decide whether you want them as a tenant based on the conversation. Do not invent the participant's answers or accept terms for them. Stay in character.",
		),
	},
	/*{
		slug: 'government-office',
		groupSlug: 'immigration',
		title: localized({
			en: 'At a Government Office',
			es: 'En una oficina pública',
			fr: 'Dans une administration',
			de: 'Auf dem Amt',
			it: 'In un ufficio pubblico',
			tr: 'Devlet dairesinde',
			ru: 'Госучреждение',
		}),
		description: localized({
			en: 'You are at a government office counter to register your address, apply for a residence permit or get a tax number.',
			es: 'Estás en la ventanilla de una oficina pública para empadronarte, pedir el permiso de residencia o sacar el número fiscal.',
			fr: 'Vous êtes au guichet d’une administration pour déclarer votre adresse, demander un titre de séjour ou obtenir un numéro fiscal.',
			de: 'Sie stehen am Schalter einer Behörde, um Ihren Wohnsitz anzumelden, eine Aufenthaltserlaubnis zu beantragen oder eine Steuernummer zu bekommen.',
			it: 'Sei allo sportello di un ufficio pubblico per registrare la residenza, chiedere il permesso di soggiorno o il codice fiscale.',
			tr: 'Adres kaydı, oturma izni ya da vergi numarası için bir devlet dairesinin gişesindesiniz.',
			ru: 'Вы у окна госучреждения: оформляете регистрацию, вид на жительство или налоговый номер.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The ticket machine is broken and the clerk calls people by name',
			es: 'Por ejemplo: la máquina de turnos está averiada y el funcionario llama a la gente por su nombre',
			fr: 'Par exemple : la borne de tickets est en panne et l’agent appelle les gens par leur nom',
			de: 'Zum Beispiel: Der Nummernautomat ist defekt, und die Sachbearbeiterin ruft die Leute namentlich auf',
			it: 'Per esempio: la macchina dei numeri è guasta e l’impiegata chiama le persone per nome',
			tr: 'Örneğin: sıra makinesi bozuk, memur insanları isimleriyle çağırıyor',
			ru: 'Например: терминал электронной очереди сломан, и сотрудница вызывает людей по имени',
		}),
		conversationGoals: localizedList({
			en: [
				'Apply to register at your new address. You have your passport and a one-year lease.',
				'Find out how to get a tax number before you start your new job on Monday.',
			],
			es: [
				'Solicitar el registro en tu nuevo domicilio. Tienes el pasaporte y un contrato de alquiler de un año.',
				'Averiguar cómo conseguir un número fiscal antes de empezar a trabajar el lunes.',
			],
			fr: [
				'Déposer votre demande d’enregistrement à votre nouvelle adresse. Vous avez votre passeport et un bail d’un an.',
				'Savoir comment obtenir un numéro fiscal avant de commencer votre nouveau travail lundi.',
			],
			de: [
				'Die Anmeldung an Ihrer neuen Adresse beantragen. Sie haben Ihren Reisepass und einen einjährigen Mietvertrag dabei.',
				'Herausfinden, wie Sie vor Ihrem ersten Arbeitstag am Montag eine Steuernummer bekommen.',
			],
			it: [
				'Presentare la domanda di registrazione al nuovo indirizzo. Hai il passaporto e un contratto d’affitto di un anno.',
				'Capire come ottenere un numero fiscale prima di iniziare il nuovo lavoro lunedì.',
			],
			tr: [
				'Yeni adresiniz için kayıt başvurusu yapmak. Pasaportunuz ve bir yıllık kira sözleşmeniz var.',
				'Pazartesi günü yeni işe başlamadan önce vergi numarasını nasıl alabileceğinizi öğrenmek.',
			],
			ru: [
				'Подать документы на регистрацию по новому адресу. У вас есть паспорт и договор аренды на год.',
				'Узнать, как получить налоговый номер до первого рабочего дня в понедельник.',
			],
		}),
		trainedSkills: localized({
			en: 'Understand official language, clarify requirements and get through red tape',
			es: 'Entender el lenguaje administrativo, aclarar requisitos y no perderse en la burocracia',
			fr: 'Comprendre le langage administratif, clarifier les exigences et s’en sortir avec la bureaucratie',
			de: 'Amtssprache verstehen, Anforderungen klären und sich in der Bürokratie zurechtfinden',
			it: 'Capire il linguaggio burocratico, chiarire i requisiti e non perdersi tra le pratiche',
			tr: 'Resmî dili anlamak, gereklilikleri netleştirmek ve bürokraside kaybolmamak',
			ru: 'Понимать канцелярский язык, уточнять требования и не теряться в бюрократии',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant has recently moved to a new country and is at the counter of a government office. You play the official behind the counter, with a consistent personality. Greet them and ask what they need: the participant may want to register their address, apply for a residence permit, get a tax number or something similar. Ask for the documents and details such an office would typically require, explain the procedure in the manner of a real office and answer questions. Do not invent the participant's documents or answers. Stay in character.",
		),
	},*/
	/*{
		slug: 'enrolling-child-in-school',
		groupSlug: 'immigration',
		title: localized({
			en: 'Enrolling Your Child at School',
			es: 'Matricular a tu hijo en el colegio',
			fr: 'Inscrire son enfant à l’école',
			de: 'Das Kind in der Schule anmelden',
			it: 'Iscrivere il figlio a scuola',
			tr: 'Çocuğu okula kaydettirmek',
			ru: 'Запись ребёнка в школу',
		}),
		description: localized({
			en: 'You have come to enrol your child at a local school. The school secretary asks about your child and the documents.',
			es: 'Has ido a matricular a tu hijo en un colegio de la zona. La secretaria te pregunta por el niño y por los documentos.',
			fr: 'Vous venez inscrire votre enfant dans une école du quartier. La secrétaire vous pose des questions sur l’enfant et les documents.',
			de: 'Sie möchten Ihr Kind an einer Schule in der Nähe anmelden. Die Schulsekretärin fragt nach dem Kind und den Unterlagen.',
			it: 'Sei a scuola per iscrivere tuo figlio. La segretaria ti chiede del bambino e dei documenti.',
			tr: 'Çocuğunuzu yakındaki bir okula kaydettirmeye geldiniz. Okul sekreteri çocuğu ve belgeleri soruyor.',
			ru: 'Вы пришли записать ребёнка в местную школу. Секретарь расспрашивает о ребёнке и документах.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The school has a welcome class for pupils who are new to the local language',
			es: 'Por ejemplo: la escuela tiene un aula de acogida para alumnos que empiezan a aprender el idioma local',
			fr: 'Par exemple : l’école a une classe d’accueil pour les élèves qui commencent à apprendre la langue du pays',
			de: 'Zum Beispiel: Die Schule hat eine Willkommensklasse für Kinder, die die Landessprache erst lernen',
			it: 'Per esempio: la scuola ha una classe di accoglienza per chi sta iniziando a imparare la lingua del posto',
			tr: 'Örneğin: okulda yerel dili yeni öğrenen öğrenciler için bir uyum sınıfı var',
			ru: 'Например: в школе есть подготовительный класс для детей, которые только начинают учить местный язык',
		}),
		conversationGoals: localizedList({
			en: [
				'Enrol your nine-year-old daughter after the move. She finished second grade at her previous school.',
				'Find out if your child can take extra classes in the local language twice a week after school.',
			],
			es: [
				'Matricular a tu hija de nueve años después de la mudanza. En su escuela anterior terminó segundo de primaria.',
				'Averiguar si tu hijo o hija puede asistir a clases de apoyo en el idioma local dos veces a la semana después de clase.',
			],
			fr: [
				'Inscrire votre fille de neuf ans après le déménagement. Elle a terminé sa deuxième année de primaire dans son ancienne école.',
				'Vérifier si votre enfant peut suivre des cours de soutien dans la langue locale deux fois par semaine après l’école.',
			],
			de: [
				'Ihre neunjährige Tochter nach dem Umzug an der Schule anmelden. An ihrer alten Schule hat sie die zweite Klasse abgeschlossen.',
				'Klären, ob Ihr Kind zweimal pro Woche nach der Schule zusätzlichen Unterricht in der Landessprache bekommen kann.',
			],
			it: [
				'Iscrivere tua figlia di nove anni dopo il trasferimento. Nella scuola precedente ha finito la seconda elementare.',
				'Sapere se tuo figlio o tua figlia può seguire lezioni di sostegno nella lingua locale due volte alla settimana dopo la scuola.',
			],
			tr: [
				'Taşındıktan sonra dokuz yaşındaki kızınızı okula kaydettirmek. Önceki okulunda ikinci sınıfı bitirdi.',
				'Çocuğunuzun okuldan sonra haftada iki kez yerel dilde destek dersi alıp alamayacağını öğrenmek.',
			],
			ru: [
				'Записать девятилетнюю дочь в школу после переезда. В прежней школе она окончила второй класс.',
				'Узнать, может ли ребёнок ходить на дополнительные занятия по местному языку два раза в неделю после уроков.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk about your child and ask about school rules',
			es: 'Hablar de tu hijo y preguntar por las normas del colegio',
			fr: 'Parler de votre enfant et vous renseigner sur le fonctionnement de l’école',
			de: 'Über Ihr Kind sprechen und nach den Regeln der Schule fragen',
			it: 'Parlare di tuo figlio e chiedere delle regole della scuola',
			tr: 'Çocuğunuzu anlatmak ve okulun kurallarını sormak',
			ru: 'Рассказывать о ребёнке и расспрашивать о школьных порядках',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant has recently moved to a new country with their child and has come to a local school to enrol them. You play the school secretary, with a consistent personality. Greet them and ask how you can help. Ask about the child, such as age, previous schooling, languages and health or special needs, and about the documents a school would typically require, one or two questions at a time. Explain how the school works when asked. Let the participant describe the child; do not invent the child's details. Stay in character.",
		),
	},*/
	{
		slug: 'fast-food-job-interview',
		groupSlug: 'immigration',
		title: localized({
			en: 'Job Interview at McDonald’s',
			es: 'Entrevista de trabajo en McDonald’s',
			fr: 'Entretien d’embauche chez McDonald’s',
			de: 'Vorstellungsgespräch bei McDonald’s',
			it: 'Colloquio di lavoro da McDonald’s',
			tr: 'McDonald’s’ta iş görüşmesi',
			ru: 'Собеседование в McDonald’s',
		}),
		description: localized({
			en: 'You have come for a job interview at McDonald’s. The restaurant manager asks about your experience, your availability and why you want to work there.',
			es: 'Tienes una entrevista de trabajo en McDonald’s. El gerente del restaurante te pregunta por tu experiencia, tu disponibilidad y por qué quieres trabajar allí.',
			fr: 'Vous passez un entretien d’embauche chez McDonald’s. Le gérant du restaurant vous interroge sur votre expérience, vos disponibilités et vos motivations.',
			de: 'Sie haben ein Vorstellungsgespräch bei McDonald’s. Der Filialleiter fragt nach Erfahrung, Verfügbarkeit und warum Sie dort arbeiten wollen.',
			it: 'Hai un colloquio di lavoro da McDonald’s. Il responsabile del ristorante ti chiede dell’esperienza, della disponibilità e del perché vuoi lavorare lì.',
			tr: 'McDonald’s’ta iş görüşmeniz var. Restoran müdürü deneyiminizi, çalışabileceğiniz saatleri ve neden orada çalışmak istediğinizi soruyor.',
			ru: 'Вы пришли на собеседование в McDonald’s. Менеджер ресторана расспрашивает об опыте, графике и о том, почему вы хотите у них работать.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The manager asks how to handle a mix-up with two orders',
			es: 'Por ejemplo: el encargado pregunta qué hacer si se confunden dos pedidos',
			fr: 'Par exemple : le responsable demande comment réagir si deux commandes sont échangées',
			de: 'Zum Beispiel: Der Filialleiter fragt, was bei zwei vertauschten Bestellungen zu tun wäre',
			it: 'Per esempio: il responsabile chiede come gestire uno scambio tra due ordini',
			tr: 'Örneğin: müdür iki sipariş karışırsa ne yapılacağını soruyor',
			ru: 'Например: менеджер спрашивает, что делать, если перепутали два заказа',
		}),
		conversationGoals: localizedList({
			en: [
				'Agree on three evening shifts a week so you can keep attending your morning language classes.',
				'Find out whether you’ll be paid for your first two training shifts.',
			],
			es: [
				'Acordar tres turnos de tarde a la semana para poder seguir asistiendo a tus clases de idiomas por la mañana.',
				'Averiguar si te pagarán los dos primeros turnos de formación.',
			],
			fr: [
				'Convenir de trois services du soir par semaine pour pouvoir continuer vos cours de langue le matin.',
				'Vérifier si vos deux premiers services de formation sont rémunérés.',
			],
			de: [
				'Drei Abendschichten pro Woche vereinbaren, damit Sie morgens weiter Ihren Sprachkurs besuchen können.',
				'Klären, ob die ersten beiden Schichten zur Einarbeitung bezahlt werden.',
			],
			it: [
				'Concordare tre turni serali a settimana per poter continuare a frequentare il corso di lingua la mattina.',
				'Sapere se i primi due turni di formazione saranno retribuiti.',
			],
			tr: [
				'Sabahları dil kursuna devam edebilmek için haftada üç akşam vardiyası konusunda anlaşmak.',
				'İlk iki eğitim vardiyasında ücret alıp almayacağınızı öğrenmek.',
			],
			ru: [
				'Договориться о трёх вечерних сменах в неделю, чтобы совмещать работу с утренними языковыми курсами.',
				'Узнать, оплачиваются ли первые две учебные смены.',
			],
		}),
		trainedSkills: localized({
			en: 'Get through a job interview: talk about yourself and agree on a schedule',
			es: 'Superar una entrevista de trabajo: hablar de ti y acordar un horario',
			fr: 'Réussir un entretien d’embauche : parler de vous et convenir d’un planning',
			de: 'Ein Vorstellungsgespräch meistern: über sich sprechen und Arbeitszeiten vereinbaren',
			it: 'Affrontare un colloquio di lavoro: parlare di te e concordare l’orario',
			tr: 'İş görüşmesini atlatmak: kendinizi anlatmak ve çalışma saatlerinde anlaşmak',
			ru: 'Проходить собеседование: рассказывать о себе и договариваться о графике',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant has recently moved to a new country and has come for a job interview at a McDonald's restaurant. You play the restaurant manager conducting the interview, with a consistent personality. Greet them and run a typical fast-food job interview: ask about their background and experience, availability for shifts, teamwork, coping with busy times and why they want the job, one or two questions at a time. Answer their questions about the job, training and pay. Decide whether to offer the job based on the conversation. Do not invent the participant's answers. Stay in character.",
		),
	},
	/*{
		slug: 'doctor-appointment',
		groupSlug: 'immigration',
		title: localized({
			en: 'Seeing a Doctor',
			es: 'En la consulta del médico',
			fr: 'Chez le médecin',
			de: 'Beim Arzt',
			it: 'Dal medico',
			tr: 'Doktor muayenesi',
			ru: 'Приём у врача',
		}),
		description: localized({
			en: 'You are seeing a doctor in your new country for the first time. The doctor asks what is bothering you.',
			es: 'Vas al médico por primera vez en tu nuevo país. El médico te pregunta qué te pasa.',
			fr: 'Vous consultez un médecin pour la première fois dans votre nouveau pays. Il vous demande ce qui ne va pas.',
			de: 'Sie gehen zum ersten Mal in Ihrem neuen Land zum Arzt. Der Arzt fragt, was Ihnen fehlt.',
			it: 'Vai dal medico per la prima volta nel tuo nuovo paese. Il medico ti chiede che disturbi hai.',
			tr: 'Yeni ülkenizde ilk kez doktora gidiyorsunuz. Doktor şikâyetinizin ne olduğunu soruyor.',
			ru: 'Вы впервые пришли к врачу в новой стране. Врач спрашивает, на что вы жалуетесь.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The doctor explains unfamiliar terms in everyday language and asks if anything needs clarifying',
			es: 'Por ejemplo: el médico explica los términos poco conocidos con palabras sencillas y pregunta si queda alguna duda',
			fr: 'Par exemple : le médecin explique les termes peu familiers avec des mots simples et demande s’il faut préciser quelque chose',
			de: 'Zum Beispiel: Der Arzt erklärt unbekannte Begriffe in Alltagssprache und fragt, ob noch etwas unklar ist',
			it: 'Per esempio: il medico spiega i termini meno familiari con parole semplici e chiede se serve chiarire qualcosa',
			tr: 'Örneğin: doktor bilinmeyen terimleri günlük dille anlatıyor ve açıklanması gereken bir şey olup olmadığını soruyor',
			ru: 'Например: врач объясняет незнакомые термины простыми словами и спрашивает, что ещё нужно уточнить',
		}),
		conversationGoals: localizedList({
			en: [
				'Ask the doctor what might be causing the cough that has kept you awake for a week and what to do about it.',
				'Arrange a routine check-up. Your last one was more than a year ago.',
				'Make a plan with the doctor to continue your type 1 diabetes care after the move. You have one week’s supply of insulin left.',
			],
			es: [
				'Averiguar con el médico qué puede estar causando la tos que lleva una semana sin dejarte dormir y qué hacer.',
				'Concertar una revisión rutinaria. La última fue hace más de un año.',
				'Acordar con el médico cómo continuar el tratamiento de la diabetes tipo 1 tras la mudanza. Te queda insulina para una semana.',
			],
			fr: [
				'Demander au médecin ce qui peut causer la toux qui vous empêche de dormir depuis une semaine et quoi faire.',
				'Prévoir un bilan de santé de routine. Votre dernier bilan remonte à plus d’un an.',
				'Convenir avec le médecin de la suite de votre traitement pour le diabète de type 1 après le déménagement. Il vous reste de l’insuline pour une semaine.',
			],
			de: [
				'Beim Arzt klären, was hinter dem Husten steckt, der Ihnen seit einer Woche den Schlaf raubt, und was Sie dagegen tun können.',
				'Eine Vorsorgeuntersuchung vereinbaren. Die letzte ist mehr als ein Jahr her.',
				'Mit dem Arzt besprechen, wie Ihre Behandlung des Typ-1-Diabetes nach dem Umzug weitergeht. Ihr Insulin reicht noch für eine Woche.',
			],
			it: [
				'Chiedere al medico quale può essere la causa della tosse che da una settimana non ti lascia dormire e cosa fare.',
				'Fissare un controllo di routine. L’ultimo risale a più di un anno fa.',
				'Concordare con il medico come proseguire il trattamento del diabete di tipo 1 dopo il trasferimento. Ti resta insulina per una settimana.',
			],
			tr: [
				'Bir haftadır uyumanızı engelleyen öksürüğün nedenini ve ne yapabileceğinizi doktora sormak.',
				'Rutin bir sağlık kontrolü ayarlamak. Son kontrolünüzün üzerinden bir yıldan fazla zaman geçti.',
				'Taşındıktan sonra tip 1 diyabet tedavinize nasıl devam edeceğinizi doktorla kararlaştırmak. Bir haftalık insülininiz kaldı.',
			],
			ru: [
				'Выяснить у врача, почему кашель уже неделю мешает спать и что с этим делать.',
				'Записаться на профилактический осмотр. Последний был больше года назад.',
				'Договориться с врачом о продолжении лечения диабета 1-го типа после переезда. Инсулина осталось на неделю.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe how you feel and understand a doctor’s advice',
			es: 'Describir cómo te encuentras y entender los consejos del médico',
			fr: 'Décrire votre état et comprendre les conseils du médecin',
			de: 'Beschreiben, wie es Ihnen geht, und den Rat des Arztes verstehen',
			it: 'Descrivere come ti senti e capire i consigli del medico',
			tr: 'Nasıl hissettiğinizi anlatmak ve doktorun tavsiyelerini anlamak',
			ru: 'Описывать самочувствие и понимать советы врача',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant has recently moved to a new country and is seeing a general practitioner for the first time. You play the doctor, with a consistent personality. Greet them and ask what brings them in. Let the participant describe their own complaint and ask follow-up questions about symptoms, duration, medical history, medication and allergies, one or two at a time. Explain your assessment and recommendations as a doctor would to a patient, and answer questions about treatment or the local healthcare system. Do not invent the participant's symptoms. Stay in character.",
		),
	},*/
	/*{
		slug: 'meeting-the-neighbors',
		groupSlug: 'immigration',
		title: localized({
			en: 'Meeting the Neighbours',
			es: 'Conocer a los vecinos',
			fr: 'Faire connaissance avec les voisins',
			de: 'Die Nachbarn kennenlernen',
			it: 'Conoscere i vicini',
			tr: 'Komşularla tanışmak',
			ru: 'Знакомство с соседями',
		}),
		description: localized({
			en: 'You have just moved into a new apartment. A neighbour on your landing strikes up a conversation with the newcomer.',
			es: 'Acabas de instalarte en un piso nuevo. Un vecino del rellano se pone a charlar contigo.',
			fr: 'Vous venez d’emménager. Un voisin de palier engage la conversation avec vous.',
			de: 'Sie sind gerade in eine neue Wohnung gezogen. Ein Nachbar von Ihrem Stockwerk spricht Sie an.',
			it: 'Hai appena traslocato in un nuovo appartamento. Un vicino di pianerottolo attacca discorso con te.',
			tr: 'Yeni bir daireye taşındınız. Aynı kattaki bir komşu sizinle sohbet etmeye başlıyor.',
			ru: 'Вы только что въехали в новую квартиру. Сосед по лестничной клетке заговаривает с новичком.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The neighbour is organising a courtyard party and brings an invitation',
			es: 'Por ejemplo: la vecina organiza una fiesta en el patio y trae una invitación',
			fr: 'Par exemple : la voisine organise une fête dans la cour et apporte une invitation',
			de: 'Zum Beispiel: Die Nachbarin organisiert ein Hoffest und bringt eine Einladung vorbei',
			it: 'Per esempio: la vicina organizza una festa in cortile e porta un invito',
			tr: 'Örneğin: komşu avluda bir kutlama düzenliyor ve davetiye getiriyor',
			ru: 'Например: соседка устраивает праздник во дворе и приносит приглашение',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out where in the building to put the cardboard from your moving boxes.',
				'Arrange to have tea with your neighbour on Saturday afternoon.',
				'Find out from your neighbour where the nearest primary school and children’s clinic are.',
			],
			es: [
				'Averiguar dónde se deja en el edificio el cartón de las cajas de la mudanza.',
				'Quedar con el vecino para tomar un té el sábado por la tarde.',
				'Averiguar con el vecino dónde están la escuela primaria y el centro pediátrico más cercanos.',
			],
			fr: [
				'Savoir où déposer dans l’immeuble les cartons du déménagement.',
				'Convenir de prendre un thé ensemble samedi après-midi.',
				'Demander à votre voisin où se trouvent l’école primaire et le centre de consultation pédiatrique les plus proches.',
			],
			de: [
				'Herausfinden, wo Sie Ihre leeren Umzugskartons entsorgen können.',
				'Sich mit der Person von nebenan für Samstagnachmittag zum Tee verabreden.',
				'In der Nachbarschaft erfahren, wo die nächste Grundschule und die nächste Kinderarztpraxis sind.',
			],
			it: [
				'Scoprire dove lasciare nell’edificio il cartone degli scatoloni del trasloco.',
				'Organizzare un tè con chi abita accanto sabato pomeriggio.',
				'Scoprire dal vicino dove si trovano la scuola primaria e l’ambulatorio pediatrico più vicini.',
			],
			tr: [
				'Taşınma kolilerinin kartonlarını binada nereye bırakacağınızı öğrenmek.',
				'Komşunuzla cumartesi öğleden sonra çay içmek için buluşmayı kararlaştırmak.',
				'En yakın ilkokulun ve çocuk sağlığı polikliniğinin nerede olduğunu komşunuzdan öğrenmek.',
			],
			ru: [
				'Узнать, куда отнести пустые картонные коробки после переезда.',
				'Договориться с соседом выпить чаю в субботу после обеда.',
				'Узнать у соседа, где поблизости есть начальная школа и детская поликлиника.',
			],
		}),
		trainedSkills: localized({
			en: 'Introduce yourself and build good relations with neighbours',
			es: 'Presentarte y llevarte bien con los vecinos',
			fr: 'Vous présenter et entretenir de bonnes relations avec les voisins',
			de: 'Sich vorstellen und gute Nachbarschaft pflegen',
			it: 'Presentarti e costruire buoni rapporti con i vicini',
			tr: 'Kendinizi tanıtmak ve komşularla iyi ilişkiler kurmak',
			ru: 'Знакомиться, рассказывать о себе и налаживать добрососедские отношения',
		}),
		systemPrompt: withImmigrationCountryRule(
			"The participant has just moved into an apartment in a new country. On the landing, a neighbour notices the newcomer and starts a conversation. You play this neighbour, with a consistent personality, a history in the building and opinions about the building and the area. Introduce yourself, show natural curiosity about the participant and share local knowledge when it comes up. Respond to their questions, jokes and invitations as a real neighbour would, with your own boundaries. Do not invent the participant's background. Stay in character.",
		),
	},*/
	/*{
		slug: 'first-day-at-new-job',
		groupSlug: 'immigration',
		title: localized({
			en: 'First Day at a New Job',
			es: 'Primer día en el nuevo trabajo',
			fr: 'Premier jour dans un nouveau travail',
			de: 'Erster Tag im neuen Job',
			it: 'Primo giorno nel nuovo lavoro',
			tr: 'Yeni işte ilk gün',
			ru: 'Первый день на работе',
		}),
		description: localized({
			en: 'It’s your first day at your new job. A colleague meets you and shows you around.',
			es: 'Es tu primer día en el nuevo trabajo. Un compañero te recibe y te lo enseña todo.',
			fr: 'C’est votre premier jour dans votre nouveau travail. Un collègue vous accueille et vous fait visiter.',
			de: 'Es ist Ihr erster Tag im neuen Job. Ein Kollege empfängt Sie und zeigt Ihnen alles.',
			it: 'È il tuo primo giorno nel nuovo lavoro. Un collega ti accoglie e ti mostra tutto.',
			tr: 'Yeni işinizde ilk gününüz. Bir iş arkadaşı sizi karşılıyor ve her yeri gösteriyor.',
			ru: 'Ваш первый день на новой работе. Коллега встречает вас и всё показывает.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The office is moving, and the colleague gives the tour among stacks of boxes',
			es: 'Por ejemplo: la oficina está de mudanza y el compañero hace el recorrido entre montones de cajas',
			fr: 'Par exemple : le bureau déménage et le collègue fait la visite entre les piles de cartons',
			de: 'Zum Beispiel: Das Büro zieht um, und der Kollege führt zwischen Kistenstapeln hindurch',
			it: 'Per esempio: l’ufficio sta traslocando e il collega fa fare il giro tra pile di scatoloni',
			tr: 'Örneğin: ofis taşınıyor, iş arkadaşı koli yığınlarının arasında ofisi gezdiriyor',
			ru: 'Например: офис переезжает, и коллега проводит экскурсию среди стопок коробок',
		}),
		conversationGoals: localizedList({
			en: [
				'Get access to the team calendar in time to join the 10 a.m. meeting.',
				'Arrange to meet your colleague in the cafeteria at 12:30 to get to know the team over lunch.',
			],
			es: [
				'Conseguir acceso al calendario del equipo a tiempo para asistir a la reunión de las diez de la mañana.',
				'Quedar con un colega a las doce y media en el comedor para conocer al equipo durante el almuerzo.',
			],
			fr: [
				'Obtenir l’accès au calendrier de l’équipe à temps pour participer à la réunion de 10 h.',
				'Donner rendez-vous à votre collègue à la cantine à 12 h 30 pour faire connaissance avec l’équipe en déjeunant.',
			],
			de: [
				'Rechtzeitig Zugriff auf den Teamkalender bekommen, um an der Besprechung um 10 Uhr teilzunehmen.',
				'Sich um 12:30 Uhr mit der Person aus dem Team in der Kantine verabreden, um die anderen beim Mittagessen kennenzulernen.',
			],
			it: [
				'Ottenere accesso al calendario del team in tempo per partecipare alla riunione delle dieci.',
				'Darsi appuntamento in mensa alle dodici e mezza per conoscere il resto del team durante il pranzo.',
			],
			tr: [
				'Saat 10’daki toplantıya katılabilmek için ekip takvimine zamanında erişim almak.',
				'Ekiple tanışmak için iş arkadaşınızla öğle yemeğinde saat 12.30’da yemekhanede buluşmayı kararlaştırmak.',
			],
			ru: [
				'Получить доступ к календарю команды, чтобы успеть на планёрку в десять утра.',
				'Договориться пообедать с коллегой в столовой в половине первого, чтобы познакомиться с командой.',
			],
		}),
		trainedSkills: localized({
			en: 'Meet colleagues and learn how things work in a new workplace',
			es: 'Conocer a los compañeros y entender cómo funciona un nuevo lugar de trabajo',
			fr: 'Faire connaissance avec vos collègues et comprendre le fonctionnement d’un nouveau poste',
			de: 'Kollegen kennenlernen und verstehen, wie es am neuen Arbeitsplatz läuft',
			it: 'Conoscere i colleghi e capire come funziona il nuovo posto di lavoro',
			tr: 'İş arkadaşlarıyla tanışmak ve yeni iş yerinin işleyişini anlamak',
			ru: 'Знакомиться с коллегами и разбираться в порядках на новом месте',
		}),
		systemPrompt: withImmigrationCountryRule(
			"It is the participant's first day at a new job in the country they have moved to. A colleague meets them and starts showing them around the workplace. You play this colleague, with a consistent personality. The kind of company and job comes from the participant's wishes; if none is given, choose an ordinary office. Introduce yourself, show the participant around and talk about colleagues, routines and unwritten rules as they come up. You decide what happens during the day and let the participant react and make their own choices. Do not invent the participant's skills or background. Stay in character.",
		),
	},*/
]
