import { AiDialogueScenarioSeedData } from '../common'

export const cityAndServicesScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'at-the-dentist',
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
		conversationIdeas: localizedList({
			en: [
				'Describe where it hurts and how',
				'Ask about treatment options and the cost',
				'Admit you are scared and ask for an anaesthetic',
			],
			es: [
				'Describir dónde y cómo te duele',
				'Preguntar por las opciones de tratamiento y el precio',
				'Confesar que tienes miedo y pedir anestesia',
			],
			fr: [
				'Décrire où et comment vous avez mal',
				'Se renseigner sur les traitements et leur prix',
				'Avouer que vous avez peur et demander une anesthésie',
			],
			de: [
				'Beschreiben, wo und wie es wehtut',
				'Nach Behandlungsmöglichkeiten und Kosten fragen',
				'Zugeben, dass Sie Angst haben, und um Betäubung bitten',
			],
			it: [
				'Descrivere dove e come fa male',
				'Chiedere le opzioni di cura e il prezzo',
				'Ammettere di avere paura e chiedere l’anestesia',
			],
			tr: [
				'Nerenizin ve nasıl ağrıdığını anlatmak',
				'Tedavi seçeneklerini ve fiyatı sormak',
				'Korktuğunuzu söyleyip uyuşturma istemek',
			],
			ru: [
				'Описать, где и как болит',
				'Расспросить о вариантах лечения и цене',
				'Признаться, что боитесь, и попросить обезболивание',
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
		conversationIdeas: localizedList({
			en: ['Ask about memberships and prices', 'Ask about opening hours and rules', 'Ask for a trial visit'],
			es: [
				'Preguntar por los abonos y los precios',
				'Preguntar por el horario y las normas',
				'Pedir una visita de prueba',
			],
			fr: [
				'Se renseigner sur les abonnements et les tarifs',
				'Demander les horaires et le règlement',
				'Demander une séance d’essai',
			],
			de: [
				'Nach Abos und Preisen fragen',
				'Nach Öffnungszeiten und Regeln fragen',
				'Um einen Probebesuch bitten',
			],
			it: ['Informarsi su abbonamenti e prezzi', 'Chiedere orari e regolamento', 'Chiedere un ingresso di prova'],
			tr: ['Üyelikleri ve fiyatları sormak', 'Çalışma saatlerini ve kuralları sormak', 'Deneme girişi istemek'],
			ru: ['Узнать про абонементы и цены', 'Спросить про расписание и правила', 'Попросить пробное посещение'],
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
		conversationIdeas: localizedList({
			en: [
				'Describe the contents and their value',
				'Ask what can’t be sent',
				'Choose the shipping method and delivery time',
			],
			es: [
				'Describir el contenido y su valor',
				'Preguntar qué no se puede enviar',
				'Elegir el tipo de envío y el plazo',
			],
			fr: [
				'Décrire le contenu et sa valeur',
				'Demander ce qu’on ne peut pas envoyer',
				'Choisir le mode d’envoi et le délai',
			],
			de: [
				'Inhalt und Wert beschreiben',
				'Fragen, was man nicht verschicken darf',
				'Versandart und Lieferzeit wählen',
			],
			it: [
				'Descrivere il contenuto e il suo valore',
				'Chiedere cosa non si può spedire',
				'Scegliere il tipo di spedizione e i tempi',
			],
			tr: [
				'İçeriği ve değerini anlatmak',
				'Nelerin gönderilemeyeceğini sormak',
				'Gönderim şeklini ve süresini seçmek',
			],
			ru: [
				'Описать содержимое и его ценность',
				'Уточнить, что нельзя отправлять',
				'Выбрать способ отправки и срок',
			],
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
