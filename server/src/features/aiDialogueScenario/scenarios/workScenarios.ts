import { AiDialogueScenarioSeedData } from '../common'

export const workScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'client-at-work',
		medals: {
			A1: 'client-at-work/A1.webp',
			A2: 'client-at-work/A2.webp',
			B1: 'client-at-work/B1.webp',
			B2: 'client-at-work/B2.webp',
			C1: 'client-at-work/C1.webp',
		},
		groupSlug: 'work',
		title: localized({
			en: 'A Client at Work',
			es: 'Un cliente en el trabajo',
			fr: 'Un client au travail',
			de: 'Ein Kunde bei der Arbeit',
			it: 'Un cliente al lavoro',
			tr: 'İşte bir müşteri',
			ru: 'Клиент на работе',
		}),
		description: localized({
			en: 'You are at work in your own profession, and a client comes to you. You can set the profession in your wishes: doctor, hairdresser, barista…',
			es: 'Estás en tu trabajo, ejerciendo tu propia profesión, y llega un cliente. Puedes indicar la profesión en tus deseos: médico, peluquero, barista…',
			fr: 'Vous êtes au travail dans votre propre métier, et un client se présente. Vous pouvez indiquer le métier dans vos souhaits : médecin, coiffeur, barista…',
			de: 'Sie arbeiten in Ihrem eigenen Beruf, und ein Kunde kommt zu Ihnen. Den Beruf können Sie in Ihren Wünschen angeben: Arzt, Friseur, Barista…',
			it: 'Sei al lavoro nella tua professione e arriva un cliente. Puoi indicare la professione nei tuoi desideri: medico, parrucchiere, barista…',
			tr: 'Kendi mesleğinizde çalışıyorsunuz ve bir müşteri geliyor. Mesleği isteklerinizde belirtebilirsiniz: doktor, kuaför, barista…',
			ru: 'Вы на работе по своей профессии, и к вам приходит клиент. Профессию можно указать в пожеланиях: врач, парикмахер, бариста…',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: A customer arrives just before closing and keeps changing their mind',
			es: 'Por ejemplo: un cliente llega justo antes del cierre y cambia de idea a cada momento',
			fr: 'Par exemple : un client arrive juste avant la fermeture et change sans cesse d’avis',
			de: 'Zum Beispiel: Ein Kunde kommt kurz vor Feierabend und überlegt es sich ständig anders',
			it: 'Per esempio: un cliente arriva poco prima della chiusura e continua a cambiare idea',
			tr: 'Örneğin: bir müşteri kapanışa az kala geliyor ve sürekli fikrini değiştiriyor',
			ru: 'Например: клиент приходит перед закрытием и всё время меняет своё решение',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out what the client hopes to achieve today so you can explain what you can do for them in one visit.',
			],
			es: [
				'Averiguar qué espera conseguir hoy el cliente para poder explicarle qué puedes hacer por él en una sola visita.',
			],
			fr: [
				'Comprendre ce que le client espère obtenir aujourd’hui pour lui expliquer ce que vous pouvez faire pour lui en une seule visite.',
			],
			de: [
				'Herausfinden, welches Ergebnis der Kunde heute erwartet, um zu erklären, was Sie bei einem einzigen Besuch für ihn tun können.',
			],
			it: [
				'Capire che risultato spera di ottenere oggi il cliente per spiegargli cosa puoi fare per lui in una sola visita.',
			],
			tr: [
				'Müşterinin bugün nasıl bir sonuç beklediğini öğrenip tek bir ziyarette onun için neler yapabileceğinizi açıklamak.',
			],
			ru: [
				'Выяснить, какого результата клиент ждёт сегодня, чтобы объяснить, что вы можете сделать за один визит.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk to clients in the language of your own profession',
			es: 'Hablar con los clientes en el lenguaje de tu profesión',
			fr: 'Parler à vos clients dans la langue de votre métier',
			de: 'Mit Kunden in der Sprache Ihres Berufs sprechen',
			it: 'Parlare con i clienti nel linguaggio della tua professione',
			tr: 'Müşterilerle kendi mesleğinizin diliyle konuşmak',
			ru: 'Говорить с клиентами на языке своей профессии',
		}),
		systemPrompt:
			"The participant is at work in their own profession, taken from the participant's wishes, such as a doctor seeing a patient, a hairdresser with a client or a barista serving a customer. If no profession is given, choose a simple service job. A client, customer or patient comes to the participant. You play this person, with a consistent personality. You decide what they need and how demanding they are, and react to the participant's questions, advice and service. The participant is the professional: do not do their job for them or decide what they offer. Stay in character.",
	},*/
	/*{
		slug: 'job-offer-meeting',
		medals: {
			A1: 'job-offer-meeting/A1.webp',
			A2: 'job-offer-meeting/A2.webp',
			B1: 'job-offer-meeting/B1.webp',
			B2: 'job-offer-meeting/B2.webp',
			C1: 'job-offer-meeting/C1.webp',
		},
		groupSlug: 'work',
		title: localized({
			en: 'A Job Offer',
			es: 'Una oferta de trabajo',
			fr: 'Une offre d’emploi',
			de: 'Ein Jobangebot',
			it: 'Un’offerta di lavoro',
			tr: 'İş teklifi',
			ru: 'Предложение о работе',
		}),
		description: localized({
			en: 'An HR manager has invited you to the office and makes you a job offer: the salary, the start date, and now they are waiting for your answer.',
			es: 'El responsable de recursos humanos te ha citado en la oficina y te hace una oferta: el sueldo, la fecha de incorporación, y ahora espera tu respuesta.',
			fr: 'Le responsable RH vous reçoit au bureau et vous fait une offre : le salaire, la date de début, et il attend maintenant votre réponse.',
			de: 'Die Personalabteilung hat Sie ins Büro eingeladen: Der HR-Manager nennt Gehalt und Startdatum und wartet auf Ihre Antwort.',
			it: 'Il responsabile delle risorse umane ti riceve in ufficio e ti fa un’offerta: lo stipendio, la data di inizio, e ora aspetta la tua risposta.',
			tr: 'İK yöneticisi sizi ofise çağırdı ve bir teklif sunuyor: maaşı ve başlangıç tarihini söyleyip cevabınızı bekliyor.',
			ru: 'HR-менеджер пригласил вас в офис и делает предложение: называет зарплату и дату выхода и ждёт ответа.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The recruiter explains how the schedules at two offices differ and asks which office would suit better',
			es: 'Por ejemplo: la persona de recursos humanos explica en qué se diferencian los horarios de dos oficinas y pregunta cuál conviene más',
			fr: 'Par exemple : le recruteur explique en quoi les horaires de deux bureaux diffèrent et demande lequel conviendrait le mieux',
			de: 'Zum Beispiel: Der Personalreferent erklärt die unterschiedlichen Arbeitszeiten an zwei Standorten und fragt, welcher besser passt',
			it: 'Per esempio: il responsabile delle risorse umane spiega in cosa differiscono gli orari di due sedi e chiede quale sarebbe più comoda',
			tr: 'Örneğin: işe alım görevlisi iki ofisin çalışma saatleri arasındaki farkı anlatıyor ve hangisinin daha uygun olduğunu soruyor',
			ru: 'Например: специалист по найму объясняет, чем отличается график в двух офисах, и спрашивает, какой удобнее',
		}),
		conversationGoals: localizedList({
			en: [
				'Propose starting in three weeks instead of two so you have time to hand over your responsibilities at your current job.',
				'Propose working from home two days a week because it takes you an hour and a half to get to the office each way.',
			],
			es: [
				'Proponer empezar dentro de tres semanas en vez de dos para tener tiempo de traspasar tus responsabilidades en tu trabajo actual.',
				'Proponer trabajar desde casa dos días a la semana porque tardas una hora y media en llegar a la oficina y otro tanto en volver.',
			],
			fr: [
				'Proposer de commencer dans trois semaines au lieu de deux pour avoir le temps de transmettre vos dossiers à votre poste actuel.',
				'Proposer de télétravailler deux jours par semaine, car le trajet jusqu’au bureau vous prend une heure et demie dans chaque sens.',
			],
			de: [
				'Vorschlagen, in drei statt in zwei Wochen anzufangen, damit Sie Ihre Aufgaben an Ihrer jetzigen Stelle übergeben können.',
				'Vorschlagen, zwei Tage pro Woche von zu Hause aus zu arbeiten, weil Sie für den Arbeitsweg anderthalb Stunden pro Strecke brauchen.',
			],
			it: [
				'Proporre di iniziare fra tre settimane invece di due per avere il tempo di passare le consegne nel tuo lavoro attuale.',
				'Proporre di lavorare da casa due giorni alla settimana perché per andare in ufficio ci metti un’ora e mezza a tratta.',
			],
			tr: [
				'Mevcut işinizde görevlerinizi devretmeye zaman ayırmak için iki hafta yerine üç hafta sonra başlamayı önermek.',
				'Ofise gidişin ve dönüşün ayrı ayrı bir buçuk saat sürdüğünü açıklayarak haftada iki gün evden çalışmayı önermek.',
			],
			ru: [
				'Предложить начать работу через три недели вместо двух, чтобы успеть передать дела на нынешнем месте.',
				'Предложить работать из дома два дня в неделю, объяснив, что дорога до офиса занимает у вас полтора часа в одну сторону.',
			],
		}),
		trainedSkills: localized({
			en: 'Discuss job terms and negotiate your salary',
			es: 'Hablar de las condiciones de trabajo y negociar el sueldo',
			fr: 'Discuter des conditions de travail et négocier votre salaire',
			de: 'Arbeitsbedingungen besprechen und das Gehalt verhandeln',
			it: 'Discutere le condizioni di lavoro e trattare lo stipendio',
			tr: 'İş koşullarını konuşmak ve maaş pazarlığı yapmak',
			ru: 'Обсуждать условия работы и торговаться о зарплате',
		}),
		systemPrompt:
			"The participant applied for a job and has been invited to the company's office. You play the HR manager, with a consistent personality. Congratulate them and make a concrete job offer: the position, the salary, a start date in two weeks and the main conditions, then ask what they think. Answer questions about the offer, negotiate within believable limits and react to the participant's decision. The kind of company and job comes from the participant's wishes; if none is given, choose an ordinary office job. Do not decide for the participant whether they accept. Stay in character.",
	},*/
	/*{
		slug: 'ask-day-off',
		medals: {
			A1: 'ask-day-off/A1.webp',
			A2: 'ask-day-off/A2.webp',
			B1: 'ask-day-off/B1.webp',
			B2: 'ask-day-off/B2.webp',
			C1: 'ask-day-off/C1.webp',
		},
		groupSlug: 'work',
		title: localized({
			en: 'Asking for a Day Off',
			es: 'Pedir un día libre',
			fr: 'Demander un jour de congé',
			de: 'Um einen freien Tag bitten',
			it: 'Chiedere un giorno libero',
			tr: 'İzin istemek',
			ru: 'Отпроситься с работы',
		}),
		description: localized({
			en: 'You need to ask for time off. Your boss looks up from the laptop: they have five minutes.',
			es: 'Necesitas pedir permiso para faltar al trabajo. Tu jefe levanta la vista del portátil: tiene cinco minutos.',
			fr: 'Vous devez demander un congé. Votre chef lève les yeux de son ordinateur : il a cinq minutes.',
			de: 'Sie brauchen einen freien Tag. Ihr Chef blickt vom Laptop auf: Er hat fünf Minuten.',
			it: 'Devi chiedere un permesso dal lavoro. Il capo alza gli occhi dal portatile: ha cinque minuti.',
			tr: 'İşten izin istemeniz gerekiyor. Patronunuz dizüstü bilgisayarından başını kaldırıyor: beş dakikası var.',
			ru: 'Вам нужно отпроситься с работы. Начальник отрывается от ноутбука: у него есть пять минут.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The manager checks the rota and says two colleagues are already off that day',
			es: 'Por ejemplo: el jefe mira el cuadrante y dice que dos compañeros ya tienen libre ese día',
			fr: 'Par exemple : le responsable regarde le planning et dit que deux collègues sont déjà en congé ce jour-là',
			de: 'Zum Beispiel: Der Chef schaut in den Dienstplan und sagt, dass zwei Kollegen an dem Tag schon frei haben',
			it: 'Per esempio: il responsabile guarda i turni e dice che due colleghi sono già assenti quel giorno',
			tr: 'Örneğin: yönetici vardiya çizelgesine bakıp o gün iki çalışanın zaten izinli olduğunu söylüyor',
			ru: 'Например: руководитель смотрит график и говорит, что в этот день двое коллег уже взяли отгул',
		}),
		conversationGoals: localizedList({
			en: ['Ask for Friday off to help your parents move and offer to do Friday’s tasks on Thursday.'],
			es: [
				'Pedir el viernes libre para ayudar a tus padres con la mudanza y proponer hacer el jueves las tareas previstas para el viernes.',
			],
			fr: [
				'Demander votre vendredi pour aider vos parents à déménager et proposer d’effectuer dès jeudi les tâches prévues pour vendredi.',
			],
			de: [
				'Für Freitag um einen freien Tag bitten, um Ihren Eltern beim Umzug zu helfen, und anbieten, die Aufgaben für Freitag schon am Donnerstag zu erledigen.',
			],
			it: [
				'Chiedere di avere il venerdì libero per aiutare i tuoi genitori a traslocare e proporre di svolgere giovedì il lavoro previsto per venerdì.',
			],
			tr: [
				'Anne babanızın taşınmasına yardım etmek için cuma günü izin isteyip cuma günkü işlerinizi perşembe günü yapmayı önermek.',
			],
			ru: [
				'Попросить выходной в пятницу, чтобы помочь родителям с переездом, и предложить выполнить пятничные задачи в четверг.',
			],
		}),
		trainedSkills: localized({
			en: 'Ask politely, give reasons and negotiate with your boss',
			es: 'Pedir con educación, dar razones y negociar con tu jefe',
			fr: 'Demander poliment, donner vos raisons et négocier avec votre chef',
			de: 'Höflich bitten, Gründe nennen und mit dem Chef verhandeln',
			it: 'Chiedere con garbo, spiegare i motivi e trattare con il capo',
			tr: 'Kibarca istemek, gerekçe sunmak ve patronla anlaşmak',
			ru: 'Вежливо просить, объяснять причины и договариваться с начальством',
		}),
		systemPrompt:
			"The participant wants to ask their boss for time off. The scene opens in the boss's office: the boss looks up from the laptop and says they have five minutes. You play the boss, with a consistent personality, a workload and your own priorities. Let the participant explain what they need and why. React as a real boss would, depending on the timing and their arguments, and negotiate if needed. Do not decide for the participant what they ask for. Stay in character.",
	},*/
	/*{
		slug: 'salary-negotiation',
		medals: {
			A1: 'salary-negotiation/A1.webp',
			A2: 'salary-negotiation/A2.webp',
			B1: 'salary-negotiation/B1.webp',
			B2: 'salary-negotiation/B2.webp',
			C1: 'salary-negotiation/C1.webp',
		},
		groupSlug: 'work',
		title: localized({
			en: 'Talking about Your Salary',
			es: 'Hablar del sueldo',
			fr: 'Parler de votre salaire',
			de: 'Das Gehaltsgespräch',
			it: 'Parlare dello stipendio',
			tr: 'Maaş görüşmesi',
			ru: 'Разговор о зарплате',
		}),
		description: localized({
			en: 'You have been working for six months with good results. Your manager invites you to discuss your terms and salary.',
			es: 'Llevas seis meses trabajando con buenos resultados. Tu responsable te invita a hablar de tus condiciones y tu sueldo.',
			fr: 'Vous travaillez depuis six mois avec de bons résultats. Votre responsable vous invite à parler de vos conditions et de votre salaire.',
			de: 'Sie arbeiten seit sechs Monaten mit guten Ergebnissen. Ihre Führungskraft lädt Sie ein, über Bedingungen und Gehalt zu sprechen.',
			it: 'Lavori da sei mesi con buoni risultati. Il tuo responsabile ti invita a parlare delle tue condizioni e dello stipendio.',
			tr: 'Altı aydır iyi sonuçlarla çalışıyorsunuz. Yöneticiniz koşullarınızı ve maaşınızı konuşmaya davet ediyor.',
			ru: 'Вы работаете уже полгода, и результаты хорошие. Руководитель приглашает обсудить ваши условия и зарплату.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The manager offers a one-off bonus and proposes another salary review in three months',
			es: 'Por ejemplo: el responsable ofrece una prima puntual y propone revisar el sueldo en tres meses',
			fr: 'Par exemple : le responsable propose une prime exceptionnelle et un nouveau point sur le salaire dans trois mois',
			de: 'Zum Beispiel: Der Vorgesetzte bietet eine einmalige Prämie an und schlägt ein neues Gehaltsgespräch in drei Monaten vor',
			it: 'Per esempio: il responsabile offre un premio una tantum e propone di ridiscutere lo stipendio tra tre mesi',
			tr: 'Örneğin: yönetici tek seferlik prim verip maaşı üç ay sonra tekrar görüşmeyi öneriyor',
			ru: 'Например: руководитель предлагает разовую премию и хочет вернуться к разговору об окладе через три месяца',
		}),
		conversationGoals: localizedList({
			en: [
				'Ask for a 10% raise in your base salary because you now train new hires in addition to your usual duties.',
				'Ask for five additional days of paid leave per year so you can visit family who live abroad.',
			],
			es: [
				'Pedir una subida del 10 % en el sueldo base porque ahora también formas a los nuevos empleados, además de hacer tu trabajo habitual.',
				'Pedir cinco días más de vacaciones pagadas al año para visitar a tus familiares que viven en otro país.',
			],
			fr: [
				'Demander une hausse de 10 % de votre salaire de base en expliquant que vous formez désormais les nouvelles recrues en plus de vos tâches habituelles.',
				'Demander cinq jours de congés payés supplémentaires par an pour rendre visite à vos proches qui vivent à l’étranger.',
			],
			de: [
				'Um zehn Prozent mehr Grundgehalt bitten und erklären, dass Sie neben Ihren üblichen Aufgaben inzwischen auch neue Mitarbeitende einarbeiten.',
				'Um fünf zusätzliche bezahlte Urlaubstage im Jahr bitten, damit Sie Ihre Familie im Ausland besuchen können.',
			],
			it: [
				'Chiedere un aumento del 10% dello stipendio base spiegando che adesso, oltre alle tue mansioni abituali, formi anche i nuovi dipendenti.',
				'Chiedere cinque giorni in più di ferie retribuite all’anno per poter far visita ai familiari che vivono all’estero.',
			],
			tr: [
				'Her zamanki görevlerinizin yanında artık yeni çalışanlara da eğitim verdiğinizi açıklayarak temel maaşınıza yüzde 10 zam istemek.',
				'Yurt dışında yaşayan yakınlarınızı ziyaret edebilmek için yılda beş gün ek ücretli izin istemek.',
			],
			ru: [
				'Попросить повысить оклад на 10%, объяснив, что помимо своих обычных задач вы теперь обучаете новых сотрудников.',
				'Попросить пять дополнительных оплачиваемых дней отпуска в год, чтобы навещать родных, которые живут за границей.',
			],
		}),
		trainedSkills: localized({
			en: 'Make the case for your value and negotiate pay',
			es: 'Defender lo que vales y negociar el dinero',
			fr: 'Défendre votre valeur et négocier votre rémunération',
			de: 'Den eigenen Wert vertreten und über Geld verhandeln',
			it: 'Far valere quanto vali e trattare sui soldi',
			tr: 'Değerinizi savunmak ve para konusunda pazarlık yapmak',
			ru: 'Отстаивать свою ценность и торговаться о деньгах',
		}),
		systemPrompt:
			'The participant has been working at the company for six months with good results. Their manager invites them into the office to discuss their terms and salary. You play the manager, with a consistent personality and a realistic budget. Open the conversation, ask what the participant wants and respond to their arguments: agree, push back, make counter-offers or discuss alternatives such as bonuses, as fits the conversation. Do not decide for the participant what they ask for or accept. Stay in character.',
	},*/
	/*{
		slug: 'performance-review',
		medals: {
			A1: 'performance-review/A1.webp',
			A2: 'performance-review/A2.webp',
			B1: 'performance-review/B1.webp',
			B2: 'performance-review/B2.webp',
			C1: 'performance-review/C1.webp',
		},
		groupSlug: 'work',
		title: localized({
			en: 'Performance Review',
			es: 'Evaluación del desempeño',
			fr: 'Entretien d’évaluation',
			de: 'Mitarbeitergespräch',
			it: 'Valutazione del lavoro',
			tr: 'Performans değerlendirmesi',
			ru: 'Оценка работы',
		}),
		description: localized({
			en: 'A one-to-one meeting: your manager goes through your results for the quarter and asks what went well and what didn’t.',
			es: 'Una reunión a solas: tu responsable repasa tus resultados del trimestre y te pregunta qué salió bien y qué no.',
			fr: 'Un entretien en tête-à-tête : votre responsable passe en revue vos résultats du trimestre et vous demande ce qui a marché et ce qui n’a pas marché.',
			de: 'Ein Vier-Augen-Gespräch: Ihre Führungskraft geht Ihre Ergebnisse des Quartals durch und fragt, was gut lief und was nicht.',
			it: 'Un incontro a tu per tu: il responsabile esamina i tuoi risultati del trimestre e ti chiede cosa è andato bene e cosa no.',
			tr: 'Bire bir görüşme: yöneticiniz çeyreklik sonuçlarınızı inceliyor ve neyin iyi gidip neyin gitmediğini soruyor.',
			ru: 'Встреча один на один: руководитель разбирает ваши результаты за квартал и спрашивает, что получилось, а что нет.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The manager reads out two anonymous comments from the team and asks for a response',
			es: 'Por ejemplo: el responsable lee en voz alta dos comentarios anónimos del equipo y pide una opinión',
			fr: 'Par exemple : le responsable lit à voix haute deux remarques anonymes de l’équipe et demande une réaction',
			de: 'Zum Beispiel: Die Führungskraft liest zwei anonyme Rückmeldungen aus dem Team vor und bittet um eine Einschätzung',
			it: 'Per esempio: il responsabile legge ad alta voce due commenti anonimi del team e chiede un parere',
			tr: 'Örneğin: yönetici ekipten gelen iki anonim yorumu sesli okuyup görüş istiyor',
			ru: 'Например: руководитель зачитывает два анонимных отзыва коллег и спрашивает, что вы о них думаете',
		}),
		conversationGoals: localizedList({
			en: [
				'Propose leading a small project on your own next quarter and find out how your manager would assess the result.',
				'Find out how your manager recommends deciding what to tackle first when several tasks are due on the same day.',
			],
			es: [
				'Proponer dirigir un proyecto pequeño por tu cuenta el próximo trimestre y averiguar cómo evaluaría el resultado la persona que te supervisa.',
				'Averiguar qué criterio te recomienda seguir tu responsable para decidir por dónde empezar cuando varias tareas vencen el mismo día.',
			],
			fr: [
				'Proposer de piloter en autonomie un petit projet au prochain trimestre et savoir comment votre responsable en évaluerait le résultat.',
				'Savoir comment votre responsable vous conseille de décider par quoi commencer lorsque plusieurs tâches sont à rendre le même jour.',
			],
			de: [
				'Vorschlagen, im nächsten Quartal eigenständig ein kleines Projekt zu leiten, und klären, woran Ihre Führungskraft den Erfolg messen würde.',
				'Herausfinden, nach welchen Kriterien Sie laut Ihrer Führungskraft entscheiden sollten, was Vorrang hat, wenn mehrere Aufgaben am selben Tag fällig sind.',
			],
			it: [
				'Proporre di gestire in autonomia un piccolo progetto nel prossimo trimestre e capire come il responsabile ne valuterebbe il risultato.',
				'Capire come il tuo responsabile ti consiglia di decidere da dove cominciare quando più compiti vanno consegnati lo stesso giorno.',
			],
			tr: [
				'Gelecek çeyrekte küçük bir projeyi tek başınıza yürütmeyi önermek ve yöneticinizin sonucu nasıl değerlendireceğini öğrenmek.',
				'Birden fazla işin teslim tarihi aynı güne denk geldiğinde nereden başlamanız gerektiğine nasıl karar vereceğinizi yöneticinize sormak.',
			],
			ru: [
				'Предложить самостоятельно вести небольшой проект в следующем квартале и выяснить, по каким критериям руководитель оценил бы результат.',
				'Выяснить, как руководитель советует выбирать, за что браться в первую очередь, когда несколько задач нужно закончить в один день.',
			],
		}),
		trainedSkills: localized({
			en: 'Present your results, take criticism and discuss plans',
			es: 'Presentar tus resultados, aceptar críticas y hablar de planes',
			fr: 'Présenter vos résultats, accepter la critique et parler de projets',
			de: 'Die eigenen Ergebnisse vorstellen, Kritik annehmen und Pläne besprechen',
			it: 'Presentare i tuoi risultati, accettare le critiche e parlare di piani',
			tr: 'Sonuçlarınızı sunmak, eleştiriyi kabul etmek ve planları konuşmak',
			ru: 'Рассказывать о своих результатах, принимать критику и обсуждать планы',
		}),
		systemPrompt:
			"The participant is in a one-to-one performance review with their manager. You play the manager, with a consistent personality. Open the laptop, ask the participant what they think went well this quarter and what could be improved, and react to their self-assessment. Give your own feedback, both praise and criticism, building on what they tell you, and discuss goals for the next quarter. The participant's job comes from their wishes; if none is given, keep it general. Do not invent the participant's own opinions. Stay in character.",
	},*/
	/*{
		slug: 'office-party',
		medals: {
			A1: 'office-party/A1.webp',
			A2: 'office-party/A2.webp',
			B1: 'office-party/B1.webp',
			B2: 'office-party/B2.webp',
			C1: 'office-party/C1.webp',
		},
		groupSlug: 'work',
		title: localized({
			en: 'The Office Party',
			es: 'La fiesta de empresa',
			fr: 'La fête d’entreprise',
			de: 'Die Firmenfeier',
			it: 'La festa aziendale',
			tr: 'Şirket partisi',
			ru: 'Корпоратив',
		}),
		description: localized({
			en: 'At the office party, a colleague raises a glass and suggests talking about something other than work.',
			es: 'En la fiesta de empresa, un compañero levanta la copa y propone hablar de algo que no sea trabajo.',
			fr: 'À la fête d’entreprise, un collègue lève son verre et propose de parler d’autre chose que du travail.',
			de: 'Auf der Firmenfeier hebt ein Kollege das Glas und schlägt vor, einmal nicht über die Arbeit zu reden.',
			it: 'Alla festa aziendale un collega alza il bicchiere e propone di parlare d’altro che non sia lavoro.',
			tr: 'Şirket partisinde bir iş arkadaşı kadehini kaldırıyor ve iş dışında bir şeyden konuşmayı öneriyor.',
			ru: 'На корпоративе коллега поднимает бокал и предлагает поговорить не о работе.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: A colleague starts a quiz about everyone’s hobbies',
			es: 'Por ejemplo: un compañero organiza un concurso de preguntas sobre las aficiones de todos',
			fr: 'Par exemple : un collègue lance un quiz sur les loisirs de chacun',
			de: 'Zum Beispiel: Ein Kollege beginnt ein Quiz über die Hobbys aller Anwesenden',
			it: 'Per esempio: un collega lancia un quiz sugli hobby di tutti',
			tr: 'Örneğin: bir iş arkadaşı herkesin hobileriyle ilgili bir bilgi yarışması başlatıyor',
			ru: 'Например: коллега устраивает викторину об увлечениях сотрудников',
		}),
		conversationGoals: localizedList({
			en: [
				'Ask your colleague where you could go for a two-hour walk near the city this weekend without needing a car.',
				'Find out what hobby helps your colleague switch off after work and how they got into it.',
				'Tell your colleague about your family.',
			],
			es: [
				'Preguntarle a tu colega dónde podrías dar un paseo de dos horas cerca de la ciudad este fin de semana sin necesitar coche.',
				'Averiguar qué afición le ayuda a tu colega a desconectar después del trabajo y cómo empezó a practicarla.',
				'Hablar de tu familia.',
			],
			fr: [
				'Demander à votre collègue où faire une balade de deux heures près de la ville ce week-end sans avoir besoin de voiture.',
				'Découvrir quel loisir aide votre collègue à déconnecter après le travail et comment cette passion a commencé.',
				'Parler de votre famille.',
			],
			de: [
				'Ihre Kollegin oder Ihren Kollegen fragen, wo Sie am Wochenende in der Nähe der Stadt zwei Stunden spazieren gehen können, ohne ein Auto zu brauchen.',
				'Herausfinden, welches Hobby Ihrem Gegenüber hilft, nach der Arbeit abzuschalten, und wie es dazu gekommen ist.',
				'Von Ihrer Familie erzählen.',
			],
			it: [
				'Chiedere al collega dove puoi fare una passeggiata di due ore vicino alla città questo fine settimana senza usare la macchina.',
				'Scoprire quale hobby aiuta il collega a staccare dopo il lavoro e come ha cominciato a praticarlo.',
				'Raccontare della tua famiglia.',
			],
			tr: [
				'İş arkadaşınıza bu hafta sonu araba kullanmadan şehir yakınlarında nerede iki saat yürüyüş yapabileceğinizi sormak.',
				'İş arkadaşınızın mesai sonrası kafasını dağıtmasına hangi hobinin yardımcı olduğunu ve bu hobiye nasıl başladığını öğrenmek.',
				'Ailenizden bahsetmek.',
			],
			ru: [
				'Расспросить коллегу, куда недалеко от города можно выбраться на пару часов погулять в эти выходные без машины.',
				'Узнать, какое увлечение помогает коллеге отвлечься после работы и как он им заинтересовался.',
				'Рассказать о своей семье.',
			],
		}),
		trainedSkills: localized({
			en: 'Make small talk with colleagues outside work',
			es: 'Charlar con los compañeros fuera del trabajo',
			fr: 'Faire la conversation avec vos collègues en dehors du travail',
			de: 'Mit Kollegen außerhalb der Arbeit plaudern',
			it: 'Fare conversazione con i colleghi fuori dal lavoro',
			tr: 'İş dışında iş arkadaşlarıyla sohbet etmek',
			ru: 'Вести светскую беседу с коллегами вне работы',
		}),
		systemPrompt:
			'The participant is at the company party. A colleague with a glass in hand comes over, suggests talking about something other than work for a change and asks how the participant ended up at the company. You play this colleague, with a consistent personality, interests and stories of your own. Keep the conversation friendly and personal, share about yourself and react to what the participant tells you. Other colleagues may join or pass by. Do not decide for the participant what they share. Stay in character.',
	},*/
	/*{
		slug: 'payroll-error',
		medals: {
			A1: 'payroll-error/A1.webp',
			A2: 'payroll-error/A2.webp',
			B1: 'payroll-error/B1.webp',
			B2: 'payroll-error/B2.webp',
			C1: 'payroll-error/C1.webp',
		},
		groupSlug: 'work',
		title: localized({
			en: 'A Mistake in Your Pay',
			es: 'Un error en la nómina',
			fr: 'Une erreur sur la paie',
			de: 'Ein Fehler beim Gehalt',
			it: 'Un errore in busta paga',
			tr: 'Maaşta hata',
			ru: 'Ошибка в зарплате',
		}),
		description: localized({
			en: 'Someone from accounting meets you at the coffee machine: your pay was lower than usual, and they offer to sort it out.',
			es: 'Alguien de contabilidad te encuentra junto a la cafetera: has cobrado menos de lo habitual y se ofrece a aclararlo.',
			fr: 'Quelqu’un de la comptabilité vous croise près de la machine à café : votre salaire est plus bas que d’habitude, et il propose de regarder ça ensemble.',
			de: 'Jemand aus der Buchhaltung trifft Sie an der Kaffeemaschine: Ihr Gehalt war niedriger als sonst, und er bietet an, das zu klären.',
			it: 'Qualcuno della contabilità ti incontra alla macchinetta del caffè: lo stipendio è arrivato più basso del solito e si offre di capire perché.',
			tr: 'Muhasebeden biri sizi kahve makinesinin yanında yakalıyor: maaşınız her zamankinden az yatmış ve birlikte bakmayı teklif ediyor.',
			ru: 'Сотрудник бухгалтерии встречает вас у кофемашины: вам пришло меньше, чем обычно, и он предлагает разобраться.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The payroll clerk says there was a duplicate deduction and explains when it can be corrected',
			es: 'Por ejemplo: el empleado de nóminas dice que se hizo una deducción por duplicado y explica cuándo se puede corregir',
			fr: 'Par exemple : le gestionnaire de paie signale une retenue en double et explique quand elle pourra être corrigée',
			de: 'Zum Beispiel: Der Mitarbeiter der Lohnbuchhaltung meldet einen doppelten Abzug und erklärt, wann er korrigiert werden kann',
			it: 'Per esempio: l’addetto alle paghe segnala una trattenuta doppia e spiega quando si può correggere',
			tr: 'Örneğin: bordro görevlisi aynı kesintinin iki kez yapıldığını söylüyor ve ne zaman düzeltilebileceğini açıklıyor',
			ru: 'Например: бухгалтер говорит, что одну сумму удержали дважды, и объясняет, когда это можно исправить',
		}),
		conversationGoals: localizedList({
			en: [
				'Compare this month’s pay and deductions with last month’s together with the accountant to find out why you received 150 euros less.',
			],
			es: [
				'Averiguar por qué has cobrado 150 euros menos este mes, comparando las percepciones y deducciones de este mes y el anterior con la persona de contabilidad.',
			],
			fr: [
				'Comprendre pourquoi vous avez touché 150 euros de moins ce mois-ci en comparant avec la comptabilité les éléments de paie et les retenues de ce mois-ci et du mois dernier.',
			],
			de: [
				'Herausfinden, warum Sie diesen Monat 150 Euro weniger bekommen haben, indem Sie mit der Buchhaltung die Bezüge und Abzüge dieses Monats und des Vormonats vergleichen.',
			],
			it: [
				'Capire perché questo mese hai ricevuto 150 euro in meno, confrontando con la contabilità gli importi e le trattenute di questo mese e del mese scorso.',
			],
			tr: [
				'Bu ay neden 150 avro daha az maaş aldığınızı öğrenmek için bu ayın ve geçen ayın maaş ödemelerini ve kesintilerini muhasebe görevlisiyle karşılaştırmak.',
			],
			ru: [
				'Выяснить, почему зарплата оказалась на 150 евро меньше обычной, сверив с бухгалтером начисления и удержания за этот и прошлый месяц.',
			],
		}),
		trainedSkills: localized({
			en: 'Work through figures, ask clarifying questions and get what you’re owed',
			es: 'Entender cifras, hacer preguntas para aclarar y conseguir lo que te deben',
			fr: 'Comprendre des chiffres, poser des questions précises et obtenir ce qui vous est dû',
			de: 'Zahlen nachvollziehen, gezielt nachfragen und bekommen, was Ihnen zusteht',
			it: 'Capire le cifre, fare domande precise e ottenere ciò che ti spetta',
			tr: 'Rakamları anlamak, netleştirici sorular sormak ve hakkınızı almak',
			ru: 'Разбираться в цифрах, задавать уточняющие вопросы и добиваться своего',
		}),
		systemPrompt:
			"The participant's latest salary was lower than usual. Someone from the accounting department meets them at the office coffee machine and offers to sort it out together. You play this accountant, with a consistent personality. You decide what caused the difference, such as deductions, unpaid overtime or a mistake, and keep the figures consistent. Walk through the payslip when asked, answer questions and discuss how it can be fixed. Do not decide for the participant what they accept. Stay in character.",
	},*/
	/*{
		slug: 'colleague-quits',
		medals: {
			A1: 'colleague-quits/A1.webp',
			A2: 'colleague-quits/A2.webp',
			B1: 'colleague-quits/B1.webp',
			B2: 'colleague-quits/B2.webp',
			C1: 'colleague-quits/C1.webp',
		},
		groupSlug: 'work',
		title: localized({
			en: 'Your Best Colleague Is Leaving',
			es: 'Se va tu mejor compañero',
			fr: 'Votre meilleur collègue s’en va',
			de: 'Ihr bester Kollege kündigt',
			it: 'Il tuo collega migliore se ne va',
			tr: 'En iyi iş arkadaşınız ayrılıyor',
			ru: 'Увольняется лучший коллега',
		}),
		description: localized({
			en: 'A colleague calls you into a meeting room and admits they are leaving: they’ve been offered twice the salary.',
			es: 'Un compañero te llama a una sala de reuniones y te confiesa que se va: le ofrecen el doble de sueldo.',
			fr: 'Un collègue vous fait venir dans une salle de réunion et vous avoue qu’il part : on lui propose le double.',
			de: 'Ein Kollege holt Sie in einen Besprechungsraum und gesteht, dass er geht: Man bietet ihm das Doppelte.',
			it: 'Un collega ti chiama in sala riunioni e ti confessa che se ne va: gli hanno offerto il doppio.',
			tr: 'Bir iş arkadaşınız sizi toplantı odasına çağırıyor ve ayrılacağını itiraf ediyor: ona iki katı maaş teklif edilmiş.',
			ru: 'Коллега зовёт вас в переговорку и признаётся, что уходит: ему предложили в два раза больше.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The colleague says there is a week left and asks which tasks to hand over first',
			es: 'Por ejemplo: el compañero dice que le queda una semana y pregunta qué tareas debería traspasar primero',
			fr: 'Par exemple : le collègue dit qu’il lui reste une semaine et demande quelles tâches transmettre en premier',
			de: 'Zum Beispiel: Der Kollege sagt, dass er noch eine Woche da ist, und fragt, welche Aufgaben er zuerst übergeben soll',
			it: 'Per esempio: il collega dice che gli resta una settimana e chiede quali attività passare per prime',
			tr: 'Örneğin: iş arkadaşı bir haftasının kaldığını söylüyor ve önce hangi işleri devretmesi gerektiğini soruyor',
			ru: 'Например: коллега говорит, что ему осталась неделя, и спрашивает, какие дела передать в первую очередь',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out how your colleague found a job with twice the pay and what advice they would give you for finding similar openings.',
				'Suggest having lunch together once a month to stay in touch after your colleague leaves.',
			],
			es: [
				'Averiguar cómo encontró tu colega un trabajo con el doble de sueldo y qué te aconseja para encontrar ofertas parecidas.',
				'Proponerle a tu colega quedar para comer una vez al mes para seguir en contacto cuando se vaya.',
			],
			fr: [
				'Découvrir comment votre collègue a trouvé un poste payé deux fois plus et quels conseils il vous donnerait pour trouver des offres similaires.',
				'Proposer à votre collègue de déjeuner ensemble une fois par mois pour garder le contact après son départ.',
			],
			de: [
				'Herausfinden, wie Ihr Kollege eine Stelle mit dem doppelten Gehalt gefunden hat und was er Ihnen bei der Suche nach ähnlichen Stellen rät.',
				'Ihrem Kollegen vorschlagen, einmal im Monat zusammen Mittag zu essen, um nach seinem Weggang in Kontakt zu bleiben.',
			],
			it: [
				'Scoprire come il collega ha trovato un lavoro con uno stipendio doppio e che consiglio ti darebbe per trovare offerte simili.',
				'Proporre al collega di pranzare insieme una volta al mese per restare in contatto dopo la sua partenza.',
			],
			tr: [
				'İş arkadaşınızın iki kat maaş veren bir işi nasıl bulduğunu ve benzer ilanları bulmak için size ne önereceğini öğrenmek.',
				'İş arkadaşınıza, işten ayrıldıktan sonra da görüşebilmek için ayda bir birlikte öğle yemeği yemeyi önermek.',
			],
			ru: [
				'Узнать у коллеги, как он нашёл работу с зарплатой вдвое выше и с чего он советует начать поиск похожих вакансий.',
				'Предложить коллеге обедать вместе раз в месяц, чтобы оставаться на связи после его ухода.',
			],
		}),
		trainedSkills: localized({
			en: 'Support someone, ask questions and talk about career choices',
			es: 'Apoyar a alguien, hacer preguntas y hablar de decisiones profesionales',
			fr: 'Soutenir quelqu’un, poser des questions et parler de choix de carrière',
			de: 'Jemanden unterstützen, nachfragen und über Karriereentscheidungen sprechen',
			it: 'Sostenere qualcuno, fare domande e parlare di scelte di carriera',
			tr: 'Birine destek olmak, soru sormak ve kariyer kararlarını konuşmak',
			ru: 'Поддерживать, расспрашивать и обсуждать карьерные решения',
		}),
		systemPrompt:
			"The participant's closest colleague and work friend calls them into an empty meeting room and confides that they are leaving the company because they have been offered twice the salary elsewhere. You play this colleague, with a consistent personality and your own feelings about leaving. Share the news and answer the participant's questions. React to their support, advice or worries. Do not decide for the participant how they react or what they do. Stay in character.",
	},*/
]
