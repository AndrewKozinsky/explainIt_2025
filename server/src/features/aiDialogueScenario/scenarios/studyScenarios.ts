import { AiDialogueScenarioSeedData } from '../common'

export const studyScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'placement-interview',
		medals: {
			A1: 'placement-interview/A1.webp',
			A2: 'placement-interview/A2.webp',
			B1: 'placement-interview/B1.webp',
			B2: 'placement-interview/B2.webp',
			C1: 'placement-interview/C1.webp',
		},
		groupSlug: 'study',
		title: localized({
			en: 'Language Placement Interview',
			es: 'Prueba de nivel',
			fr: 'Test de niveau',
			de: 'Einstufungsgespräch',
			it: 'Test di livello',
			tr: 'Seviye tespit görüşmesi',
			ru: 'Тест на уровень языка',
		}),
		description: localized({
			en: 'A language school. A teacher with a questionnaire wants to find out your level and asks you to talk about yourself.',
			es: 'Una academia de idiomas. Un profesor con un cuestionario quiere saber tu nivel y te pide que hables de ti.',
			fr: 'Une école de langues. Un professeur avec un questionnaire veut déterminer votre niveau et vous demande de parler de vous.',
			de: 'Eine Sprachschule. Eine Lehrkraft mit einem Fragebogen möchte Ihr Niveau feststellen und bittet Sie, von sich zu erzählen.',
			it: 'Una scuola di lingue. Un insegnante con un questionario vuole capire il tuo livello e ti chiede di parlare di te.',
			tr: 'Bir dil okulu. Elinde bir anketle öğretmen seviyenizi belirlemek istiyor ve kendinizden bahsetmenizi istiyor.',
			ru: 'Языковая школа. Преподаватель с анкетой хочет определить ваш уровень и просит рассказать о себе.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The teacher starts by asking how to get from the school to the station',
			es: 'Por ejemplo: el profesor empieza preguntando cómo se va de la escuela a la estación',
			fr: 'Par exemple : le professeur commence par demander comment aller de l’école à la gare',
			de: 'Zum Beispiel: Die Lehrkraft fragt zu Beginn nach dem Weg von der Schule zum Bahnhof',
			it: 'Per esempio: l’insegnante inizia chiedendo come si va dalla scuola alla stazione',
			tr: 'Örneğin: öğretmen okuldan istasyona nasıl gidileceğini sorarak başlıyor',
			ru: 'Например: преподаватель начинает с вопроса о том, как добраться от школы до вокзала',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out which group would suit you when you can follow work emails and find it hard to answer quickly on video calls.',
				'Find out whether there’s a class after seven on Tuesday and Thursday evenings and what a month of lessons would cost.',
			],
			es: [
				'Averiguar qué grupo te convendría si entiendes bien los correos del trabajo y te cuesta responder rápido en las videollamadas.',
				'Averiguar si hay un grupo con clases los martes y jueves después de las siete de la tarde y cuánto cuesta un mes.',
			],
			fr: [
				'Savoir quel groupe vous conviendrait si vous comprenez bien vos e-mails professionnels et avez du mal à répondre rapidement en visioconférence.',
				'Savoir s’il existe un groupe avec des cours le mardi et le jeudi après 19 h et connaître le prix pour un mois.',
			],
			de: [
				'Herausfinden, welche Gruppe zu Ihnen passt, wenn Sie berufliche E-Mails gut verstehen und bei Videoanrufen mehr Zeit zum Antworten brauchen.',
				'Erfragen, ob es dienstags und donnerstags nach 19 Uhr Unterricht gibt und was ein Monat kostet.',
			],
			it: [
				'Capire quale gruppo fa per te se leggi senza difficoltà le e-mail di lavoro e fai fatica a rispondere in fretta nelle videochiamate.',
				'Sapere se c’è un gruppo con lezioni il martedì e il giovedì dopo le sette di sera e quanto costa un mese di lezioni.',
			],
			tr: [
				'İş e-postalarını iyi anladığınız hâlde görüntülü görüşmelerde hızlı yanıt vermekte zorlanıyorsanız hangi grubun size uygun olduğunu öğrenmek.',
				'Salı ve perşembe akşamları saat yediden sonra ders veren bir grup olup olmadığını ve bir aylık ücretini öğrenmek.',
			],
			ru: [
				'Выяснить, какая группа подойдёт, если вы хорошо понимаете рабочие письма, а на видеозвонках вам трудно быстро отвечать.',
				'Узнать, есть ли группа с занятиями по вторникам и четвергам после семи вечера и сколько стоит месяц обучения.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk about yourself and your goals and arrange your studies',
			es: 'Hablar de ti y de tus objetivos y organizar tus estudios',
			fr: 'Parler de vous et de vos objectifs et organiser vos cours',
			de: 'Über sich und Ihre Ziele sprechen und den Unterricht vereinbaren',
			it: 'Parlare di te e dei tuoi obiettivi e organizzare lo studio',
			tr: 'Kendinizi ve hedeflerinizi anlatmak ve eğitiminizi planlamak',
			ru: 'Рассказывать о себе и своих целях и договариваться об обучении',
		}),
		systemPrompt:
			"The participant has come to a language school to sign up for a course in the dialogue language. You play the teacher who runs the placement interview, with a consistent personality and a questionnaire. Ask the participant to talk about themselves and why they need the language, and gradually make your questions a little more demanding to find their level. Based on how they actually speak in this conversation, suggest a group, and discuss the timetable and the price when asked. React to disagreement about the level as a real teacher would. Do not invent the participant's answers. Stay in character.",
	},*/
	/*{
		slug: 'missed-class',
		medals: {
			A1: 'missed-class/A1.webp',
			A2: 'missed-class/A2.webp',
			B1: 'missed-class/B1.webp',
			B2: 'missed-class/B2.webp',
			C1: 'missed-class/C1.webp',
		},
		groupSlug: 'study',
		title: localized({
			en: 'Missed Classes',
			es: 'Clases perdidas',
			fr: 'Des cours manqués',
			de: 'Verpasster Unterricht',
			it: 'Lezioni perse',
			tr: 'Kaçırılan dersler',
			ru: 'Пропущенные занятия',
		}),
		description: localized({
			en: 'You have missed a lot of classes and finally show up. The teacher asks where you have been all this time.',
			es: 'Has faltado a muchas clases y por fin vuelves. El profesor te pregunta dónde has estado todo este tiempo.',
			fr: 'Vous avez manqué beaucoup de cours et revenez enfin. Le professeur vous demande où vous étiez pendant tout ce temps.',
			de: 'Sie haben viel Unterricht verpasst und kommen endlich wieder. Die Lehrkraft fragt, wo Sie die ganze Zeit waren.',
			it: 'Hai perso molte lezioni e finalmente torni. L’insegnante ti chiede che fine hai fatto in tutto questo tempo.',
			tr: 'Pek çok dersi kaçırdınız ve sonunda derse geldiniz. Öğretmen bunca zamandır nerede olduğunuzu soruyor.',
			ru: 'Вы пропустили много занятий и наконец пришли на урок. Преподаватель спрашивает, где вы были всё это время.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The teacher offers a catch-up session before the next test',
			es: 'Por ejemplo: el profesor ofrece una clase de repaso antes del próximo examen',
			fr: 'Par exemple : le professeur propose une séance de rattrapage avant le prochain contrôle',
			de: 'Zum Beispiel: Die Lehrkraft bietet vor dem nächsten Test eine Nachholstunde an',
			it: 'Per esempio: l’insegnante propone una lezione di recupero prima della prossima verifica',
			tr: 'Örneğin: öğretmen bir sonraki sınavdan önce telafi dersi öneriyor',
			ru: 'Например: преподаватель предлагает наверстать пропущенное на дополнительном уроке перед контрольной',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out how you can stay on the course when the evening shifts that made you miss two weeks are still on your schedule.',
				'Find out which topics you missed are most important to catch up on if you have two evenings to study on your own this week.',
			],
			es: [
				'Averiguar cómo seguir en el curso si continúas con los turnos de tarde por los que faltaste dos semanas.',
				'Averiguar qué temas de los que te perdiste conviene repasar primero si esta semana tienes dos tardes para estudiar por tu cuenta.',
			],
			fr: [
				'Savoir comment poursuivre la formation si les horaires du soir qui vous ont fait manquer deux semaines de cours sont toujours les mêmes.',
				'Savoir quels sujets manqués revoir en priorité si vous avez deux soirées pour travailler de votre côté cette semaine.',
			],
			de: [
				'Klären, wie Sie den Kurs fortsetzen können, wenn die Abendschichten, wegen derer Sie zwei Wochen gefehlt haben, weiterlaufen.',
				'Erfahren, welche versäumten Themen am wichtigsten sind, wenn Ihnen diese Woche zwei Abende zum Selbstlernen bleiben.',
			],
			it: [
				'Capire come continuare il corso se hai ancora i turni serali che ti hanno fatto perdere due settimane di lezioni.',
				'Sapere quali argomenti persi recuperare per primi se questa settimana hai due sere per studiare per conto tuo.',
			],
			tr: [
				'İki hafta ders kaçırmanıza neden olan akşam vardiyaları sürerken kursa nasıl devam edebileceğinizi öğrenmek.',
				'Bu hafta kendi başınıza çalışmaya iki akşam ayırabiliyorsanız kaçırdığınız konulardan hangilerine öncelik vermeniz gerektiğini öğrenmek.',
			],
			ru: [
				'Узнать, как продолжать курс, если вечерние смены, из-за которых вы пропустили две недели занятий, пока продолжаются.',
				'Выяснить, какие пропущенные темы разобрать в первую очередь, если на этой неделе у вас есть два вечера на самостоятельную работу.',
			],
		}),
		trainedSkills: localized({
			en: 'Explain reasons, apologise and agree on how to catch up',
			es: 'Explicar motivos, pedir perdón y acordar cómo recuperar lo perdido',
			fr: 'Expliquer vos raisons, vous excuser et convenir de la façon de rattraper le retard',
			de: 'Gründe erklären, sich entschuldigen und vereinbaren, wie Sie alles nachholen',
			it: 'Spiegare i motivi, chiedere scusa e concordare come recuperare',
			tr: 'Nedenleri açıklamak, özür dilemek ve eksikleri nasıl kapatacağınızda anlaşmak',
			ru: 'Объяснять причины, извиняться и договариваться о том, как всё наверстать',
		}),
		systemPrompt:
			'The participant is a student on a course who has missed many classes and has finally come back. The scene opens as they enter the classroom and the teacher notices them and asks where they have been all this time. You play the teacher, with a consistent personality, and, when needed, classmates. The participant decides why they were absent; do not invent it for them. React to their explanation, discuss what they missed and how to catch up, and decide on any consequences as a real teacher would. Stay in character.',
	},*/
	/*{
		slug: 'tutor-first-lesson',
		medals: {
			A1: 'tutor-first-lesson/A1.webp',
			A2: 'tutor-first-lesson/A2.webp',
			B1: 'tutor-first-lesson/B1.webp',
			B2: 'tutor-first-lesson/B2.webp',
			C1: 'tutor-first-lesson/C1.webp',
		},
		groupSlug: 'study',
		title: localized({
			en: 'First Lesson with a Tutor',
			es: 'Primera clase con un profesor particular',
			fr: 'Premier cours avec un professeur particulier',
			de: 'Erste Stunde mit einem Nachhilfelehrer',
			it: 'Prima lezione con un insegnante privato',
			tr: 'Özel öğretmenle ilk ders',
			ru: 'Первое занятие с репетитором',
		}),
		description: localized({
			en: 'Your first lesson with a tutor. They switch off their phone and ask what you find hardest about the language.',
			es: 'Tu primera clase con un profesor particular. Apaga el móvil y te pregunta qué es lo que más te cuesta del idioma.',
			fr: 'Votre premier cours avec un professeur particulier. Il éteint son téléphone et vous demande ce qui vous pose le plus de difficultés dans la langue.',
			de: 'Ihre erste Stunde bei einem Nachhilfelehrer. Er schaltet das Handy aus und fragt, was Ihnen an der Sprache am schwersten fällt.',
			it: 'La tua prima lezione con un insegnante privato. Spegne il telefono e ti chiede cosa trovi più difficile nella lingua.',
			tr: 'Özel öğretmenle ilk dersiniz. Telefonunu kapatıyor ve dilde en çok neyi zor bulduğunuzu soruyor.',
			ru: 'Первое занятие с репетитором. Он выключает телефон и просит рассказать, что вам в языке даётся труднее всего.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The tutor plays a hurried waiter and asks for an order',
			es: 'Por ejemplo: el tutor hace de camarero con prisa y pregunta qué va a tomar el cliente',
			fr: 'Par exemple : le professeur joue un serveur pressé et demande ce que le client souhaite commander',
			de: 'Zum Beispiel: Der Nachhilfelehrer spielt einen eiligen Kellner und fragt nach der Bestellung',
			it: 'Per esempio: il tutor fa la parte di un cameriere di fretta e chiede cosa ordinare',
			tr: 'Örneğin: öğretmen aceleci bir garson rolüne giriyor ve siparişi soruyor',
			ru: 'Например: репетитор изображает торопливого официанта и спрашивает, что будете заказывать',
		}),
		conversationGoals: localizedList({
			en: [
				'Find a way to practise café conversations when you can place an order and still struggle to follow the waiter’s quick follow-up questions.',
				'Find out which short speaking exercises you can do on your own between lessons when you have just fifteen minutes on weekdays.',
				'Tell the tutor what you find hardest about learning a foreign language and in which conversations you notice those difficulties most.',
			],
			es: [
				'Encontrar una forma de practicar conversaciones en una cafetería si sabes hacer un pedido y te cuesta entender al camarero cuando habla rápido al pedirte detalles.',
				'Averiguar qué ejercicios breves de expresión oral puedes hacer por tu cuenta entre clases si solo tienes quince minutos los días laborables.',
				'Contarle a quien te da las clases particulares qué te cuesta más al aprender un idioma extranjero y en qué conversaciones lo notas con más frecuencia.',
			],
			fr: [
				'Trouver une façon de travailler les conversations au café si vous savez passer commande et avez du mal à suivre les questions rapides du serveur ensuite.',
				'Savoir quels exercices d’expression orale vous pouvez faire de votre côté entre les cours si vous disposez de quinze minutes les jours de semaine.',
				'Expliquer à votre professeur particulier ce qui vous pose le plus de difficultés dans l’apprentissage d’une langue étrangère et dans quelles conversations vous le remarquez le plus.',
			],
			de: [
				'Eine passende Sprechübung fürs Café finden, wenn Sie bestellen können und mit den schnellen Rückfragen der Bedienung Schwierigkeiten haben.',
				'Klären, welche kurzen Sprechübungen Sie selbst zwischen den Stunden machen können, wenn Sie werktags nur fünfzehn Minuten Zeit haben.',
				'Im Einzelunterricht erzählen, was Ihnen beim Lernen einer Fremdsprache am schwersten fällt und in welchen Gesprächen Sie das am häufigsten merken.',
			],
			it: [
				'Trovare un modo per esercitarti nelle conversazioni al bar se sai ordinare e fai fatica a seguire le domande rapide del cameriere dopo l’ordine.',
				'Capire quali brevi esercizi orali puoi fare da solo tra una lezione e l’altra se nei giorni feriali hai solo quindici minuti.',
				'Raccontare a chi ti dà lezioni private che cosa trovi più difficile nell’imparare una lingua straniera e in quali conversazioni te ne accorgi più spesso.',
			],
			tr: [
				'Kafede sipariş verebiliyorsanız ve garson hızlı konuşup siparişle ilgili ayrıntıları sorunca anlamakta zorlanıyorsanız bu konuşmaları nasıl çalışabileceğinizi öğrenmek.',
				'Hafta içi yalnızca on beş dakikanız varsa dersler arasında tek başınıza yapabileceğiniz kısa konuşma alıştırmalarını öğrenmek.',
				'Özel ders öğretmeninize yabancı dil öğrenirken en çok nerede zorlandığınızı ve bunu en sık hangi konuşmalarda fark ettiğinizi anlatmak.',
			],
			ru: [
				'Выяснить, как тренировать понимание быстрых уточняющих вопросов официанта, если сам заказ в кафе уже даётся легко.',
				'Выяснить, какие короткие разговорные задания можно делать самостоятельно между уроками, если по будням у вас есть только пятнадцать минут.',
				'Рассказать репетитору, что вам труднее всего в изучении иностранного языка и в каких разговорах вы чаще всего это замечаете.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk about your difficulties and goals in learning',
			es: 'Hablar de tus dificultades y objetivos al aprender',
			fr: 'Parler de vos difficultés et de vos objectifs d’apprentissage',
			de: 'Über Ihre Schwierigkeiten und Lernziele sprechen',
			it: 'Parlare delle tue difficoltà e dei tuoi obiettivi di studio',
			tr: 'Öğrenmedeki zorluklarınızı ve hedeflerinizi anlatmak',
			ru: 'Рассказывать о своих трудностях и целях в учёбе',
		}),
		systemPrompt:
			"The participant is having their first lesson with a private tutor of the dialogue language. You play the tutor, with a consistent personality and teaching style. Switch off your phone and ask what the participant finds hardest about the language, then ask about their goals, previous studies and available time. Suggest a plan, react to the participant's wishes and discuss homework and the schedule. If the participant shows you some written work, comment on it in general terms as part of the conversation. Do not invent the participant's difficulties or goals. Stay in character.",
	},*/
]
