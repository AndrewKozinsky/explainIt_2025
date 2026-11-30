import { AiDialogueScenarioSeedData } from '../common'

export const sportsLeisureScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'gym-trainer',
		medals: {
			A1: 'gym-trainer/A1.webp',
			A2: 'gym-trainer/A2.webp',
			B1: 'gym-trainer/B1.webp',
			B2: 'gym-trainer/B2.webp',
			C1: 'gym-trainer/C1.webp',
		},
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
				'Find a beginner programme to help you get less tired on the stairs, with two 40-minute gym sessions a week.',
				'Find out what help beginners get with a standard membership so you can decide whether personal training is worth paying for.',
			],
			es: [
				'Encontrar un programa para principiantes que te ayude a cansarte menos al subir escaleras, con dos sesiones de 40 minutos a la semana.',
				'Averiguar qué ayuda para principiantes incluye el abono normal para decidir si te compensa pagar por el entrenamiento personal.',
			],
			fr: [
				'Trouver un programme de débutant pour monter les escaliers avec moins d’effort, à raison de deux séances de 40 minutes par semaine.',
				'Savoir quelle aide est comprise dans l’abonnement standard pour les débutants afin de décider si des séances individuelles valent le coût.',
			],
			de: [
				'Ein Einsteigerprogramm finden, um beim Treppensteigen weniger schnell müde zu werden, mit zwei Trainingseinheiten von je 40 Minuten pro Woche.',
				'Klären, welche Unterstützung für Anfänger im Standardabo enthalten ist, um zu entscheiden, ob sich Personal Training für Sie lohnt.',
			],
			it: [
				'Trovare un programma per principianti per affaticarti meno quando sali le scale, con due allenamenti da 40 minuti alla settimana.',
				'Capire quale aiuto per principianti è compreso nell’abbonamento standard per decidere se vale la pena pagare per lezioni individuali.',
			],
			tr: [
				'Merdiven çıkarken daha az yorulmak için haftada iki kez 40 dakika ayırabileceğiniz bir başlangıç programı seçmek.',
				'Standart üyeliğin yeni başlayanlara hangi desteği sunduğunu öğrenerek bire bir antrenmana para vermeye değip değmeyeceğine karar vermek.',
			],
			ru: [
				'Подобрать программу для новичка с двумя занятиями по 40 минут в неделю, чтобы меньше уставать при подъёме по лестнице.',
				'Узнать, какая помощь новичкам входит в обычный абонемент, чтобы решить, стоит ли отдельно платить за персональные занятия.',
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
		medals: {
			A1: 'sports-injury/A1.webp',
			A2: 'sports-injury/A2.webp',
			B1: 'sports-injury/B1.webp',
			B2: 'sports-injury/B2.webp',
			C1: 'sports-injury/C1.webp',
		},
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
			en: [
				'Explain to the coach that your right knee hurts even at rest after the fall and that you want to stop training for today.',
				'Find out how to let the coach know you may miss your paid session on Thursday and whether you can reschedule it.',
			],
			es: [
				'Explicar al entrenador que, tras la caída, te duele la rodilla derecha incluso en reposo y que prefieres terminar el entrenamiento por hoy.',
				'Averiguar cómo avisar de que podrías faltar a la sesión del jueves que ya has pagado y si puedes cambiarla de día.',
			],
			fr: [
				'Expliquer à la personne qui vous entraîne que, depuis votre chute, votre genou droit vous fait mal même au repos et que vous souhaitez arrêter la séance pour aujourd’hui.',
				'Savoir comment signaler que vous risquez de manquer la séance de jeudi déjà payée et si vous pouvez la reporter.',
			],
			de: [
				'Erklären, dass Ihr rechtes Knie nach dem Sturz auch in Ruhe wehtut und Sie das Training für heute beenden wollen.',
				'Klären, wie Sie Bescheid geben können, falls Sie die bereits bezahlte Einheit am Donnerstag verpassen, und ob sich der Termin verschieben lässt.',
			],
			it: [
				'Spiegare che dopo la caduta il ginocchio destro fa male anche a riposo e che per oggi vuoi interrompere l’allenamento.',
				'Capire come avvisare che potresti saltare l’allenamento di giovedì già pagato e se puoi spostarlo a un altro giorno.',
			],
			tr: [
				'Düştükten sonra sağ dizinizin dinlenirken bile ağrıdığını ve bugünkü antrenmanı bitirmek istediğinizi antrenöre anlatmak.',
				'Ücretini ödediğiniz perşembe antrenmanına gelemeyebileceğinizi nasıl bildireceğinizi ve dersi başka güne alıp alamayacağınızı öğrenmek.',
			],
			ru: [
				'Объяснить тренеру, что после падения правое колено болит даже в покое и вы хотите закончить тренировку на сегодня.',
				'Выяснить, как предупредить о возможном пропуске оплаченной тренировки в четверг и можно ли перенести её на другой день.',
			],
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
		medals: {
			A1: 'theater-tickets/A1.webp',
			A2: 'theater-tickets/A2.webp',
			B1: 'theater-tickets/B1.webp',
			B2: 'theater-tickets/B2.webp',
			C1: 'theater-tickets/C1.webp',
		},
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
				'Find out whether there are two balcony seats together for tonight at up to €60 for the pair, and how well you can see the stage from them.',
				'Find out the exchange and refund terms for tomorrow’s tickets, since the other person works until seven and might miss the start.',
			],
			es: [
				'Averiguar si quedan dos asientos juntos en el balcón para esta noche por 60 euros como máximo en total y si desde allí se ve bien el escenario.',
				'Averiguar las condiciones de cambio y devolución de las entradas de mañana, ya que la otra persona trabaja hasta las siete y puede perderse el comienzo.',
			],
			fr: [
				'Savoir s’il reste deux places côte à côte au balcon pour ce soir, à 60 euros maximum pour les deux, et si la scène est bien visible de ces places.',
				'Connaître les conditions d’échange et de remboursement des billets pour demain, puisque l’autre personne travaille jusqu’à 19 h et pourrait manquer le début.',
			],
			de: [
				'Klären, ob es für heute Abend zwei Plätze nebeneinander auf dem Balkon für insgesamt höchstens 60 Euro gibt und wie gut von dort die Bühne zu sehen ist.',
				'Die Umtausch- und Erstattungsbedingungen für die Karten für morgen erfragen, da die andere Person bis 19 Uhr arbeitet und den Anfang verpassen könnte.',
			],
			it: [
				'Sapere se per stasera ci sono due posti vicini in balconata per un totale di non più di 60 euro e se da lì si vede bene il palco.',
				'Informarti sulle condizioni di cambio e rimborso dei biglietti per domani, visto che l’altra persona lavora fino alle sette e potrebbe perdere l’inizio.',
			],
			tr: [
				'Bu akşam için balkonda toplam en fazla 60 avroya yan yana iki koltuk olup olmadığını ve sahnenin oradan ne kadar iyi göründüğünü öğrenmek.',
				'Diğer kişi akşam yediye kadar çalıştığı ve gösterinin başını kaçırabileceği için yarının biletlerinin değişim ve iade koşullarını öğrenmek.',
			],
			ru: [
				'Выяснить, есть ли на сегодня два соседних места на балконе в пределах 60 евро за пару билетов и хорошо ли оттуда видно сцену.',
				'Узнать условия обмена и возврата билетов на завтра, если второй зритель работает до семи вечера и может опоздать к началу спектакля.',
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
