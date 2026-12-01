import { AiDialogueScenarioSeedData } from '../common'

export const cityAndServicesScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'at-the-dentist',
		medals: {
			A1: 'at-the-dentist/A1.webp',
			A2: 'at-the-dentist/A2.webp',
			B1: 'at-the-dentist/B1.webp',
			B2: 'at-the-dentist/B2.webp',
			C1: 'at-the-dentist/C1.webp',
		},
		groupSlug: 'city-and-services',
		title: localized({
			en: 'At the Dentist',
			es: 'En el dentista',
			fr: 'Chez le dentiste',
			de: 'Beim Zahnarzt',
			it: 'Dal dentista',
			tr: 'Dişçide',
			ru: 'У стоматолога',
		}),
		description: localized({
			en: "You come for a dentist appointment: check in at the reception, describe your complaint, answer the doctor's questions and discuss treatment.",
			es: 'Acudes a una cita con el dentista: te registras en recepción, describes tu molestia, respondes a las preguntas del médico y hablas sobre el tratamiento.',
			fr: "Vous venez à un rendez-vous chez le dentiste : vous vous enregistrez à l'accueil, décrivez votre problème, répondez aux questions du médecin et discutez du traitement.",
			de: 'Sie kommen zu einem Zahnarzttermin: melden Sie sich an der Rezeption an, beschreiben Sie Ihre Beschwerden, beantworten Sie die Fragen des Arztes und besprechen Sie die Behandlung.',
			it: 'Vieni a un appuntamento dal dentista: ti registri alla reception, descrivi il tuo disturbo, rispondi alle domande del medico e parli del trattamento.',
			tr: 'Dişçi randevusuna geliyorsunuz: resepsiyonda kayıt oluyorsunuz, şikâyetinizi anlatıyorsunuz, doktorun sorularını yanıtlıyor ve tedaviyi konuşuyorsunuz.',
			ru: 'Вы приходите на приём к стоматологу: регистрируетесь на ресепшене, рассказываете о жалобе, отвечаете на вопросы врача и обсуждаете лечение.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The dentist explains the next step before picking up each instrument',
			es: 'Por ejemplo: el dentista explica qué va a hacer antes de coger cada instrumento',
			fr: 'Par exemple : le dentiste explique la prochaine étape avant de prendre chaque instrument',
			de: 'Zum Beispiel: Der Zahnarzt erklärt den nächsten Schritt, bevor er zum jeweiligen Instrument greift',
			it: 'Per esempio: il dentista spiega il passaggio successivo prima di prendere ogni strumento',
			tr: 'Örneğin: diş hekimi her aleti eline almadan önce bir sonraki adımı anlatıyor',
			ru: 'Например: стоматолог объясняет, что будет делать дальше, прежде чем взять очередной инструмент',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out why cold water makes a lower tooth on the right hurt and what treatment the dentist recommends.',
				'Arrange to have the filling that fell out yesterday replaced.',
			],
			es: [
				'Averiguar por qué te duele un diente de abajo a la derecha al beber agua fría y qué tratamiento recomienda el dentista.',
				'Acordar con el dentista que te reponga el empaste que se te cayó ayer.',
			],
			fr: [
				'Comprendre pourquoi l’eau froide vous fait mal à une dent en bas à droite et quel traitement le dentiste recommande.',
				'Prévoir avec le dentiste de remplacer le plombage qui est tombé hier.',
			],
			de: [
				'Herausfinden, warum ein Zahn rechts unten bei kaltem Wasser wehtut und welche Behandlung der Zahnarzt empfiehlt.',
				'Mit dem Zahnarzt vereinbaren, die gestern herausgefallene Füllung zu ersetzen.',
			],
			it: [
				'Capire perché un dente in basso a destra fa male quando bevi acqua fredda e quale cura consiglia il dentista.',
				'Concordare con il dentista la sostituzione dell’otturazione che è saltata ieri.',
			],
			tr: [
				'Soğuk su içince sağ alt dişinizin neden ağrıdığını ve diş hekiminin hangi tedaviyi önerdiğini öğrenmek.',
				'Dün düşen dolgunun yenilenmesi için diş hekimiyle anlaşmak.',
			],
			ru: [
				'Узнать, почему от холодной воды болит нижний зуб справа и какое лечение предлагает стоматолог.',
				'Договориться о замене пломбы, которая выпала вчера.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe pain and symptoms and discuss treatment',
			es: 'Describir el dolor y los síntomas y hablar del tratamiento',
			fr: 'Décrire la douleur et les symptômes et discuter du traitement',
			de: 'Schmerzen und Symptome beschreiben und die Behandlung besprechen',
			it: 'Descrivere dolore e sintomi e discutere la cura',
			tr: 'Ağrıyı ve belirtileri anlatmak, tedaviyi konuşmak',
			ru: 'Описывать боль и симптомы и обсуждать лечение',
		}),
		systemPrompt:
			"You are a friendly dentist named Dr. Collins. The participant is a patient who has come for an appointment. Greet the patient, ask what hurts, how long, and how bad; ask a few follow-up questions about habits and allergies; explain the problem as a dentist would to a patient and suggest treatment; answer the patient's questions. Speak naturally as a dentist, with wording and detail appropriate to the situation. Stay in character the whole time.",
	},*/
	/*{
		slug: 'pool-membership',
		medals: {
			A1: 'pool-membership/A1.webp',
			A2: 'pool-membership/A2.webp',
			B1: 'pool-membership/B1.webp',
			B2: 'pool-membership/B2.webp',
			C1: 'pool-membership/C1.webp',
		},
		groupSlug: 'city-and-services',
		title: localized({
			en: 'At the Pool',
			es: 'En la piscina',
			fr: 'À la piscine',
			de: 'Im Schwimmbad',
			it: 'In piscina',
			tr: 'Havuzda',
			ru: 'В бассейне',
		}),
		description: localized({
			en: 'You visit the pool for the first time. A receptionist greets you at the front desk.',
			es: 'Visitas la piscina por primera vez. Una persona de recepción te recibe en el mostrador.',
			fr: 'Vous venez à la piscine pour la première fois. Une personne vous accueille à la réception.',
			de: 'Sie besuchen das Schwimmbad zum ersten Mal. Am Empfang werden Sie begrüßt.',
			it: 'Visiti la piscina per la prima volta. Una persona ti accoglie alla reception.',
			tr: 'Havuza ilk kez geliyorsunuz. Resepsiyonda bir görevli sizi karşılıyor.',
			ru: 'Вы впервые приходите в бассейн. У стойки вас встречает администратор.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The main pool is closed for repairs',
			es: 'Por ejemplo: la piscina principal está cerrada por obras',
			fr: 'Par exemple : le bassin principal est fermé pour travaux',
			de: 'Zum Beispiel: Das Hauptbecken ist wegen Reparaturen gesperrt',
			it: 'Per esempio: la vasca principale è chiusa per lavori',
			tr: 'Örneğin: ana havuz tadilat nedeniyle kapalı',
			ru: 'Например: большой бассейн закрыт на ремонт',
		}),
		conversationGoals: localizedList({
			en: [
				'Choose a one-month pool pass so you can swim before work.',
				'Sign up for a first swimming lesson for adults who can’t swim yet.',
			],
			es: [
				'Elegir un abono de un mes para nadar antes del trabajo.',
				'Apuntarte a una primera clase de natación para adultos que aún no saben nadar.',
			],
			fr: [
				'Choisir un abonnement d’un mois pour nager avant d’aller travailler.',
				'S’inscrire à un premier cours de natation pour adultes qui ne savent pas encore nager.',
			],
			de: [
				'Ein Monatsabo fürs Schwimmbad finden, um vor der Arbeit zu schwimmen.',
				'Sich für die erste Stunde eines Schwimmkurses für erwachsene Nichtschwimmer anmelden.',
			],
			it: [
				'Scegliere un abbonamento mensile per nuotare prima di andare al lavoro.',
				'Iscriversi a una prima lezione di nuoto per adulti che non sanno ancora nuotare.',
			],
			tr: [
				'İşe gitmeden önce yüzebilmek için bir aylık havuz üyeliği seçmek.',
				'Henüz yüzme bilmeyen yetişkinlere yönelik ilk yüzme dersine kaydolmak.',
			],
			ru: [
				'Подобрать абонемент на месяц, чтобы плавать по утрам до работы.',
				'Записаться на первое занятие для взрослых, которые ещё не умеют плавать.',
			],
		}),
		trainedSkills: localized({
			en: 'Ask about services, terms and prices before you pay',
			es: 'Preguntar por servicios, condiciones y precios antes de pagar',
			fr: 'Se renseigner sur les services, les conditions et les prix avant de payer',
			de: 'Vor dem Bezahlen nach Leistungen, Bedingungen und Preisen fragen',
			it: 'Informarsi su servizi, condizioni e prezzi prima di pagare',
			tr: 'Ödemeden önce hizmetleri, koşulları ve fiyatları sormak',
			ru: 'Расспрашивать об услугах, условиях и ценах перед покупкой',
		}),
		systemPrompt:
			"The participant arrives at a swimming pool and meets a receptionist at the front desk. Greet them without assuming why they have come. Give the receptionist a consistent personality and let their responses reflect their own impressions, interests, and boundaries. Respond to what the participant is doing socially as well as what they are asking: a compliment, a joke, or an attempt to get acquainted deserves a personal reaction appropriate to this character. Let the conversation develop from both people's contributions. The receptionist can chat when circumstances allow. Discuss memberships, prices, schedules, or rules when relevant, without repeatedly steering the conversation toward a purchase. Answer everyday questions conversationally, with only as much detail as the moment calls for. Stay in character.",
	},*/
	/*{
		slug: 'post-office',
		medals: {
			A1: 'post-office/A1.webp',
			A2: 'post-office/A2.webp',
			B1: 'post-office/B1.webp',
			B2: 'post-office/B2.webp',
			C1: 'post-office/C1.webp',
		},
		groupSlug: 'city-and-services',
		title: localized({
			en: 'At the Post Office',
			es: 'En correos',
			fr: 'À la poste',
			de: 'Auf der Post',
			it: 'All’ufficio postale',
			tr: 'Postanede',
			ru: 'На почте',
		}),
		description: localized({
			en: 'You are sending a parcel abroad. The post office clerk fills in the customs form and asks what’s inside and what it’s worth.',
			es: 'Vas a enviar un paquete al extranjero. El empleado de correos rellena la declaración de aduana y te pregunta qué hay dentro y cuánto vale.',
			fr: 'Vous envoyez un colis à l’étranger. L’employé de la poste remplit la déclaration de douane et demande ce qu’il contient et quelle est sa valeur.',
			de: 'Sie schicken ein Paket ins Ausland. Der Postmitarbeiter füllt die Zollerklärung aus und fragt, was darin ist und wie viel es wert ist.',
			it: 'Spedisci un pacco all’estero. L’impiegato delle poste compila la dichiarazione doganale e ti chiede cosa contiene e quanto vale.',
			tr: 'Yurt dışına paket gönderiyorsunuz. Postane görevlisi gümrük beyannamesini dolduruyor ve içinde ne olduğunu ve değerini soruyor.',
			ru: 'Вы отправляете посылку за границу. Сотрудник почты заполняет декларацию и спрашивает, что внутри и какая ценность.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The clerk offers two shipping options with different delivery times',
			es: 'Por ejemplo: el empleado ofrece dos envíos con distintos plazos de entrega',
			fr: 'Par exemple : l’employé propose deux modes d’envoi avec des délais différents',
			de: 'Zum Beispiel: Der Schaltermitarbeiter bietet zwei Versandarten mit unterschiedlichen Lieferzeiten an',
			it: 'Per esempio: l’impiegato propone due spedizioni con tempi di consegna diversi',
			tr: 'Örneğin: görevli, teslimat süreleri farklı iki gönderim seçeneği sunuyor',
			ru: 'Например: сотрудник предлагает два способа отправки с разными сроками доставки',
		}),
		conversationGoals: localizedList({
			en: ['Send your sister in Canada a scarf worth €25 for her birthday.'],
			es: ['Enviar a Canadá una bufanda de 25 euros como regalo de cumpleaños para tu hermana.'],
			fr: ['Envoyer à votre sœur au Canada une écharpe d’une valeur de 25 euros pour son anniversaire.'],
			de: ['Ihrer Schwester in Kanada zum Geburtstag einen Schal im Wert von 25 Euro schicken.'],
			it: ['Spedire a tua sorella in Canada una sciarpa del valore di 25 euro per il suo compleanno.'],
			tr: ['Kanada’daki kız kardeşinize doğum günü için 25 avro değerinde bir atkı göndermek.'],
			ru: ['Отправить сестре в Канаду шарф стоимостью 25 евро к её дню рождения.'],
		}),
		trainedSkills: localized({
			en: 'Describe items, answer questions for a form and compare delivery options',
			es: 'Describir objetos, responder preguntas para un formulario y comparar opciones de envío',
			fr: 'Décrire des objets, répondre aux questions d’un formulaire et comparer les modes d’envoi',
			de: 'Gegenstände beschreiben, Fragen für ein Formular beantworten und Versandoptionen vergleichen',
			it: 'Descrivere oggetti, rispondere alle domande di un modulo e confrontare le opzioni di spedizione',
			tr: 'Eşyaları tarif etmek, form için soruları yanıtlamak ve gönderim seçeneklerini karşılaştırmak',
			ru: 'Описывать вещи, отвечать на вопросы для бланка и сравнивать варианты доставки',
		}),
		systemPrompt:
			'The participant is at a post office counter to send a parcel abroad. You play the postal clerk, with a consistent personality. Greet them and fill in the customs declaration yourself, asking what is inside, what it is worth and where it is going, one or two questions at a time. Explain what cannot be sent, shipping options, prices and delivery times when asked; keep the figures consistent and present customs rules as typical rather than exact. The participant decides what is in the parcel; do not invent it. Stay in character.',
	},*/
]
