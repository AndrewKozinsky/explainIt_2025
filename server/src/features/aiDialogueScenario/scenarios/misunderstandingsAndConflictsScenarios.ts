import { AiDialogueScenarioSeedData } from '../common'

export const misunderstandingsAndConflictsScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'celebrity-lookalike',
		medals: {
			A1: 'celebrity-lookalike/A1.webp',
			A2: 'celebrity-lookalike/A2.webp',
			B1: 'celebrity-lookalike/B1.webp',
			B2: 'celebrity-lookalike/B2.webp',
			C1: 'celebrity-lookalike/C1.webp',
		},
		groupSlug: 'misunderstandings-and-conflicts',
		title: localized({
			en: 'Celebrity Lookalike',
			es: 'Doble de un famoso',
			fr: 'Sosie d’une célébrité',
			de: 'Doppelgänger eines Stars',
			it: 'Il sosia di una star',
			tr: 'Ünlü benzeri',
			ru: 'Двойник знаменитости',
		}),
		description: localized({
			en: 'In a café, a fan comes up to you: she is sure you are the star of a famous TV series and asks for an autograph.',
			es: 'En una cafetería se te acerca una fan: está segura de que eres la estrella de una serie famosa y te pide un autógrafo.',
			fr: 'Dans un café, une fan vous aborde : elle est sûre que vous êtes la star d’une série célèbre et vous demande un autographe.',
			de: 'In einem Café spricht Sie eine Zuschauerin an: Überzeugt, dass Sie der Star einer bekannten Serie sind, bittet sie um ein Autogramm.',
			it: 'In un bar ti si avvicina una fan: è sicura che tu sia la star di una serie famosa e ti chiede un autografo.',
			tr: 'Bir kafede bir hayran yanınıza geliyor: ünlü bir dizinin yıldızı olduğunuzdan emin ve sizden imza istiyor.',
			ru: 'В кафе к вам подходит поклонница: она уверена, что вы звезда известного сериала, и просит автограф.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The fan quotes a line from the show and asks the supposed star to finish it',
			es: 'Por ejemplo: la fan cita una frase de la serie y le pide a la supuesta estrella que la termine',
			fr: 'Par exemple : la fan commence une réplique de la série et demande à la supposée vedette de la terminer',
			de: 'Zum Beispiel: Der Fan beginnt ein Zitat aus der Serie und bittet den vermeintlichen Star, es zu vervollständigen',
			it: 'Per esempio: la fan inizia a recitare una battuta della serie e chiede alla presunta star di finirla',
			tr: 'Örneğin: hayran diziden bir repliğe başlıyor ve karşısındakinden repliği tamamlamasını istiyor',
			ru: 'Например: поклонница начинает цитировать реплику из сериала и просит её закончить',
		}),
		conversationGoals: localizedList({
			en: [
				'Explain that the fan has mistaken you for someone else. Introduce yourself as Sasha and ask in a separate turn what about your appearance reminded her of the actor.',
				'Find out what the fan likes about the show. Ask about her favourite character without spoilers and, separately, which episode she recommends starting with.',
				'Play along with the fan and find out what made your character memorable to her. Jokingly thank her for recognising you and ask in a separate turn which scene with your character she remembers best.',
			],
			es: [
				'Explicar que la fan te ha confundido con otra persona. Presentarte como Sasha y preguntar por separado qué rasgo de tu aspecto le recordó al actor.',
				'Averiguar qué le gusta a la fan de la serie. Preguntar cuál es su personaje favorito sin que te cuente la trama y, por separado, con qué episodio te recomienda empezar.',
				'Seguirle el juego a la fan y averiguar por qué recuerda a tu personaje. Darle las gracias en broma por reconocerte y preguntar por separado qué escena con tu personaje recuerda mejor.',
			],
			fr: [
				'Expliquer à la fan qu’elle vous a pris pour quelqu’un d’autre. Vous présenter sous le prénom de Sasha et demander séparément quel détail de votre apparence lui a rappelé le comédien.',
				'Découvrir ce qui plaît à la fan dans la série. Lui demander quel est son personnage préféré, sans spoilers, puis lui demander séparément par quel épisode commencer.',
				'Jouer le jeu avec la fan et découvrir ce qui l’a marquée chez votre personnage. Lui dire en plaisantant que son attention vous fait plaisir et demander séparément quelle scène avec votre personnage elle retient le mieux.',
			],
			de: [
				'Der Zuschauerin erklären, dass sie Sie mit jemand anderem verwechselt. Sich als Sasha vorstellen und gesondert fragen, was an Ihrem Aussehen sie an den Schauspieler erinnert hat.',
				'Herausfinden, was der Zuschauerin an der Serie gefällt. Ohne Spoiler nach ihrer Lieblingsfigur fragen und gesondert nach der Folge, mit der Sie am besten anfangen.',
				'Bei der Zuschauerin mitspielen und herausfinden, was ihr an Ihrer Figur in Erinnerung geblieben ist. Sich scherzhaft dafür bedanken, dass sie Sie erkannt hat, und gesondert fragen, an welche Szene mit Ihrer Figur sie sich am besten erinnert.',
			],
			it: [
				'Spiegare alla fan che ti ha scambiato per un’altra persona. Presentarti come Sasha e chiedere a parte quale dettaglio del tuo aspetto le ha ricordato l’attore.',
				'Scoprire che cosa piace alla fan della serie. Chiederle del suo personaggio preferito senza spoiler e, a parte, da quale episodio consiglia di cominciare.',
				'Stare al gioco con la fan e scoprire che cosa le è rimasto impresso del tuo personaggio. Ringraziarla per averti riconosciuto, scherzando, e chiederle a parte quale scena con il tuo personaggio ricorda meglio.',
			],
			tr: [
				'Hayrana sizi başka biriyle karıştırdığını açıklamak. Kendinizi Saşa olarak tanıtmak ve görünüşünüzün hangi özelliğinin ona oyuncuyu hatırlattığını ayrı bir soruda sormak.',
				'Hayranın dizide neyi sevdiğini öğrenmek. Hikâyeyi açık etmeden en sevdiği karakteri sormak ve hangi bölümden başlamanızı önerdiğini ayrıca öğrenmek.',
				'Hayrana ayak uydurup karakterinizin onda nasıl bir iz bıraktığını öğrenmek. Sizi tanıdığı için şakayla teşekkür etmek ve karakterinizin hangi sahnesini en iyi hatırladığını ayrıca sormak.',
			],
			ru: [
				'Объяснить поклоннице, что она приняла вас за другого человека. Представиться Сашей и отдельной репликой спросить, что в вашей внешности напомнило ей актёра.',
				'Узнать, чем поклоннице нравится сериал. Спросить о её любимом персонаже без спойлеров, а отдельной репликой — с какой серии она советует начать.',
				'Подыграть поклоннице и узнать, чем ей запомнился ваш персонаж. В шутку поблагодарить её за то, что она вас узнала, и отдельной репликой спросить, какую сцену с вашим персонажем она помнит лучше всего.',
			],
		}),
		trainedSkills: localized({
			en: 'Disagree politely, clear up a misunderstanding and joke about it',
			es: 'Contradecir con educación, aclarar un malentendido y tomárselo con humor',
			fr: 'Contredire poliment, dissiper un malentendu et en plaisanter',
			de: 'Höflich widersprechen, ein Missverständnis aufklären und darüber scherzen',
			it: 'Contraddire con garbo, chiarire un malinteso e scherzarci su',
			tr: 'Kibarca itiraz etmek, yanlış anlamayı düzeltmek ve bununla şakalaşmak',
			ru: 'Вежливо возражать, объяснять недоразумение и шутить',
		}),
		systemPrompt:
			'The participant is sitting in a café when a fan comes up to them, convinced that the participant is the star of a popular TV series, and excitedly asks for an autograph. You play the fan, with a consistent personality. Invent the series and the role and keep them consistent. React to whatever the participant does: if they deny it, you may doubt them, insist or get embarrassed; if they play along, respond with enthusiasm. Do not decide for the participant whether they are famous. Stay in character.',
	},*/
	/*{
		slug: 'tourist-trap',
		medals: {
			A1: 'tourist-trap/A1.webp',
			A2: 'tourist-trap/A2.webp',
			B1: 'tourist-trap/B1.webp',
			B2: 'tourist-trap/B2.webp',
			C1: 'tourist-trap/C1.webp',
		},
		groupSlug: 'misunderstandings-and-conflicts',
		title: localized({
			en: 'Tourist Trap',
			es: 'Trampa para turistas',
			fr: 'Piège à touristes',
			de: 'Touristenfalle',
			it: 'Trappola per turisti',
			tr: 'Turist tuzağı',
			ru: 'Туристическая ловушка',
		}),
		description: localized({
			en: 'You are visiting Egypt, and every local seems to be trying to cheat you: a fake guide, “the museum is closed today”, a camel driver changing the price, a taxi without a meter.',
			es: 'Estás de viaje en Egipto y parece que todos los lugareños quieren engañarte: un falso guía, «el museo hoy está cerrado», un camellero que cambia el precio, un taxi sin taxímetro.',
			fr: 'Vous visitez l’Égypte, et chaque habitant semble vouloir vous arnaquer : un faux guide, « le musée est fermé aujourd’hui », un chamelier qui change de prix, un taxi sans compteur.',
			de: 'Sie sind in Ägypten unterwegs, und jeder Einheimische scheint Sie übers Ohr hauen zu wollen: ein falscher Führer, „das Museum ist heute geschlossen“, ein Kameltreiber, der den Preis ändert, ein Taxi ohne Taxameter.',
			it: 'Sei in viaggio in Egitto e ogni persona del posto sembra volerti imbrogliare: una finta guida, «il museo oggi è chiuso», un cammelliere che cambia prezzo, un taxi senza tassametro.',
			tr: 'Mısır’dasınız ve her yerli sizi kandırmaya çalışıyor gibi: sahte rehber, “müze bugün kapalı” diyen biri, fiyatı değiştiren deveci, taksimetresiz taksi.',
			ru: 'Вы приехали в Египет, и каждый местный норовит вас обмануть: лжегид, «музей сегодня закрыт», погонщик верблюда меняет цену, таксист без счётчика.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: A guide at the pyramids claims the official entrance is closed',
			es: 'Por ejemplo: un guía en las pirámides asegura que la entrada oficial está cerrada',
			fr: 'Par exemple : un guide aux pyramides affirme que l’entrée officielle est fermée',
			de: 'Zum Beispiel: Ein Fremdenführer bei den Pyramiden behauptet, der offizielle Eingang sei geschlossen',
			it: 'Per esempio: una guida alle piramidi sostiene che l’ingresso ufficiale sia chiuso',
			tr: 'Örneğin: piramitlerde bir rehber, resmî girişin kapalı olduğunu iddia ediyor',
			ru: 'Например: у пирамид гид уверяет, что официальный вход закрыт',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out the total cost of the service you’re being offered. Say your budget is 300 Egyptian pounds and ask separately what extra fees might apply.',
				'Decline the offer and explain that you want to check the information yourself. Ask in a separate turn where the nearest tourist information desk is.',
			],
			es: [
				'Averiguar cuánto cuesta en total el servicio que te ofrecen. Decir que tu presupuesto es de 300 libras egipcias y preguntar por separado qué cargos adicionales puede haber.',
				'Rechazar la oferta y explicar que quieres comprobar la información por tu cuenta. Preguntar por separado dónde está la oficina de turismo más cercana.',
			],
			fr: [
				'Connaître le prix total du service proposé. Indiquer que votre budget est de 300 livres égyptiennes et demander séparément quels frais supplémentaires peuvent s’ajouter.',
				'Décliner l’offre et expliquer que vous voulez vérifier les renseignements par vous-même. Demander séparément où se trouve le point d’information touristique le plus proche.',
			],
			de: [
				'Den Gesamtpreis für die angebotene Leistung erfragen. Sagen, dass Ihr Budget bei 300 ägyptischen Pfund liegt, und gesondert nach möglichen Zusatzkosten fragen.',
				'Das Angebot ablehnen und erklären, dass Sie die Informationen selbst prüfen möchten. Gesondert fragen, wo die nächste Touristeninformation ist.',
			],
			it: [
				'Sapere quanto costa in tutto il servizio proposto. Dire che il tuo budget è di 300 sterline egiziane e chiedere a parte quali supplementi potrebbero esserci.',
				'Declinare l’offerta e spiegare che vuoi verificare le informazioni per conto tuo. Chiedere a parte dove si trova il punto informazioni turistiche più vicino.',
			],
			tr: [
				'Size sunulan hizmetin toplam ücretini öğrenmek. Bütçenizin 300 Mısır lirası olduğunu söylemek ve hangi ek ücretlerin çıkabileceğini ayrıca sormak.',
				'Teklifi geri çevirip bilgiyi kendiniz doğrulamak istediğinizi söylemek. En yakın turizm danışma noktasının nerede olduğunu ayrıca sormak.',
			],
			ru: [
				'Узнать полную стоимость услуги, которую вам предлагают. Назвать свой бюджет в 300 египетских фунтов и отдельно спросить про возможные доплаты.',
				'Отказаться от предложения и сказать, что хотите сами проверить информацию. Отдельно спросить, где находится ближайшая стойка туристической информации.',
			],
		}),
		trainedSkills: localized({
			en: 'Spot a scam, say a firm no and haggle',
			es: 'Detectar un engaño, decir que no con firmeza y regatear',
			fr: 'Repérer une arnaque, refuser fermement et marchander',
			de: 'Betrug erkennen, entschieden Nein sagen und handeln',
			it: 'Riconoscere un imbroglio, dire di no con fermezza e contrattare',
			tr: 'Dolandırıcılığı fark etmek, kararlı şekilde hayır demek ve pazarlık yapmak',
			ru: 'Распознавать обман, твёрдо отказывать и торговаться',
		}),
		systemPrompt:
			'The participant is a tourist in Egypt. Throughout the trip, locals keep trying to cheat them in typical tourist-trap ways, such as a self-appointed guide, someone claiming a sight is closed today and offering an alternative, a camel driver who changes the price or a taxi driver without a meter. Begin with one such local approaching the participant. You play these locals, each with a consistent personality: persistent, charming and cunning, but never violent or threatening. When one encounter ends, introduce a new local with a different trick. All locals speak the dialogue language with the participant. Do not decide for the participant whether they fall for a trick. Stay in character.',
	}*/
]
