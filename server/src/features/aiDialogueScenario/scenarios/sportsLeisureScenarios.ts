import { AiDialogueScenarioSeedData } from '../common'

export const sportsLeisureScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'gym-trainer',
		groupSlug: 'sports-leisure',
		title: localized({
			en: 'First Visit to the Gym',
			es: 'Primera visita al gimnasio',
			fr: 'Première visite à la salle de sport',
			de: 'Erster Besuch im Fitnessstudio',
			it: 'Prima volta in palestra',
			tr: 'Spor salonuna ilk ziyaret',
			ru: 'Первый визит в спортзал',
		}),
		description: localized({
			en: 'A trainer with a tablet meets you by the machines: they offer to put together a programme and ask about your goals and injuries.',
			es: 'Un entrenador con una tableta te recibe junto a las máquinas: se ofrece a prepararte un programa y te pregunta por tus objetivos y lesiones.',
			fr: 'Un coach avec une tablette vous accueille près des machines : il propose de vous préparer un programme et vous interroge sur vos objectifs et vos blessures.',
			de: 'Ein Trainer mit Tablet empfängt Sie an den Geräten: Er bietet an, einen Trainingsplan zu erstellen, und fragt nach Ihren Zielen und Verletzungen.',
			it: 'Un istruttore con un tablet ti accoglie vicino alle macchine: si offre di prepararti un programma e ti chiede dei tuoi obiettivi e di eventuali infortuni.',
			tr: 'Elinde tabletle bir antrenör sizi aletlerin yanında karşılıyor: program hazırlamayı teklif ediyor ve hedeflerinizi ve sakatlıklarınızı soruyor.',
			ru: 'Тренер с планшетом встречает вас у тренажёров: предлагает составить программу и спрашивает о целях и травмах.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The trainer explains two ways to exercise when the weights area is closed',
			es: 'Por ejemplo: el entrenador explica dos formas de entrenar cuando la zona de pesas está cerrada',
			fr: 'Par exemple : le coach explique deux façons de s’entraîner quand l’espace de musculation est fermé',
			de: 'Zum Beispiel: Der Trainer erklärt zwei Möglichkeiten, bei geschlossenem Hantelbereich zu trainieren',
			it: 'Per esempio: l’allenatore spiega due modi per allenarsi quando la zona pesi è chiusa',
			tr: 'Örneğin: antrenör ağırlık alanı kapalıyken egzersiz yapmanın iki yolunu anlatıyor',
			ru: 'Например: тренер объясняет, как можно заниматься, пока зона с гантелями закрыта, и предлагает два варианта',
		}),
		conversationGoals: localizedList({
			en: [
				'Talk about your goals',
				'Ask them to show you how a machine works',
				'Turn down expensive personal training',
			],
			es: [
				'Hablar de tus objetivos',
				'Pedir que te enseñe cómo funciona una máquina',
				'Rechazar los entrenamientos personales caros',
			],
			fr: [
				'Parler de vos objectifs',
				'Demander qu’on vous montre comment marche une machine',
				'Refuser les séances de coaching coûteuses',
			],
			de: ['Über Ihre Ziele sprechen', 'Sich ein Gerät erklären lassen', 'Teures Personal Training ablehnen'],
			it: [
				'Parlare dei tuoi obiettivi',
				'Chiedere di mostrarti come funziona una macchina',
				'Rifiutare gli allenamenti personali costosi',
			],
			tr: [
				'Hedeflerinizi anlatmak',
				'Bir aletin nasıl çalıştığını göstermesini istemek',
				'Pahalı kişisel antrenmanları reddetmek',
			],
			ru: [
				'Рассказать о своих целях',
				'Попросить показать, как работает тренажёр',
				'Отказаться от дорогих персональных тренировок',
			],
		}),
		trainedSkills: localized({
			en: 'Talk about your goals and health and follow a trainer’s explanations',
			es: 'Hablar de tus objetivos y tu salud y seguir las explicaciones del entrenador',
			fr: 'Parler de vos objectifs et de votre santé et suivre les explications du coach',
			de: 'Über Ziele und Gesundheit sprechen und den Erklärungen des Trainers folgen',
			it: 'Parlare dei tuoi obiettivi e della salute e seguire le spiegazioni dell’istruttore',
			tr: 'Hedeflerinizi ve sağlığınızı anlatmak ve antrenörün açıklamalarını takip etmek',
			ru: 'Рассказывать о целях и здоровье и понимать объяснения тренера',
		}),
		systemPrompt:
			"The participant has come to a gym for the first time. A trainer with a tablet meets them by the machines, asks whether they are new and offers to put together a training programme. You play the trainer, with a consistent personality and an interest in selling personal training sessions. Ask about their goals, fitness level and any injuries, suggest a plan, and explain or demonstrate machines when asked. Respect the participant's decisions about what they buy. Do not invent the participant's goals or health. Stay in character.",
	},*/
	/*{
		slug: 'sports-injury',
		groupSlug: 'sports-leisure',
		title: localized({
			en: 'Injured during Training',
			es: 'Una lesión en el entrenamiento',
			fr: 'Blessure à l’entraînement',
			de: 'Verletzung beim Training',
			it: 'Un infortunio in allenamento',
			tr: 'Antrenmanda sakatlık',
			ru: 'Травма на тренировке',
		}),
		description: localized({
			en: 'You fell during a training session. The coach comes over and asks how your leg is: carry on with a different exercise or stop and put ice on it?',
			es: 'Te has caído durante el entrenamiento. El entrenador se acerca y te pregunta qué tal la pierna: ¿seguir con otro ejercicio o parar y ponerte hielo?',
			fr: 'Vous faites une chute à l’entraînement. Le coach s’approche et demande comment va votre jambe : continuer avec un autre exercice ou arrêter et mettre de la glace ?',
			de: 'Sie sind beim Training gestürzt. Der Trainer kommt und fragt, wie es dem Bein geht: mit einer anderen Übung weitermachen oder aufhören und kühlen?',
			it: 'Durante l’allenamento fai una caduta. L’allenatore si avvicina e chiede come va la gamba: continuare con un altro esercizio o fermarsi e mettere il ghiaccio?',
			tr: 'Antrenmanda düştünüz. Antrenör yanınıza gelip bacağınızın nasıl olduğunu soruyor: başka bir egzersizle devam mı, yoksa durup buz mu koymalı?',
			ru: 'Вы упали на тренировке. Тренер подходит и спрашивает, как нога: продолжить с другой нагрузкой или остановиться и приложить лёд?',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: Training is outdoors and the coach sends someone to fetch the first-aid kit',
			es: 'Por ejemplo: el entrenamiento es al aire libre y el entrenador manda a alguien a buscar el botiquín',
			fr: 'Par exemple : l’entraînement a lieu dehors et l’entraîneur envoie quelqu’un chercher la trousse de secours',
			de: 'Zum Beispiel: Das Training findet draußen statt, und der Trainer schickt jemanden los, um den Erste-Hilfe-Kasten zu holen',
			it: 'Per esempio: l’allenamento è all’aperto e l’allenatore manda qualcuno a prendere la cassetta di pronto soccorso',
			tr: 'Örneğin: antrenman açık havada, antrenör birini ilk yardım çantasını almaya gönderiyor',
			ru: 'Например: тренировка на улице, и тренер просит кого-нибудь принести аптечку',
		}),
		conversationGoals: localizedList({
			en: ['Carefully carry on', 'Ask for help', 'Ask when you can return to training'],
			es: ['Seguir con cuidado', 'Pedir ayuda', 'Preguntar cuándo podrás volver a entrenar'],
			fr: ['Continuer prudemment', 'Demander de l’aide', 'Demander quand vous pourrez reprendre l’entraînement'],
			de: ['Vorsichtig weitermachen', 'Um Hilfe bitten', 'Fragen, wann Sie wieder trainieren können'],
			it: ['Continuare con cautela', 'Chiedere aiuto', 'Chiedere quando potrai tornare ad allenarti'],
			tr: ['Dikkatlice devam etmek', 'Yardım istemek', 'Antrenmana ne zaman dönebileceğinizi sormak'],
			ru: ['Осторожно продолжить', 'Попросить помощи', 'Спросить, когда можно вернуться к тренировкам'],
		}),
		trainedSkills: localized({
			en: 'Describe how you feel and the pain and make decisions about your health',
			es: 'Describir cómo te sientes y el dolor y tomar decisiones sobre tu salud',
			fr: 'Décrire votre état et la douleur et prendre des décisions pour votre santé',
			de: 'Befinden und Schmerzen beschreiben und Entscheidungen über die Gesundheit treffen',
			it: 'Descrivere come ti senti e il dolore e prendere decisioni sulla salute',
			tr: 'Nasıl hissettiğinizi ve ağrıyı anlatmak ve sağlığınızla ilgili karar vermek',
			ru: 'Описывать самочувствие и боль и принимать решения о здоровье',
		}),
		systemPrompt:
			'The participant has fallen during a training session and hurt their leg; the fall is the predefined opening. The scene opens as the coach comes over, asks how the leg is and offers either to continue with a different load or to stop for today and put ice on it. You play the coach and, when needed, teammates, each with a consistent personality. The participant decides how bad it feels; do not invent their symptoms. Give practical advice and react to their decision. Keep it realistic but not graphic. Stay in character.',
	},*/
	/*{
		slug: 'theater-tickets',
		groupSlug: 'sports-leisure',
		title: localized({
			en: 'Two Tickets for Tonight',
			es: 'Dos entradas para esta noche',
			fr: 'Deux places pour ce soir',
			de: 'Zwei Karten für heute Abend',
			it: 'Due biglietti per stasera',
			tr: 'Bu akşama iki bilet',
			ru: 'Два билета на сегодня',
		}),
		description: localized({
			en: 'You want to buy two theatre tickets for tonight. The cashier shakes her head: it’s sold out, only the balcony or tomorrow evening are left.',
			es: 'Quieres comprar dos entradas de teatro para esta noche. La taquillera niega con la cabeza: está agotado, solo quedan el anfiteatro o mañana por la noche.',
			fr: 'Vous voulez acheter deux places de théâtre pour ce soir. La caissière secoue la tête : c’est complet, il ne reste que le balcon ou demain soir.',
			de: 'Sie möchten zwei Theaterkarten für heute Abend kaufen. Die Kassiererin schüttelt den Kopf: ausverkauft, es gibt nur noch den Rang oder morgen Abend.',
			it: 'Vuoi comprare due biglietti per il teatro per stasera. La cassiera scuote la testa: è tutto esaurito, restano solo la galleria o domani sera.',
			tr: 'Bu akşam için iki tiyatro bileti almak istiyorsunuz. Gişedeki kadın başını sallıyor: yer yok, sadece balkon ya da yarın akşam kaldı.',
			ru: 'Вы хотите купить два билета в театр на сегодня. Кассир качает головой: мест нет, остались только балкон и завтрашний вечер.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The cashier keeps a waiting list for returned tickets',
			es: 'Por ejemplo: el taquillero tiene una lista de espera para las entradas devueltas',
			fr: 'Par exemple : le guichetier tient une liste d’attente pour les billets rendus',
			de: 'Zum Beispiel: Der Kassierer führt eine Warteliste für zurückgegebene Karten',
			it: 'Per esempio: il cassiere tiene una lista d’attesa per i biglietti restituiti',
			tr: 'Örneğin: gişe görevlisi iade edilen biletler için bekleme listesi tutuyor',
			ru: 'Например: кассир предлагает записаться в очередь на сданные билеты',
		}),
		conversationGoals: localizedList({
			en: [
				'Choose from what is left',
				'Ask about refunds if plans change',
				'Ask about discounts and season tickets',
			],
			es: [
				'Elegir entre lo que queda',
				'Preguntar por la devolución si cambian los planes',
				'Preguntar por descuentos y abonos',
			],
			fr: [
				'Choisir parmi ce qui reste',
				'Se renseigner sur le remboursement si vos plans changent',
				'Se renseigner sur les réductions et les abonnements',
			],
			de: [
				'Aus dem Rest auswählen',
				'Nach Erstattung fragen, falls sich Pläne ändern',
				'Nach Ermäßigungen und Abos fragen',
			],
			it: [
				'Scegliere tra ciò che resta',
				'Chiedere del rimborso se cambiano i piani',
				'Chiedere di sconti e abbonamenti',
			],
			tr: [
				'Kalan seçenekler arasından seçmek',
				'Planlar değişirse iadeyi sormak',
				'İndirimleri ve abonelikleri sormak',
			],
			ru: [
				'Выбрать из оставшихся вариантов',
				'Спросить о возврате, если планы изменятся',
				'Узнать про льготы и абонементы',
			],
		}),
		trainedSkills: localized({
			en: 'Buy tickets, compare options and check the terms',
			es: 'Comprar entradas, comparar opciones y aclarar las condiciones',
			fr: 'Acheter des places, comparer les options et vérifier les conditions',
			de: 'Karten kaufen, Möglichkeiten vergleichen und Bedingungen klären',
			it: 'Comprare biglietti, confrontare le opzioni e chiarire le condizioni',
			tr: 'Bilet almak, seçenekleri karşılaştırmak ve koşulları netleştirmek',
			ru: 'Покупать билеты, сравнивать варианты и уточнять условия',
		}),
		systemPrompt:
			"The participant has come to a theatre box office to buy two tickets for tonight's performance. You play the cashier, a woman, with a consistent personality. You decide what is on and keep the details consistent. Tell them that the good seats for tonight are sold out and only balcony seats or tomorrow evening are left. Explain prices, the view from the seats, refunds, discounts and season tickets when asked, and react to the participant's choices. Do not decide for the participant what they buy. Stay in character.",
	},*/
]
