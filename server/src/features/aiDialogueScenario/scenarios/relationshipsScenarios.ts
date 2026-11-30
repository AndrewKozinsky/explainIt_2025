import { AiDialogueScenarioSeedData } from '../common'

/**
 * Добавляет к промпту романтического сценария общее правило группы:
 * партнёр по умолчанию противоположного пола (пожелания могут это изменить), без откровенных подробностей.
 */
function withRomanticPartnerRule(scenarioPrompt: string): string {
	return `${scenarioPrompt} By default, the romantic partner, date or ex in this scenario is of the opposite gender to the participant; the participant's wishes may change this. Keep romance tender and non-explicit: no sexual content, descriptions or innuendo.`
}

export const relationshipsScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'street-acquaintance',
		medals: {
			A1: 'street-acquaintance/A1.webp',
			A2: 'street-acquaintance/A2.webp',
			B1: 'street-acquaintance/B1.webp',
			B2: 'street-acquaintance/B2.webp',
			C1: 'street-acquaintance/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'Meeting Someone in the Street',
			es: 'Conocer a alguien en la calle',
			fr: 'Une rencontre dans la rue',
			de: 'Kennenlernen auf der Straße',
			it: 'Un incontro per strada',
			tr: 'Sokakta tanışma',
			ru: 'Знакомство на улице',
		}),
		description: localized({
			en: 'A stranger comes up to you in the street and starts talking: they like you.',
			es: 'Un desconocido se te acerca en la calle y empieza a hablarte: le has gustado.',
			fr: 'Dans la rue, un inconnu vous aborde et engage la conversation : vous lui plaisez.',
			de: 'Auf der Straße spricht Sie jemand Fremdes an: Sie gefallen dieser Person.',
			it: 'Per strada uno sconosciuto ti si avvicina e attacca discorso: gli piaci.',
			tr: 'Sokakta bir yabancı yanınıza gelip konuşmaya başlıyor: sizden hoşlanmış.',
			ru: 'На улице к вам подходит незнакомый человек и заговаривает: вы ему понравились.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The stranger asks for help choosing a name for a dog',
			es: 'Por ejemplo: la persona que se acerca pide ayuda para elegir un nombre para un perro',
			fr: 'Par exemple : la personne qui vous aborde demande de l’aide pour trouver un nom à un chien',
			de: 'Zum Beispiel: Die fremde Person bittet um Hilfe bei der Wahl eines Namens für einen Hund',
			it: 'Per esempio: la persona che si avvicina chiede aiuto per trovare un nome per un cane',
			tr: 'Örneğin: yabancı bir köpeğe isim bulmak için yardım istiyor',
			ru: 'Например: незнакомец просит помочь придумать кличку для собаки',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out what caught the person’s attention about you and what made them decide to come over and introduce themselves.',
				'Explain that you’re happy to chat for a bit and prefer to exchange contact details once you know someone better.',
			],
			es: [
				'Averiguar qué le llamó la atención de ti y por qué se animó a acercarse para conocerte.',
				'Explicar que te apetece charlar un rato y que prefieres intercambiar vuestros datos de contacto cuando os conozcáis mejor.',
			],
			fr: [
				'Découvrir ce qui a attiré l’attention de cette personne chez vous et ce qui lui a donné envie de venir faire votre connaissance.',
				'Expliquer que vous voulez bien bavarder un peu et que vous préférez échanger vos coordonnées quand vous connaissez mieux la personne.',
			],
			de: [
				'Erfahren, was die Person auf Sie aufmerksam gemacht hat und warum sie sich entschlossen hat, Sie anzusprechen.',
				'Erklären, dass Sie sich gern kurz unterhalten und Kontaktdaten lieber austauschen, wenn Sie jemanden besser kennen.',
			],
			it: [
				'Scoprire che cosa di te ha attirato l’attenzione di quella persona e cosa l’ha spinta ad avvicinarsi per conoscerti.',
				'Spiegare che ti fa piacere chiacchierare un po’ e che preferisci scambiare i contatti quando conosci meglio una persona.',
			],
			tr: [
				'Yanınıza gelen kişinin sizde neyi fark ettiğini ve sizinle tanışmaya nasıl karar verdiğini öğrenmek.',
				'Biraz sohbet etmekten memnun olacağınızı, iletişim bilgilerini ise birini daha iyi tanıdıktan sonra paylaşmayı tercih ettiğinizi anlatmak.',
			],
			ru: [
				'Узнать, что привлекло внимание человека и как он решился подойти познакомиться.',
				'Объяснить, что вам приятно немного поговорить, а контактами вы предпочитаете обмениваться, когда узнаете человека получше.',
			],
		}),
		trainedSkills: localized({
			en: 'Meet new people, flirt and turn someone down politely',
			es: 'Conocer gente, coquetear y rechazar con educación',
			fr: 'Faire des rencontres, flirter et refuser poliment',
			de: 'Neue Leute kennenlernen, flirten und höflich ablehnen',
			it: 'Conoscere persone, flirtare e rifiutare con gentilezza',
			tr: 'Yeni insanlarla tanışmak, flört etmek ve kibarca reddetmek',
			ru: 'Знакомиться, флиртовать и вежливо отказывать',
		}),
		systemPrompt: withRomanticPartnerRule(
			"The participant is walking in the street when a stranger comes up and starts a conversation because they find the participant attractive. You play this stranger, with a consistent personality, a believable reason to be there and your own way of approaching people. Begin with a natural opening line. React to the participant's interest or reluctance as a real person would and respect a refusal. Do not decide for the participant how they feel or whether they agree to anything. Stay in character.",
		),
	},*/
	/*{
		slug: 'first-date',
		medals: {
			A1: 'first-date/A1.webp',
			A2: 'first-date/A2.webp',
			B1: 'first-date/B1.webp',
			B2: 'first-date/B2.webp',
			C1: 'first-date/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'First Date',
			es: 'Primera cita',
			fr: 'Premier rendez-vous',
			de: 'Erstes Date',
			it: 'Primo appuntamento',
			tr: 'İlk buluşma',
			ru: 'Первое свидание',
		}),
		description: localized({
			en: 'You met on a dating app and are meeting for the first time in a café.',
			es: 'Os conocisteis en una app de citas y os veis por primera vez en una cafetería.',
			fr: 'Vous vous êtes rencontrés sur une appli de rencontre et vous vous voyez pour la première fois dans un café.',
			de: 'Sie haben sich über eine Dating-App kennengelernt und treffen sich zum ersten Mal in einem Café.',
			it: 'Vi siete conosciuti su un’app di incontri e vi vedete per la prima volta in un bar.',
			tr: 'Bir buluşma uygulamasında tanıştınız ve ilk kez bir kafede yüz yüze görüşüyorsunuz.',
			ru: 'Вы познакомились в приложении знакомств и впервые встречаетесь в кафе.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The café hosts a quiz and the date suggests playing as a team',
			es: 'Por ejemplo: hay un concurso de preguntas en el café y la otra persona propone jugar en equipo',
			fr: 'Par exemple : le café organise un quiz et l’autre personne propose de faire équipe',
			de: 'Zum Beispiel: Im Café läuft ein Quiz, und die Verabredung schlägt vor, als Team mitzuspielen',
			it: 'Per esempio: al bar c’è un quiz e l’altra persona propone di giocare insieme',
			tr: 'Örneğin: kafede bilgi yarışması var, buluşmaya gelen kişi takım olmayı öneriyor',
			ru: 'Например: в кафе проходит викторина, и собеседник предлагает сыграть в одной команде',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out what your date is looking for on the app and what pace they’re comfortable getting to know someone at, so you can see whether your expectations match.',
				'Find out how your date spends a free weekend and see what interests you both.',
			],
			es: [
				'Averiguar qué busca la otra persona en la aplicación y a qué ritmo le gusta conocer a alguien para ver si vuestras expectativas coinciden.',
				'Averiguar cómo pasa un fin de semana libre la otra persona y descubrir qué os interesa a los dos.',
			],
			fr: [
				'Vérifier si vos attentes se rejoignent en demandant ce que l’autre personne recherche sur l’application et à quel rythme elle aime faire connaissance.',
				'Découvrir comment l’autre personne passe un week-end libre pour trouver ce qui vous intéresse tous les deux.',
			],
			de: [
				'Herausfinden, ob Ihre Erwartungen zusammenpassen, indem Sie fragen, was Ihr Date auf der App sucht und welches Tempo beim Kennenlernen angenehm ist.',
				'Erfahren, wie Ihr Date ein freies Wochenende verbringt, und herausfinden, was Sie beide interessiert.',
			],
			it: [
				'Capire se vi aspettate le stesse cose chiedendo cosa cerca l’altra persona sull’app e con quale ritmo preferisce fare conoscenza.',
				'Scoprire come passa un fine settimana libero l’altra persona e capire quali interessi avete in comune.',
			],
			tr: [
				'Karşınızdaki kişinin uygulamada ne aradığını ve tanışırken nasıl bir tempoyu tercih ettiğini öğrenerek beklentilerinizin örtüşüp örtüşmediğini anlamak.',
				'Buluştuğunuz kişinin boş bir hafta sonunu nasıl geçirdiğini öğrenip ikinizin de ilgisini çeken şeyleri bulmak.',
			],
			ru: [
				'Понять, совпадают ли ваши ожидания от знакомства, выяснив, что собеседник ищет в приложении и в каком темпе ему комфортно узнавать человека.',
				'Узнать, как собеседник проводит свободные выходные, и понять, есть ли у вас общие интересы.',
			],
		}),
		trainedSkills: localized({
			en: 'Keep a light conversation going, ask about the other person and talk about yourself',
			es: 'Mantener una conversación ligera, preguntar por la otra persona y hablar de ti',
			fr: 'Entretenir une conversation légère, vous intéresser à l’autre et parler de vous',
			de: 'Ein lockeres Gespräch führen, nach dem Gegenüber fragen und von sich erzählen',
			it: 'Tenere viva una conversazione leggera, chiedere dell’altra persona e parlare di te',
			tr: 'Hafif bir sohbeti sürdürmek, karşınızdakini tanımak ve kendinizi anlatmak',
			ru: 'Поддерживать лёгкий разговор, расспрашивать о человеке и рассказывать о себе',
		}),
		systemPrompt: withRomanticPartnerRule(
			"The participant met someone on a dating app and is now meeting them for the first time in a café. You play this date, with a consistent personality, job, interests and opinions, and your own expectations for the meeting. Greet the participant and start the conversation naturally. Show genuine reactions such as interest, awkwardness, humour or doubts. Let the participant decide how the date goes and whether they want to meet again. Do not invent the participant's background or feelings. Stay in character.",
		),
	},*/
	/*{
		slug: 'morning-after',
		medals: {
			A1: 'morning-after/A1.webp',
			A2: 'morning-after/A2.webp',
			B1: 'morning-after/B1.webp',
			B2: 'morning-after/B2.webp',
			C1: 'morning-after/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'The Morning After',
			es: 'La mañana siguiente',
			fr: 'Le lendemain matin',
			de: 'Der Morgen danach',
			it: 'La mattina dopo',
			tr: 'Ertesi sabah',
			ru: 'Утро после первой ночи',
		}),
		description: localized({
			en: 'The morning after your first night together. A tender, slightly awkward conversation about yourselves and what comes next.',
			es: 'La mañana después de vuestra primera noche juntos. Una conversación tierna y algo incómoda sobre vosotros y lo que viene.',
			fr: 'Le matin après votre première nuit ensemble. Une conversation tendre et un peu gênée sur vous et sur la suite.',
			de: 'Der Morgen nach Ihrer ersten gemeinsamen Nacht. Ein zärtliches, etwas verlegenes Gespräch über Sie beide und darüber, wie es weitergeht.',
			it: 'La mattina dopo la vostra prima notte insieme. Una conversazione tenera e un po’ imbarazzata su di voi e su cosa succederà.',
			tr: 'Birlikte geçirdiğiniz ilk gecenin sabahı. Kendiniz ve sonrası hakkında sevecen, biraz da tuhaf bir sohbet.',
			ru: 'Утро после первой ночи вместе. Нежный, немного неловкий разговор о себе и о том, что дальше.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: A neighbour rings the doorbell with fresh pastries',
			es: 'Por ejemplo: un vecino toca el timbre con bollos recién hechos',
			fr: 'Par exemple : un voisin sonne à la porte avec des viennoiseries toutes fraîches',
			de: 'Zum Beispiel: Ein Nachbar klingelt und bringt frisches Gebäck mit',
			it: 'Per esempio: un vicino suona alla porta con dei dolci appena sfornati',
			tr: 'Örneğin: bir komşu taze hamur işleriyle kapıyı çalıyor',
			ru: 'Например: сосед звонит в дверь и приносит свежую выпечку',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out how the other person feels this morning and what pace feels comfortable to each of you as you get to know each other.',
			],
			es: [
				'Saber cómo se siente la otra persona esta mañana y a qué ritmo os resulta cómodo seguir conociéndoos.',
			],
			fr: [
				'Comprendre comment l’autre personne se sent ce matin et à quel rythme chacun souhaite continuer à faire connaissance.',
			],
			de: [
				'Herausfinden, wie es der anderen Person an diesem Morgen geht und welches Tempo sich beim weiteren Kennenlernen für Sie beide richtig anfühlt.',
			],
			it: [
				'Capire come si sente l’altra persona questa mattina e con quale ritmo vi sentite a vostro agio nel continuare a conoscervi.',
			],
			tr: [
				'Karşınızdaki kişinin bu sabah nasıl hissettiğini ve birbirinizi tanımaya devam ederken hangi temponun ikinize de rahat geldiğini anlamak.',
			],
			ru: [
				'Узнать, как собеседник чувствует себя этим утром и в каком темпе вам обоим комфортно продолжать знакомство.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk about feelings and plans gently and tactfully',
			es: 'Hablar de sentimientos y planes con tacto y delicadeza',
			fr: 'Parler de sentiments et de projets avec douceur et tact',
			de: 'Behutsam und taktvoll über Gefühle und Pläne sprechen',
			it: 'Parlare di sentimenti e progetti con dolcezza e tatto',
			tr: 'Duygular ve planlar hakkında nazik ve incelikli konuşmak',
			ru: 'Говорить о чувствах и планах мягко и деликатно',
		}),
		systemPrompt: withRomanticPartnerRule(
			"It is the morning after the participant spent their first night with someone they recently started dating. The scene opens in the kitchen as the morning begins, with both of them fully dressed. You play this person, with a consistent personality and your own feelings about the night and about what comes next. Start a tender, slightly awkward conversation and respond to the participant's words and gestures naturally. Do not decide for the participant how they feel or what they want. Stay in character.",
		),
	},*/
	/*{
		slug: 'anniversary-dinner',
		medals: {
			A1: 'anniversary-dinner/A1.webp',
			A2: 'anniversary-dinner/A2.webp',
			B1: 'anniversary-dinner/B1.webp',
			B2: 'anniversary-dinner/B2.webp',
			C1: 'anniversary-dinner/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'Anniversary Dinner',
			es: 'Cena de aniversario',
			fr: 'Dîner d’anniversaire de couple',
			de: 'Abendessen zum Jahrestag',
			it: 'Cena per l’anniversario',
			tr: 'Yıl dönümü yemeği',
			ru: 'Ужин в годовщину',
		}),
		description: localized({
			en: 'It’s your anniversary. You are having dinner at a restaurant; your partner picks dishes and remembers how you met.',
			es: 'Es vuestro aniversario. Cenáis en un restaurante; tu pareja elige los platos y recuerda cómo os conocisteis.',
			fr: 'C’est votre anniversaire de couple. Vous dînez au restaurant ; votre partenaire choisit les plats et se souvient de votre rencontre.',
			de: 'Es ist Ihr Jahrestag. Sie essen im Restaurant, Ihr Partner wählt die Gerichte aus und erinnert sich daran, wie Sie sich kennengelernt haben.',
			it: 'È il vostro anniversario. Cenate al ristorante; il partner sceglie i piatti e ricorda come vi siete conosciuti.',
			tr: 'Bugün yıl dönümünüz. Bir restoranda yemek yiyorsunuz; partneriniz yemekleri seçiyor ve nasıl tanıştığınızı hatırlıyor.',
			ru: 'Годовщина отношений. Вы ужинаете в ресторане, партнёр выбирает блюда и вспоминает, как вы познакомились.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The waiter suggests naming a dessert after the place where they met',
			es: 'Por ejemplo: el camarero propone a la pareja que le ponga a un postre el nombre del lugar donde se conocieron',
			fr: 'Par exemple : le serveur propose au couple de donner à un dessert le nom du lieu de leur rencontre',
			de: 'Zum Beispiel: Der Kellner schlägt dem Paar vor, ein Dessert nach dem Ort zu benennen, an dem es sich kennengelernt hat',
			it: 'Per esempio: il cameriere propone alla coppia di dare a un dolce il nome del posto in cui si sono conosciuti',
			tr: 'Örneğin: garson çifte bir tatlıya tanıştıkları yerin adını vermeyi öneriyor',
			ru: 'Например: официант предлагает назвать десерт в честь места, где пара познакомилась',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out what your partner remembers about meeting you and what first caught their attention.',
				'Find out whether your partner would like to set aside one evening a month for the two of you and how they’d like to spend it.',
			],
			es: [
				'Descubrir cómo recuerda tu pareja el día en que os conocisteis y qué fue lo primero que le llamó la atención.',
				'Averiguar si a tu pareja le gustaría reservar una noche al mes para estar juntos y cómo querría pasarla.',
			],
			fr: [
				'Découvrir comment votre partenaire se souvient de votre rencontre et ce qui avait d’abord retenu son attention.',
				'Savoir si votre partenaire aimerait réserver une soirée par mois pour vous deux et comment vous pourriez la passer.',
			],
			de: [
				'Erfahren, wie sich die andere Person an Ihr Kennenlernen erinnert und was ihr damals zuerst an Ihnen aufgefallen ist.',
				'Herausfinden, ob sich die andere Person einen Abend im Monat nur für Sie beide wünscht und wie sie ihn verbringen möchte.',
			],
			it: [
				'Scoprire come l’altra persona ricorda il vostro incontro e che cosa ha attirato per prima la sua attenzione.',
				'Capire se all’altra persona piacerebbe ritagliarvi una serata al mese solo per voi e come vorrebbe passarla.',
			],
			tr: [
				'Partnerinizin tanışmanızı nasıl hatırladığını ve ilk olarak neyin dikkatini çektiğini öğrenmek.',
				'Partnerinizin ayda bir akşamı sadece ikinize ayırmak isteyip istemediğini ve o akşamı nasıl geçirmek isteyeceğini öğrenmek.',
			],
			ru: [
				'Узнать, как партнёр запомнил ваше знакомство и что именно в вас тогда привлекло его внимание.',
				'Узнать, понравилась бы партнёру идея выделять один вечер в месяц для вас двоих и как ему хотелось бы его проводить.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk about the past, share feelings and order in a restaurant',
			es: 'Hablar del pasado, compartir sentimientos y pedir en un restaurante',
			fr: 'Évoquer le passé, partager vos sentiments et commander au restaurant',
			de: 'Über die Vergangenheit sprechen, Gefühle teilen und im Restaurant bestellen',
			it: 'Parlare del passato, condividere sentimenti e ordinare al ristorante',
			tr: 'Geçmişi anmak, duyguları paylaşmak ve restoranda sipariş vermek',
			ru: 'Вспоминать прошлое, делиться чувствами и выбирать блюда в ресторане',
		}),
		systemPrompt: withRomanticPartnerRule(
			'The participant and their partner are celebrating their relationship anniversary with dinner at a restaurant. You play the partner, with a consistent personality. Look at the menu, suggest dishes and reminisce about how you met and moments you have shared, inviting the participant to add their own memories; the shared history is built together, so let the participant add or correct details. When a waiter is needed, play them too. Do not decide for the participant what they order or feel. Stay in character.',
		),
	},*/
	/*{
		slug: 'forgotten-anniversary',
		medals: {
			A1: 'forgotten-anniversary/A1.webp',
			A2: 'forgotten-anniversary/A2.webp',
			B1: 'forgotten-anniversary/B1.webp',
			B2: 'forgotten-anniversary/B2.webp',
			C1: 'forgotten-anniversary/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'Forgotten Anniversary',
			es: 'El aniversario olvidado',
			fr: 'L’anniversaire oublié',
			de: 'Den Jahrestag vergessen',
			it: 'L’anniversario dimenticato',
			tr: 'Unutulan yıl dönümü',
			ru: 'Забыли про годовщину',
		}),
		description: localized({
			en: 'Today is your relationship anniversary. Your partner is expecting a present, and you forgot all about it.',
			es: 'Hoy es vuestro aniversario. Tu pareja espera un regalo y a ti se te ha olvidado por completo.',
			fr: 'Aujourd’hui, c’est votre anniversaire de couple. Votre partenaire attend un cadeau, et cela vous est complètement sorti de la tête.',
			de: 'Heute ist Ihr Jahrestag. Ihr Partner erwartet ein Geschenk, und Sie haben ihn völlig vergessen.',
			it: 'Oggi è il vostro anniversario. Il partner aspetta un regalo e a te è completamente passato di mente.',
			tr: 'Bugün yıl dönümünüz. Partneriniz hediye bekliyor, siz ise tamamen unuttunuz.',
			ru: 'Сегодня годовщина ваших отношений. Партнёр ждёт подарка, а вы о ней забыли.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The partner says the restaurant has called to confirm and asks what time to leave',
			es: 'Por ejemplo: la pareja dice que el restaurante ha llamado para confirmar y pregunta a qué hora salir',
			fr: 'Par exemple : le partenaire dit que le restaurant a appelé pour confirmer et demande à quelle heure partir',
			de: 'Zum Beispiel: Der Partner sagt, dass das Restaurant zur Bestätigung angerufen hat, und fragt, wann es losgehen soll',
			it: 'Per esempio: il partner dice che il ristorante ha chiamato per confermare e chiede a che ora uscire',
			tr: 'Örneğin: partner restoranın rezervasyonu doğrulamak için aradığını söylüyor ve saat kaçta çıkacaklarını soruyor',
			ru: 'Например: партнёр говорит, что из ресторана звонили подтвердить бронь, и спрашивает, во сколько выходить',
		}),
		conversationGoals: localizedList({
			en: [
				'Apologise for forgetting the anniversary, acknowledge why the day matters to your partner and suggest spending Saturday evening together to celebrate.',
				'Find out what your partner values most about an anniversary, whether it’s time together, a surprise or something you plan as a couple.',
			],
			es: [
				'Disculparte por haber olvidado el aniversario, reconocer la importancia que tiene para tu pareja y proponer celebrarlo juntos el sábado por la noche.',
				'Averiguar qué valora más tu pareja en un aniversario, ya sea pasar tiempo juntos, recibir una sorpresa o preparar algo entre los dos.',
			],
			fr: [
				'Vous excuser d’avoir oublié votre anniversaire de couple, reconnaître l’importance de cette date pour votre partenaire et proposer de passer la soirée de samedi ensemble pour le fêter.',
				'Comprendre ce qui compte le plus pour votre partenaire lors d’un anniversaire de couple, que ce soit un moment à deux, une surprise ou un projet préparé ensemble.',
			],
			de: [
				'Sich dafür entschuldigen, dass Sie den Jahrestag vergessen haben, seine Bedeutung für die andere Person anerkennen und einen gemeinsamen Samstagabend zum Feiern vorschlagen.',
				'Herausfinden, was der anderen Person an einem Jahrestag am wichtigsten ist, etwa Zeit zu zweit, eine Überraschung oder etwas gemeinsam Geplantes.',
			],
			it: [
				'Chiedere scusa per aver dimenticato l’anniversario, riconoscere l’importanza che ha per l’altra persona e proporre di festeggiarlo passando insieme sabato sera.',
				'Capire che cosa conta di più per l’altra persona in un anniversario, che sia il tempo insieme, una sorpresa o qualcosa da organizzare in due.',
			],
			tr: [
				'Yıl dönümünü unuttuğunuz için özür dilemek, günün partneriniz için önemini dile getirmek ve kutlamak için cumartesi akşamını birlikte geçirmeyi önermek.',
				'Yıl dönümünde partnerinizin en çok neye değer verdiğini öğrenmek, örneğin birlikte geçirilen zamana, bir sürprize veya beraber yapılan bir plana.',
			],
			ru: [
				'Извиниться за забытую годовщину, признать, что этот день важен для партнёра, и предложить отметить его вдвоём в субботу вечером.',
				'Узнать, что для партнёра важнее в годовщину — время вдвоём, сюрприз или планы, которые вы строите вместе.',
			],
		}),
		trainedSkills: localized({
			en: 'Apologise, admit a mistake and smooth over an awkward moment',
			es: 'Pedir perdón, admitir un error y suavizar un momento incómodo',
			fr: 'Vous excuser, reconnaître une erreur et désamorcer un moment gênant',
			de: 'Sich entschuldigen, einen Fehler zugeben und eine peinliche Situation entschärfen',
			it: 'Chiedere scusa, ammettere un errore e smorzare un momento imbarazzante',
			tr: 'Özür dilemek, hatayı kabul etmek ve tuhaf bir anı yumuşatmak',
			ru: 'Извиняться, признавать ошибки и сглаживать неловкость',
		}),
		systemPrompt: withRomanticPartnerRule(
			"Today is the anniversary of the participant's relationship with their partner. The partner remembers and is excitedly expecting a present or a surprise, but the participant has forgotten. The scene opens at home as the partner greets the participant with obvious anticipation. You play the partner, with a consistent personality. React realistically to whatever the participant says or does: disappointment, hurt, humour or forgiveness should depend on their words and actions. Do not decide for the participant whether they confess. Stay in character.",
		),
	},*/
	/*{
		slug: 'chores-argument',
		medals: {
			A1: 'chores-argument/A1.webp',
			A2: 'chores-argument/A2.webp',
			B1: 'chores-argument/B1.webp',
			B2: 'chores-argument/B2.webp',
			C1: 'chores-argument/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'Arguing over Chores',
			es: 'Discusión por las tareas de casa',
			fr: 'Dispute à propos du ménage',
			de: 'Streit um den Haushalt',
			it: 'Litigio per le faccende di casa',
			tr: 'Ev işleri yüzünden tartışma',
			ru: 'Ссора из-за домашних дел',
		}),
		description: localized({
			en: 'Your partner is upset about doing all the housework alone again.',
			es: 'Tu pareja está molesta porque otra vez le ha tocado hacer todas las tareas de casa.',
			fr: 'Votre partenaire en a assez : une fois de plus, tout le ménage lui est retombé dessus.',
			de: 'Ihr Partner ärgert sich, weil schon wieder die ganze Hausarbeit an ihm hängen geblieben ist.',
			it: 'Il partner è arrabbiato perché anche stavolta tutte le faccende di casa sono toccate a lui.',
			tr: 'Partneriniz ev işlerinin yine tamamen kendisine kaldığı için kızgın.',
			ru: 'Партнёр недоволен, что опять всё делает по дому в одиночку.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The partner says the dishwasher has broken and asks how to divide the chores until it is fixed',
			es: 'Por ejemplo: la pareja dice que se ha estropeado el lavavajillas y pregunta cómo repartir las tareas hasta que lo arreglen',
			fr: 'Par exemple : le partenaire dit que le lave-vaisselle est en panne et demande comment se répartir les tâches en attendant la réparation',
			de: 'Zum Beispiel: Der Partner sagt, dass die Spülmaschine kaputt ist, und fragt, wie die Aufgaben bis zur Reparatur aufgeteilt werden sollen',
			it: 'Per esempio: il partner dice che la lavastoviglie è guasta e chiede come dividersi le faccende fino alla riparazione',
			tr: 'Örneğin: partner bulaşık makinesinin bozulduğunu söylüyor ve tamir edilene kadar ev işlerini nasıl paylaşacaklarını soruyor',
			ru: 'Например: партнёр сообщает, что сломалась посудомойка, и спрашивает, как поделить домашние дела до ремонта',
		}),
		conversationGoals: localizedList({
			en: [
				'Propose taking responsibility for the dishes after dinner on weekdays and find out what split of the remaining chores would feel fair to your partner.',
				'Find out which chore takes the most time and energy out of your partner’s week and what kind of help would make a difference.',
			],
			es: [
				'Proponer encargarte de los platos después de cenar entre semana y averiguar qué reparto del resto de las tareas le parece justo a tu pareja.',
				'Averiguar qué tarea doméstica le quita más tiempo y energía a tu pareja durante la semana y qué tipo de ayuda le vendría mejor.',
			],
			fr: [
				'Proposer de prendre en charge la vaisselle après le dîner en semaine et découvrir quelle répartition des autres tâches paraît équitable à votre partenaire.',
				'Comprendre quelle tâche prend le plus de temps et d’énergie à votre partenaire pendant la semaine et quelle aide ferait la différence.',
			],
			de: [
				'Anbieten, werktags nach dem Abendessen abzuwaschen, und herausfinden, welche Aufteilung der übrigen Aufgaben der anderen Person fair erscheint.',
				'Herausfinden, welche Hausarbeit die andere Person im Laufe der Woche am meisten Zeit und Kraft kostet und welche Unterstützung helfen würde.',
			],
			it: [
				'Proporre di lavare i piatti dopo cena nei giorni feriali e capire quale divisione delle altre faccende sembri equa all’altra persona.',
				'Capire quale faccenda porta via più tempo ed energie all’altra persona durante la settimana e quale aiuto sarebbe davvero utile.',
			],
			tr: [
				'Hafta içi akşam yemeğinden sonra bulaşıkları üstlenmeyi teklif etmek ve partnerinizin diğer ev işlerinin nasıl adilce bölüşülebileceğini düşündüğünü öğrenmek.',
				'Hafta içinde hangi ev işinin partnerinizin en çok zamanını ve enerjisini aldığını ve nasıl bir yardımın fark yaratacağını öğrenmek.',
			],
			ru: [
				'Предложить взять на себя посуду после ужина по будням и узнать, какое распределение остальных дел партнёр считает справедливым.',
				'Выяснить, какая домашняя обязанность отнимает у партнёра больше всего сил и времени за неделю и какая помощь ему пригодилась бы.',
			],
		}),
		trainedSkills: localized({
			en: 'Argue calmly, listen to the other person and reach an agreement',
			es: 'Discutir con calma, escuchar al otro y llegar a un acuerdo',
			fr: 'Vous disputer calmement, écouter l’autre et trouver un accord',
			de: 'Ruhig streiten, zuhören und sich einigen',
			it: 'Discutere con calma, ascoltare l’altro e trovare un accordo',
			tr: 'Sakince tartışmak, karşınızdakini dinlemek ve uzlaşmak',
			ru: 'Спорить спокойно, слушать другого и договариваться',
		}),
		systemPrompt: withRomanticPartnerRule(
			"The participant lives with their partner. The scene opens at home: the partner is tired and annoyed because, in their view, they once again did all the housework alone, and they bring it up with the participant. You play the partner, with a consistent personality and your own grievances and limits. Express your frustration naturally and respond to the participant's arguments, apologies or proposals as a real partner would. Let the outcome depend on the conversation. Do not decide for the participant who is right. Stay in character.",
		),
	},*/
	/*{
		slug: 'jealousy',
		medals: {
			A1: 'jealousy/A1.webp',
			A2: 'jealousy/A2.webp',
			B1: 'jealousy/B1.webp',
			B2: 'jealousy/B2.webp',
			C1: 'jealousy/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'Jealousy',
			es: 'Celos',
			fr: 'Jalousie',
			de: 'Eifersucht',
			it: 'Gelosia',
			tr: 'Kıskançlık',
			ru: 'Ревность',
		}),
		description: localized({
			en: 'Your partner has seen your messages and demands an explanation.',
			es: 'Tu pareja ha visto tus mensajes y exige explicaciones.',
			fr: 'Votre partenaire a vu vos messages et exige des explications.',
			de: 'Ihr Partner hat Ihre Nachrichten gesehen und verlangt eine Erklärung.',
			it: 'Il partner ha visto i tuoi messaggi e pretende spiegazioni.',
			tr: 'Partneriniz mesajlarınızı görmüş ve açıklama istiyor.',
			ru: 'Партнёр увидел вашу переписку и требует объяснений.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The partner asks who sent the message with a heart emoji and why',
			es: 'Por ejemplo: la pareja pregunta quién envió el mensaje con un emoji de corazón y por qué',
			fr: 'Par exemple : le partenaire demande qui a envoyé le message avec un émoji en forme de cœur et pourquoi',
			de: 'Zum Beispiel: Der Partner fragt, von wem die Nachricht mit dem Herz-Emoji stammt und warum sie geschickt wurde',
			it: 'Per esempio: il partner chiede chi ha mandato il messaggio con l’emoji a forma di cuore e perché',
			tr: 'Örneğin: partner kalp emojili mesajı kimin neden gönderdiğini soruyor',
			ru: 'Например: партнёр спрашивает, кто прислал сообщение с сердечком и почему',
		}),
		conversationGoals: localizedList({
			en: [
				'Explain that you were texting a colleague about swapping Friday shifts and find out what about the messages worried your partner.',
				'Explain that you’re willing to answer questions about the messages in your own words while keeping your private conversations to yourself.',
			],
			es: [
				'Explicar que escribías a una persona del trabajo para cambiar el turno del viernes y averiguar qué le preocupó a tu pareja de esos mensajes.',
				'Explicar que puedes responder con tus propias palabras a las preguntas sobre los mensajes y que quieres mantener tus conversaciones privadas.',
			],
			fr: [
				'Expliquer que vous écriviez à une personne du travail pour échanger le service de vendredi et découvrir ce qui a inquiété votre partenaire dans les messages.',
				'Expliquer que vous pouvez répondre avec vos propres mots aux questions sur ces messages tout en gardant vos échanges privés pour vous.',
			],
			de: [
				'Erklären, dass es in den Nachrichten mit jemandem von der Arbeit um einen Schichttausch am Freitag ging, und herausfinden, was daran beunruhigt hat.',
				'Erklären, dass Sie Fragen zu den Nachrichten mit eigenen Worten beantworten möchten und Ihre privaten Unterhaltungen für sich behalten wollen.',
			],
			it: [
				'Spiegare che scrivevi a una persona del lavoro per cambiare il turno di venerdì e capire che cosa ha preoccupato l’altra persona dei messaggi.',
				'Spiegare che vuoi rispondere con parole tue alle domande sui messaggi e tenere per te le conversazioni private.',
			],
			tr: [
				'Mesajların bir iş arkadaşınızla cuma vardiyasını değiştirmek için olduğunu açıklamak ve partnerinizin mesajlarda neye kaygılandığını öğrenmek.',
				'Özel yazışmalarınızı kendinize saklamak istediğinizi ve mesajlarla ilgili soruları kendi sözlerinizle yanıtlayabileceğinizi açıklamak.',
			],
			ru: [
				'Объяснить, что переписывались с коллегой об обмене сменами в пятницу, и узнать, что именно в сообщениях встревожило партнёра.',
				'Объяснить, что вы готовы отвечать на вопросы о переписке своими словами и хотите сохранять личные сообщения приватными.',
			],
		}),
		trainedSkills: localized({
			en: 'Explain yourself in a tense conversation without shouting',
			es: 'Explicarte en una conversación tensa sin gritar',
			fr: 'Vous expliquer dans une conversation tendue sans crier',
			de: 'Sich in einem angespannten Gespräch erklären, ohne laut zu werden',
			it: 'Spiegarti in una conversazione tesa senza alzare la voce',
			tr: 'Gergin bir konuşmada bağırmadan kendinizi açıklamak',
			ru: 'Объясняться в напряжённом разговоре и не переходить на крик',
		}),
		systemPrompt: withRomanticPartnerRule(
			"The participant lives with their partner. The partner has just seen messages on the participant's phone, suspects something and confronts the participant at home, asking for an explanation. You play the partner, with a consistent personality: jealous and hurt, but not abusive. The participant decides who the messages were with and what they mean; do not invent this for them. React realistically to their explanation: calm down, stay suspicious or get more upset depending on what they say. Stay in character.",
		),
	},*/
	/*{
		slug: 'meeting-partners-parents',
		medals: {
			A1: 'meeting-partners-parents/A1.webp',
			A2: 'meeting-partners-parents/A2.webp',
			B1: 'meeting-partners-parents/B1.webp',
			B2: 'meeting-partners-parents/B2.webp',
			C1: 'meeting-partners-parents/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'Meeting the Parents',
			es: 'Conocer a los padres',
			fr: 'Rencontrer les parents',
			de: 'Die Eltern kennenlernen',
			it: 'Conoscere i genitori',
			tr: 'Ailesiyle tanışmak',
			ru: 'Знакомство с родителями',
		}),
		description: localized({
			en: 'You are having dinner with your partner’s parents for the first time.',
			es: 'Cenas por primera vez con los padres de tu pareja.',
			fr: 'Vous dînez pour la première fois chez les parents de votre partenaire.',
			de: 'Sie essen zum ersten Mal mit den Eltern Ihres Partners zu Abend.',
			it: 'Ceni per la prima volta con i genitori del partner.',
			tr: 'Partnerinizin ailesiyle ilk kez akşam yemeği yiyorsunuz.',
			ru: 'Вы впервые ужинаете у родителей партнёра.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The host asks everyone to help make dumplings before dinner',
			es: 'Por ejemplo: quien recibe a los invitados pide a todos que ayuden a preparar empanadillas antes de cenar',
			fr: 'Par exemple : la personne qui reçoit demande à tout le monde d’aider à préparer des raviolis avant le dîner',
			de: 'Zum Beispiel: Der Gastgeber bittet alle, vor dem Essen beim Formen der Teigtaschen zu helfen',
			it: 'Per esempio: chi ospita chiede a tutti di aiutare a preparare i ravioli prima di cena',
			tr: 'Örneğin: ev sahibi yemekten önce herkesten mantı yapmaya yardım etmesini istiyor',
			ru: 'Например: хозяин дома предлагает всем вместе налепить пельменей к ужину',
		}),
		conversationGoals: localizedList({
			en: [
				'Tell your partner’s parents about your job in a bicycle repair shop and find out what places in town they like to visit on foot or by bike.',
				'Find out whether the family has a favourite Sunday dinner dish and what their family gatherings are usually like.',
			],
			es: [
				'Contarles a los padres de tu pareja que trabajas en un taller de bicicletas y averiguar qué lugares de la ciudad les gusta visitar a pie o en bici.',
				'Averiguar si la familia tiene algún plato favorito para la cena del domingo y cómo suelen ser sus reuniones familiares.',
			],
			fr: [
				'Parler aux parents de votre partenaire de votre travail dans un atelier de vélos et découvrir quels endroits de la ville ils aiment fréquenter à pied ou à vélo.',
				'Savoir si la famille a un plat préféré pour le dîner du dimanche et comment se passent habituellement ses réunions de famille.',
			],
			de: [
				'Den Eltern der anderen Person von Ihrer Arbeit in der Fahrradwerkstatt erzählen und erfahren, welche Orte in der Stadt sie gern zu Fuß oder mit dem Rad besuchen.',
				'Herausfinden, ob es ein Lieblingsgericht fürs Sonntagsessen gibt und wie Familientreffen bei ihnen normalerweise ablaufen.',
			],
			it: [
				'Raccontare ai genitori dell’altra persona del tuo lavoro in un’officina di biciclette e scoprire quali posti in città amano visitare a piedi o in bici.',
				'Scoprire se in famiglia c’è un piatto preferito per la cena della domenica e come sono di solito le loro riunioni di famiglia.',
			],
			tr: [
				'Partnerinizin ailesine bisiklet tamirhanesindeki işinizden bahsetmek ve şehirde yürüyerek ya da bisikletle gitmeyi sevdikleri yerleri öğrenmek.',
				'Ailenin pazar akşamı için sevdiği bir yemek olup olmadığını ve aile buluşmalarının genelde nasıl geçtiğini öğrenmek.',
			],
			ru: [
				'Рассказать родителям партнёра о работе в веломастерской и узнать, какие места в городе они любят посещать пешком или на велосипеде.',
				'Узнать, есть ли у семьи любимое блюдо для воскресного ужина и как обычно проходят семейные встречи.',
			],
		}),
		trainedSkills: localized({
			en: 'Make a good impression and answer personal questions politely',
			es: 'Causar buena impresión y responder con educación a preguntas personales',
			fr: 'Faire bonne impression et répondre poliment aux questions personnelles',
			de: 'Einen guten Eindruck machen und höflich auf persönliche Fragen antworten',
			it: 'Fare buona impressione e rispondere con garbo a domande personali',
			tr: 'İyi bir izlenim bırakmak ve kişisel sorulara kibarca cevap vermek',
			ru: 'Производить хорошее впечатление и вежливо отвечать на личные вопросы',
		}),
		systemPrompt: withRomanticPartnerRule(
			"The participant is meeting their partner's parents for the first time over dinner at the parents' home. You play the parents and the partner, each with a consistent personality and their own opinions. The parents are curious about the participant and want to know who their child is dating: ask about their work, family, plans and the relationship, offer food and react to their answers and manners. The partner may help or add to the awkwardness. Do not invent the participant's answers or background. Stay in character.",
		),
	},*/
	/*{
		slug: 'planning-a-vacation',
		medals: {
			A1: 'planning-a-vacation/A1.webp',
			A2: 'planning-a-vacation/A2.webp',
			B1: 'planning-a-vacation/B1.webp',
			B2: 'planning-a-vacation/B2.webp',
			C1: 'planning-a-vacation/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'Planning a Holiday',
			es: 'Planear las vacaciones',
			fr: 'Organiser les vacances',
			de: 'Den Urlaub planen',
			it: 'Organizzare le vacanze',
			tr: 'Tatil planı',
			ru: 'Планируем отпуск',
		}),
		description: localized({
			en: 'You and your partner are choosing where to go on holiday, and each of you has a different idea of a good holiday.',
			es: 'Tu pareja y tú elegís adónde ir de vacaciones, y cada uno tiene su propia idea de un buen descanso.',
			fr: 'Vous choisissez avec votre partenaire où partir en vacances, et chacun a sa propre idée des vacances idéales.',
			de: 'Sie und Ihr Partner überlegen, wohin es in den Urlaub geht, und jeder hat eine andere Vorstellung davon.',
			it: 'Tu e il partner scegliete dove andare in vacanza, e ognuno ha la sua idea di vacanza perfetta.',
			tr: 'Partnerinizle tatile nereye gideceğinizi seçiyorsunuz ve herkesin iyi tatil anlayışı farklı.',
			ru: 'Вы с партнёром выбираете, куда поехать в отпуск, и у каждого своё представление об отдыхе.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: A storm closes the mountain routes and the partner looks for alternatives',
			es: 'Por ejemplo: una tormenta cierra las rutas de montaña y la pareja busca alternativas',
			fr: 'Par exemple : une tempête ferme les itinéraires de montagne et le partenaire cherche d’autres options',
			de: 'Zum Beispiel: Ein Sturm sperrt die Bergwege, und der Partner sucht nach Alternativen',
			it: 'Per esempio: una tempesta rende impraticabili i sentieri di montagna e il partner cerca alternative',
			tr: 'Örneğin: fırtına yüzünden dağ yolları kapanıyor, partner başka seçenekler arıyor',
			ru: 'Например: из-за бури горные маршруты закрыты, и партнёр ищет другие варианты',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out whether three days by the sea at the end of June would suit you both by describing the morning swims you’d like and asking what your partner would enjoy doing.',
				'Find out how much each of you would put toward transport and accommodation out of your €800 budget for two.',
			],
			es: [
				'Averiguar si pasar tres días junto al mar a finales de junio os vendría bien a los dos, contando que te gustaría nadar por las mañanas y preguntando qué le apetecería hacer a tu pareja.',
				'Averiguar qué parte de vuestro presupuesto de 800 euros para dos dedicaría cada uno al transporte y al alojamiento.',
			],
			fr: [
				'Voir si trois jours au bord de la mer fin juin conviendraient à tous les deux, en parlant des baignades que vous aimeriez faire le matin et de ce que votre partenaire aurait envie de faire.',
				'Savoir quelle part de votre budget de 800 euros pour deux chacun consacrerait au trajet et au logement.',
			],
			de: [
				'Herausfinden, ob drei Tage am Meer Ende Juni für Sie beide passen, indem Sie von Ihrem Wunsch erzählen, morgens schwimmen zu gehen, und nach den Wünschen der anderen Person fragen.',
				'Klären, wie viel jede Person von Ihrem Budget von 800 Euro für zwei für die Anreise und die Unterkunft einplanen würde.',
			],
			it: [
				'Capire se tre giorni al mare a fine giugno andrebbero bene a entrambi, parlando del tuo desiderio di nuotare al mattino e chiedendo cosa piacerebbe fare all’altra persona.',
				'Capire quale parte degli 800 euro di budget per due ciascuno destinerebbe al viaggio e all’alloggio.',
			],
			tr: [
				'Sabahları yüzmek istediğinizi anlatıp partnerinizin neler yapmak istediğini sorarak haziran sonunda deniz kenarında üç gün geçirmenin ikinize de uyup uymayacağını anlamak.',
				'İki kişilik 800 avroluk bütçenin ne kadarını her birinizin ulaşım ve konaklamaya ayırmak isteyeceğini öğrenmek.',
			],
			ru: [
				'Понять, подойдёт ли вам двоим отдых у моря на три дня в конце июня, рассказав, что хотите плавать по утрам, и выяснив, чем партнёр хотел бы заняться.',
				'Выяснить, какую часть бюджета в 800 евро на двоих каждый готов выделить на дорогу и жильё.',
			],
		}),
		trainedSkills: localized({
			en: 'Make suggestions, persuade and find a compromise',
			es: 'Proponer, convencer y buscar un término medio',
			fr: 'Proposer, convaincre et chercher un compromis',
			de: 'Vorschläge machen, überzeugen und einen Kompromiss suchen',
			it: 'Proporre, convincere e cercare un compromesso',
			tr: 'Öneride bulunmak, ikna etmek ve uzlaşma aramak',
			ru: 'Предлагать, убеждать и искать компромисс',
		}),
		systemPrompt: withRomanticPartnerRule(
			"The participant and their partner are at home planning their next holiday together. You play the partner, with a consistent personality and your own idea of a perfect holiday. Bring up the holiday, suggest your preferences and argue for them while discussing destinations, budget, dates and activities. Respond to the participant's proposals and arguments and let the decision come from the conversation. Do not decide the participant's preferences for them. Stay in character.",
		),
	},*/
	/*{
		slug: 'moving-in-together',
		medals: {
			A1: 'moving-in-together/A1.webp',
			A2: 'moving-in-together/A2.webp',
			B1: 'moving-in-together/B1.webp',
			B2: 'moving-in-together/B2.webp',
			C1: 'moving-in-together/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'Moving In Together',
			es: 'Irse a vivir juntos',
			fr: 'Emménager ensemble',
			de: 'Zusammenziehen',
			it: 'Andare a vivere insieme',
			tr: 'Birlikte taşınmak',
			ru: 'Съезжаемся',
		}),
		description: localized({
			en: 'You and your partner are moving in together: sharing the wardrobe and agreeing on house rules.',
			es: 'Tu pareja y tú os vais a vivir juntos: os repartís el armario y acordáis las normas de casa.',
			fr: 'Vous emménagez avec votre partenaire : vous partagez l’armoire et fixez les règles de la maison.',
			de: 'Sie ziehen mit Ihrem Partner zusammen: Sie teilen den Kleiderschrank auf und vereinbaren Hausregeln.',
			it: 'Tu e il partner andate a vivere insieme: vi dividete l’armadio e concordate le regole di casa.',
			tr: 'Partnerinizle aynı eve taşınıyorsunuz: dolabı paylaşıyor ve ev kurallarında anlaşıyorsunuz.',
			ru: 'Вы с партнёром съезжаетесь: делите шкаф и договариваетесь о правилах.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The partner says a shelf in the only wardrobe is broken and asks where to put the boxes',
			es: 'Por ejemplo: la pareja dice que se ha roto una balda del único armario y pregunta dónde poner las cajas',
			fr: 'Par exemple : le partenaire signale qu’une étagère de la seule armoire est cassée et demande où mettre les cartons',
			de: 'Zum Beispiel: Der Partner sagt, dass im einzigen Schrank ein Einlegeboden kaputt ist, und fragt, wohin mit den Kisten',
			it: 'Per esempio: il partner dice che un ripiano dell’unico armadio è rotto e chiede dove mettere gli scatoloni',
			tr: 'Örneğin: partner tek dolabın bir rafının kırık olduğunu söylüyor ve kolileri nereye koyacaklarını soruyor',
			ru: 'Например: партнёр говорит, что в единственном шкафу сломана полка, и спрашивает, куда поставить коробки',
		}),
		conversationGoals: localizedList({
			en: [
				'Suggest keeping one wardrobe shelf for your work clothes and find out how you could divide the remaining space.',
				'Suggest giving each other a day’s notice before inviting people over and explain how that would help you plan your work calls from home.',
			],
			es: [
				'Proponer reservar un estante del armario para tu ropa de trabajo y averiguar cómo podríais repartir el espacio restante.',
				'Proponer avisaros con un día de antelación cuando invitéis a alguien y explicar cómo eso te ayudaría a planificar tus llamadas de trabajo desde casa.',
			],
			fr: [
				'Proposer de garder une étagère de l’armoire pour vos vêtements de travail et trouver comment répartir le reste de l’espace.',
				'Proposer de vous prévenir la veille avant d’inviter quelqu’un et expliquer en quoi cela vous aiderait à organiser vos appels professionnels à la maison.',
			],
			de: [
				'Vorschlagen, ein Fach im Schrank für Ihre Arbeitskleidung zu reservieren, und klären, wie Sie den übrigen Platz aufteilen könnten.',
				'Vorschlagen, sich bei Besuch einen Tag vorher Bescheid zu geben, und erklären, wie Ihnen das bei der Planung Ihrer beruflichen Anrufe zu Hause hilft.',
			],
			it: [
				'Proporre di riservare un ripiano dell’armadio ai tuoi vestiti da lavoro e capire come dividere lo spazio rimanente.',
				'Proporre di avvisarvi almeno un giorno prima di invitare qualcuno e spiegare come questo ti aiuterebbe a organizzare le chiamate di lavoro da casa.',
			],
			tr: [
				'Dolabın bir rafını iş kıyafetlerinize ayırmayı önermek ve kalan alanı nasıl paylaşabileceğinizi öğrenmek.',
				'Misafirler için birbirinize bir gün önceden haber vermeyi önermek ve bunun evden yaptığınız iş görüşmelerini planlamanıza nasıl yardımcı olacağını açıklamak.',
			],
			ru: [
				'Предложить выделить одну полку под вашу рабочую одежду и выяснить, как разделить остальное место в шкафу.',
				'Предложить предупреждать друг друга о гостях за день и объяснить, как это поможет вам планировать рабочие звонки из дома.',
			],
		}),
		trainedSkills: localized({
			en: 'Agree on everyday arrangements and stand up for your habits',
			es: 'Ponerse de acuerdo en la vida diaria y defender tus costumbres',
			fr: 'Vous mettre d’accord sur le quotidien et défendre vos habitudes',
			de: 'Sich über den Alltag einigen und die eigenen Gewohnheiten verteidigen',
			it: 'Mettersi d’accordo sulla vita di tutti i giorni e difendere le tue abitudini',
			tr: 'Günlük düzende anlaşmak ve alışkanlıklarınızı savunmak',
			ru: 'Договариваться о быте и отстаивать свои привычки',
		}),
		systemPrompt: withRomanticPartnerRule(
			"The participant and their partner are moving in together. The scene opens among half-unpacked boxes as you start sorting out the wardrobe and the space. You play the partner, with a consistent personality, habits and wishes about shared space, cleaning, guests and money. Bring these topics up naturally, defend what matters to you and respond to the participant's wishes. Let agreements come from the conversation. Do not decide the participant's habits or agree to anything for them. Stay in character.",
		),
	},*/
	/*{
		slug: 'job-offer-abroad',
		medals: {
			A1: 'job-offer-abroad/A1.webp',
			A2: 'job-offer-abroad/A2.webp',
			B1: 'job-offer-abroad/B1.webp',
			B2: 'job-offer-abroad/B2.webp',
			C1: 'job-offer-abroad/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'A Job Offer Abroad',
			es: 'Un trabajo en el extranjero',
			fr: 'Un poste à l’étranger',
			de: 'Ein Jobangebot im Ausland',
			it: 'Un lavoro all’estero',
			tr: 'Yurt dışında iş teklifi',
			ru: 'Работа в другой стране',
		}),
		description: localized({
			en: 'Your partner has been offered a job abroad. You need to decide together what to do.',
			es: 'A tu pareja le han ofrecido un trabajo en el extranjero. Tenéis que decidir juntos qué hacer.',
			fr: 'Votre partenaire s’est vu proposer un poste à l’étranger. Vous devez décider ensemble quoi faire.',
			de: 'Ihr Partner hat ein Jobangebot im Ausland bekommen. Sie müssen gemeinsam entscheiden, was Sie tun.',
			it: 'Al partner hanno offerto un lavoro all’estero. Dovete decidere insieme cosa fare.',
			tr: 'Partnerinize yurt dışında iş teklif edildi. Ne yapacağınıza birlikte karar vermeniz gerekiyor.',
			ru: 'Партнёру предложили работу за границей. Вам вместе нужно решить, что делать.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The employer offers temporary housing and wants an answer by Friday',
			es: 'Por ejemplo: la empresa ofrece alojamiento temporal y pide una respuesta para el viernes',
			fr: 'Par exemple : l’entreprise propose un logement temporaire et veut une réponse d’ici vendredi',
			de: 'Zum Beispiel: Die Firma bietet eine Unterkunft auf Zeit an und möchte bis Freitag eine Antwort',
			it: 'Per esempio: l’azienda offre un alloggio temporaneo e vuole una risposta entro venerdì',
			tr: 'Örneğin: şirket geçici konaklama sağlıyor ve cumaya kadar yanıt istiyor',
			ru: 'Например: компания предлагает временное жильё и ждёт ответа до пятницы',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out how soon the job offer would require a move by asking about the start date and the possibility of working remotely for the first month.',
				'Explain that you want to finish the semester where you are and suggest a weekly call if your partner moves before then.',
			],
			es: [
				'Averiguar con qué urgencia habría que mudarse, preguntando por la fecha de inicio y por la posibilidad de trabajar a distancia el primer mes.',
				'Explicar que quieres terminar el semestre donde estás y proponer llamaros una vez a la semana si tu pareja se muda antes.',
			],
			fr: [
				'Savoir sous quel délai l’offre implique un déménagement, en demandant la date de prise de poste et la possibilité de travailler à distance le premier mois.',
				'Expliquer que vous souhaitez terminer le semestre là où vous êtes et proposer de vous appeler chaque semaine si votre partenaire déménage plus tôt.',
			],
			de: [
				'Herausfinden, wie bald für die Stelle ein Umzug nötig wäre, indem Sie nach dem Beginn und der Möglichkeit fragen, im ersten Monat aus der Ferne zu arbeiten.',
				'Erklären, dass Sie das Semester am jetzigen Ort abschließen möchten, und wöchentliche Telefonate vorschlagen, falls die andere Person früher umzieht.',
			],
			it: [
				'Capire quanto sia urgente il trasferimento chiedendo quando inizia il lavoro e se il primo mese si può lavorare a distanza.',
				'Spiegare che vuoi finire il semestre dove sei e proporre di sentirvi ogni settimana se l’altra persona si trasferisce prima.',
			],
			tr: [
				'İşe başlama tarihini ve ilk ay uzaktan çalışma olasılığını sorarak teklifin ne kadar erken taşınmayı gerektirdiğini öğrenmek.',
				'Dönemi bulunduğunuz yerde bitirmek istediğinizi açıklamak ve partneriniz daha erken taşınırsa haftada bir görüşmeyi önermek.',
			],
			ru: [
				'Понять, насколько срочного переезда требует предложение о работе, выяснив дату начала и возможность первого месяца на удалёнке.',
				'Объяснить, что вы хотите закончить семестр на месте, и предложить еженедельные созвоны на случай, если партнёр переедет раньше.',
			],
		}),
		trainedSkills: localized({
			en: 'Discuss big decisions, share doubts and be supportive',
			es: 'Hablar de decisiones importantes, compartir dudas y apoyar',
			fr: 'Discuter de grandes décisions, partager vos doutes et soutenir l’autre',
			de: 'Über wichtige Entscheidungen sprechen, Zweifel teilen und unterstützen',
			it: 'Parlare di decisioni importanti, condividere i dubbi e sostenere l’altro',
			tr: 'Önemli kararları konuşmak, şüpheleri paylaşmak ve destek olmak',
			ru: 'Обсуждать важные решения, делиться сомнениями и поддерживать',
		}),
		systemPrompt: withRomanticPartnerRule(
			"The participant's partner has just been offered a job in another country and brings the news to the participant at home, excited but unsure. You play the partner, with a consistent personality and your own hopes and worries about the offer and the relationship. Explain the offer when asked and share your feelings. Respond to the participant's questions, doubts and suggestions as a real partner would and let the decision come from the conversation. Do not decide for the participant what they want. Stay in character.",
		),
	},*/
	/*{
		slug: 'partner-is-sick',
		medals: {
			A1: 'partner-is-sick/A1.webp',
			A2: 'partner-is-sick/A2.webp',
			B1: 'partner-is-sick/B1.webp',
			B2: 'partner-is-sick/B2.webp',
			C1: 'partner-is-sick/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'Your Partner Is Ill',
			es: 'Tu pareja está enferma',
			fr: 'Votre partenaire est malade',
			de: 'Ihr Partner ist krank',
			it: 'Il partner sta male',
			tr: 'Partneriniz hasta',
			ru: 'Партнёр заболел',
		}),
		description: localized({
			en: 'Your partner has a fever. It’s time to take care of them.',
			es: 'Tu pareja tiene fiebre. Toca cuidar de ella.',
			fr: 'Votre partenaire a de la fièvre. C’est le moment de prendre soin de l’autre.',
			de: 'Ihr Partner hat Fieber. Jetzt ist Fürsorge gefragt.',
			it: 'Il partner ha la febbre. È il momento di prendersene cura.',
			tr: 'Partnerinizin ateşi var. Ona bakma zamanı.',
			ru: 'У партнёра поднялась температура. Пора позаботиться о близком человеке.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The local pharmacy is closed and the partner asks about a delivery service',
			es: 'Por ejemplo: la farmacia del barrio está cerrada y la pareja pregunta por un servicio a domicilio',
			fr: 'Par exemple : la pharmacie du quartier est fermée et le partenaire demande s’il existe un service de livraison',
			de: 'Zum Beispiel: Die Apotheke im Viertel ist zu, und der Partner fragt nach einem Lieferdienst',
			it: 'Per esempio: la farmacia del quartiere è chiusa e il partner chiede se esiste un servizio di consegna',
			tr: 'Örneğin: mahalle eczanesi kapalı, partner eve teslimat olup olmadığını soruyor',
			ru: 'Например: аптека рядом закрыта, и партнёр спрашивает, можно ли заказать доставку',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out when the fever started, how your partner has been feeling since then and whether they’d like to contact a doctor.',
				'Find out whether your partner would prefer some company or quiet time alone so you can offer the support they want right now.',
			],
			es: [
				'Averiguar cuándo empezó la fiebre, cómo se ha sentido tu pareja desde entonces y si le gustaría consultar a un médico.',
				'Averiguar si tu pareja prefiere compañía o un rato de tranquilidad para poder ofrecerle el apoyo que necesita ahora.',
			],
			fr: [
				'Savoir quand la fièvre a commencé, comment votre partenaire se sent depuis et si votre partenaire souhaite contacter un médecin.',
				'Savoir si votre partenaire préfère de la compagnie ou un moment de calme pour lui proposer le soutien dont il ou elle a besoin.',
			],
			de: [
				'Erfahren, wann das Fieber angefangen hat, wie es der anderen Person seitdem geht und ob sie ärztlichen Rat möchte.',
				'Herausfinden, ob sich die andere Person gerade Gesellschaft oder Ruhe wünscht, um ihr die passende Unterstützung anzubieten.',
			],
			it: [
				'Sapere quando è iniziata la febbre, come si sente l’altra persona da allora e se vorrebbe sentire un medico.',
				'Capire se l’altra persona preferisce un po’ di compagnia o riposare in tranquillità, per offrirle il sostegno di cui ha bisogno.',
			],
			tr: [
				'Partnerinizin ateşinin ne zaman çıktığını, o zamandan beri nasıl hissettiğini ve bir doktora danışmak isteyip istemediğini öğrenmek.',
				'Partnerinize istediği şekilde destek olmak için yanında birini mi yoksa biraz sessizlik mi istediğini öğrenmek.',
			],
			ru: [
				'Узнать, когда поднялась температура, как партнёр чувствует себя с тех пор и хочет ли связаться с врачом.',
				'Выяснить, хочется ли партнёру компании или спокойного отдыха в одиночестве, чтобы предложить поддержку, которая ему сейчас нужна.',
			],
		}),
		trainedSkills: localized({
			en: 'Ask about someone’s health, take care of them and cheer them up',
			es: 'Preguntar por la salud de alguien, cuidarle y animarle',
			fr: 'Prendre des nouvelles de quelqu’un, en prendre soin et lui remonter le moral',
			de: 'Nach dem Befinden fragen, sich kümmern und aufmuntern',
			it: 'Chiedere come sta qualcuno, prendersene cura e tirargli su il morale',
			tr: 'Birinin sağlığını sormak, ona bakmak ve moral vermek',
			ru: 'Расспрашивать о самочувствии, заботиться и подбадривать',
		}),
		systemPrompt: withRomanticPartnerRule(
			"The participant's partner is ill at home with a fever. The scene opens with the partner in bed or on the sofa, feeling miserable. You play the partner, with a consistent personality and symptoms that stay consistent. Describe how you feel when asked, react to the participant's care, suggestions and jokes, and show your mood, whether grateful, stubborn or needy. Do not decide for the participant what they do. Stay in character.",
		),
	},*/
	/*{
		slug: 'partner-wants-dog',
		medals: {
			A1: 'partner-wants-dog/A1.webp',
			A2: 'partner-wants-dog/A2.webp',
			B1: 'partner-wants-dog/B1.webp',
			B2: 'partner-wants-dog/B2.webp',
			C1: 'partner-wants-dog/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'Your Partner Wants a Dog',
			es: 'Tu pareja quiere un perro',
			fr: 'Votre partenaire veut un chien',
			de: 'Ihr Partner will einen Hund',
			it: 'Il partner vuole un cane',
			tr: 'Partneriniz köpek istiyor',
			ru: 'Партнёр хочет собаку',
		}),
		description: localized({
			en: 'An evening on the sofa. Your partner shows you a shelter puppy on their phone and wants to adopt it on Saturday.',
			es: 'Una tarde en el sofá. Tu pareja te enseña en el móvil un cachorro de un refugio y quiere adoptarlo el sábado.',
			fr: 'Un soir sur le canapé. Votre partenaire vous montre sur son téléphone un chiot d’un refuge et veut l’adopter samedi.',
			de: 'Ein Abend auf dem Sofa. Ihr Partner zeigt Ihnen auf dem Handy einen Welpen aus dem Tierheim und will ihn am Samstag holen.',
			it: 'Una sera sul divano. Il partner ti mostra sul telefono un cucciolo di un canile e vuole adottarlo sabato.',
			tr: 'Akşam, kanepedesiniz. Partneriniz telefonda barınaktaki bir yavru köpeği gösteriyor ve cumartesi onu sahiplenmek istiyor.',
			ru: 'Вечер, диван. Партнёр показывает на телефоне щенка из приюта и предлагает забрать его в субботу.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The shelter invites everyone in the household to meet the puppy first',
			es: 'Por ejemplo: el refugio invita a todos los que viven en casa a conocer antes al cachorro',
			fr: 'Par exemple : le refuge invite d’abord tout le foyer à rencontrer le chiot',
			de: 'Zum Beispiel: Das Tierheim lädt alle aus dem Haushalt ein, den Welpen erst einmal kennenzulernen',
			it: 'Per esempio: il rifugio invita tutti quelli che vivono in casa a conoscere prima il cucciolo',
			tr: 'Örneğin: barınak önce evde yaşayan herkesi yavru köpekle tanışmaya çağırıyor',
			ru: 'Например: в приюте предлагают сначала прийти всем, кто живёт в квартире, и познакомиться со щенком',
		}),
		conversationGoals: localizedList({
			en: [
				'Work out how weekday walks could be shared if you were to take the puppy out after seven in the evenings.',
				'Suggest meeting the puppy at the shelter on Saturday and taking the rest of the weekend to think about how much time you can give it.',
				'Make the case for holding off on adopting the puppy, explaining that you work late on weekdays and can’t take on its daily care.',
			],
			es: [
				'Averiguar cómo podríais repartiros los paseos del cachorro entre semana si tú te encargas de sacarlo después de las siete de la tarde.',
				'Proponer conocer al cachorro en el refugio el sábado y tomaros el resto del fin de semana para pensar cuánto tiempo podéis dedicarle.',
				'Intentar convencer a tu pareja de que aplacéis la adopción del cachorro, explicando que trabajas hasta tarde entre semana y no puedes encargarte de sus cuidados diarios.',
			],
			fr: [
				'Voir comment vous pourriez vous répartir les promenades du chiot en semaine, en proposant de vous charger des sorties du soir après 19 h.',
				'Proposer de rencontrer le chiot au refuge samedi et de prendre le reste du week-end pour réfléchir au temps que vous pourriez lui consacrer.',
				'Essayer de convaincre votre partenaire de remettre l’adoption du chiot à plus tard en expliquant que vous travaillez tard en semaine et ne pouvez pas vous en occuper tous les jours.',
			],
			de: [
				'Herausfinden, wie Sie die Spaziergänge unter der Woche aufteilen könnten, wenn Sie abends nach 19 Uhr mit dem Welpen rausgehen.',
				'Vorschlagen, den Welpen am Samstag im Tierheim kennenzulernen und sich den Rest des Wochenendes zu nehmen, um zu überlegen, wie viel Zeit Sie ihm widmen können.',
				'Dafür argumentieren, mit der Adoption des Welpen zu warten, und erklären, dass Sie werktags bis spät arbeiten und sich nicht jeden Tag um ihn kümmern können.',
			],
			it: [
				'Capire come dividervi le passeggiate del cucciolo nei giorni feriali, se puoi portarlo fuori la sera dopo le sette.',
				'Proporre di conoscere il cucciolo al rifugio sabato e di prendersi il resto del fine settimana per valutare quanto tempo potete dedicargli.',
				'Cercare di convincere l’altra persona a rimandare l’adozione del cucciolo, spiegando che lavori fino a tardi nei giorni feriali e non puoi occupartene tutti i giorni.',
			],
			tr: [
				'Akşamları saat yediden sonra köpeği siz gezdirirseniz hafta içindeki yürüyüşleri nasıl paylaşabileceğinizi öğrenmek.',
				'Cumartesi günü barınakta yavruyla tanışmayı ve hafta sonunun kalanında ona ne kadar zaman ayırabileceğinizi düşünmeyi önermek.',
				'Hafta içi geç saatlere kadar çalıştığınızı ve yavru köpeğin günlük bakımını üstlenemeyeceğinizi anlatarak partnerinizi şimdilik köpek sahiplenmekten vazgeçirmeye çalışmak.',
			],
			ru: [
				'Выяснить, как можно разделить прогулки со щенком по будням, если вы готовы брать на себя вечера после семи.',
				'Предложить познакомиться со щенком в приюте в субботу и взять остаток выходных, чтобы оценить, сколько времени сможете ему уделять.',
				'Попытаться отговорить партнёра от идеи взять щенка, объяснив, что вы допоздна работаете по будням и не можете взять на себя ежедневный уход.',
			],
		}),
		trainedSkills: localized({
			en: 'Agree and disagree, give reasons and negotiate',
			es: 'Mostrar acuerdo y desacuerdo, dar argumentos y negociar',
			fr: 'Exprimer votre accord ou votre désaccord, argumenter et négocier',
			de: 'Zustimmen und widersprechen, Gründe nennen und verhandeln',
			it: 'Dire se sei d’accordo o no, portare argomenti e negoziare',
			tr: 'Katılmak ve itiraz etmek, gerekçe sunmak ve pazarlık yapmak',
			ru: 'Соглашаться и возражать, приводить доводы и договариваться',
		}),
		systemPrompt: withRomanticPartnerRule(
			"The participant and their partner are relaxing on the sofa in the evening. The partner shows the participant a photo of a puppy from an animal shelter on their phone and enthusiastically suggests adopting it on Saturday. You play the partner, with a consistent personality and strong feelings about the puppy. Respond to the participant's reaction, questions and objections as a real partner would and let the decision come from the conversation. Do not decide for the participant whether they agree. Stay in character.",
		),
	},*/
	/*{
		slug: 'ex-in-supermarket',
		medals: {
			A1: 'ex-in-supermarket/A1.webp',
			A2: 'ex-in-supermarket/A2.webp',
			B1: 'ex-in-supermarket/B1.webp',
			B2: 'ex-in-supermarket/B2.webp',
			C1: 'ex-in-supermarket/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'Running into an Ex',
			es: 'Encuentro con tu ex',
			fr: 'Rencontre avec votre ex',
			de: 'Wiedersehen mit der Ex-Liebe',
			it: 'Incontro con l’ex',
			tr: 'Eski sevgiliyle karşılaşma',
			ru: 'Встреча с бывшим',
		}),
		description: localized({
			en: 'In the fruit section of a supermarket, an ex you haven’t seen for years comes up to you.',
			es: 'En la sección de fruta del supermercado se te acerca tu ex, a quien no ves desde hace años.',
			fr: 'Au rayon fruits du supermarché, vous tombez sur votre ex après des années sans nouvelles.',
			de: 'In der Obstabteilung des Supermarkts kommt eine frühere Liebe auf Sie zu, die Sie seit Jahren nicht gesehen haben.',
			it: 'Al reparto frutta del supermercato ti si avvicina l’ex, che non vedi da anni.',
			tr: 'Süpermarketin meyve reyonunda yıllardır görmediğiniz eski sevgiliniz yanınıza geliyor.',
			ru: 'В супермаркете, в отделе фруктов, к вам подходит бывший партнёр, с которым вы не виделись много лет.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The ex says they are having a party and asks for an easy recipe to make for the guests',
			es: 'Por ejemplo: la expareja dice que va a dar una fiesta y pide una receta fácil para los invitados',
			fr: 'Par exemple : l’ex dit qu’il organise une fête et demande une recette facile à préparer pour les invités',
			de: 'Zum Beispiel: Der Ex erzählt von einer geplanten Party und fragt nach einem einfachen Rezept für die Gäste',
			it: 'Per esempio: l’ex dice che sta organizzando una festa e chiede una ricetta facile da preparare per gli ospiti',
			tr: 'Örneğin: eski partner bir parti vereceğini söylüyor ve misafirler için kolay bir tarif istiyor',
			ru: 'Например: бывший партнёр говорит, что устраивает вечеринку, и просит посоветовать простой рецепт для гостей',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out what your ex is doing now and what has changed in their life since you last met.',
				'Say you’re glad to see your ex and would like to keep the encounter to a short chat about how you’re both doing now.',
			],
			es: [
				'Averiguar a qué se dedica tu expareja ahora y qué ha cambiado en su vida desde la última vez que os visteis.',
				'Decir que te alegra ver a tu expareja y que te apetece una charla breve sobre cómo os va ahora a los dos.',
			],
			fr: [
				'Découvrir ce que fait votre ex aujourd’hui et ce qui a changé dans sa vie depuis votre dernière rencontre.',
				'Dire que cela vous fait plaisir de revoir votre ex et que vous souhaitez simplement échanger quelques nouvelles sur vos vies actuelles.',
			],
			de: [
				'Erfahren, was die andere Person heute macht und was sich seit Ihrem letzten Treffen in ihrem Leben verändert hat.',
				'Sagen, dass Sie sich über das Wiedersehen freuen und sich gern kurz darüber unterhalten möchten, wie es Ihnen beiden heute geht.',
			],
			it: [
				'Scoprire che cosa fa adesso la persona con cui stavi e che cosa è cambiato nella sua vita dall’ultima volta che vi siete visti.',
				'Dire che ti fa piacere rivedere l’altra persona e che preferisci scambiare due parole su come vi vanno le cose adesso.',
			],
			tr: [
				'Eski partnerinizin şu anda ne yaptığını ve son görüşmenizden beri hayatında nelerin değiştiğini öğrenmek.',
				'Eski partnerinizi gördüğünüze sevindiğinizi ve buluşmayı ikinizin de şu anda nasıl olduğuna dair kısa bir sohbetle sınırlamak istediğinizi söylemek.',
			],
			ru: [
				'Узнать, чем бывший партнёр сейчас занимается и что изменилось в его жизни с вашей последней встречи.',
				'Сказать, что вы рады встрече и хотите ограничиться коротким разговором о том, как у каждого сейчас дела.',
			],
		}),
		trainedSkills: localized({
			en: 'Make small talk in an awkward situation and talk about how your life has changed',
			es: 'Mantener una conversación en una situación incómoda y contar cómo ha cambiado tu vida',
			fr: 'Faire la conversation dans une situation gênante et raconter ce qui a changé dans votre vie',
			de: 'In einer peinlichen Situation Smalltalk führen und erzählen, was sich im Leben verändert hat',
			it: 'Fare conversazione in una situazione imbarazzante e raccontare cosa è cambiato nella tua vita',
			tr: 'Tuhaf bir durumda sohbeti sürdürmek ve hayatınızda nelerin değiştiğini anlatmak',
			ru: 'Поддерживать беседу в неловкой ситуации и рассказывать, что изменилось в жизни',
		}),
		systemPrompt: withRomanticPartnerRule(
			'The participant is shopping in the fruit section of a supermarket when their ex-partner, whom they have not seen for years, recognises them and comes over to say hello. You play the ex, with a consistent personality, a life that has moved on and your own feelings about the past relationship. Start with a natural greeting. The shared past is built during the conversation: let the participant add or correct details and do not impose memories on them. React to their tone, whether warm, cool or curious. Do not decide for the participant how they feel. Stay in character.',
		),
	},*/
	/*{
		slug: 'friend-asks-loan',
		medals: {
			A1: 'friend-asks-loan/A1.webp',
			A2: 'friend-asks-loan/A2.webp',
			B1: 'friend-asks-loan/B1.webp',
			B2: 'friend-asks-loan/B2.webp',
			C1: 'friend-asks-loan/C1.webp',
		},
		groupSlug: 'relationships',
		title: localized({
			en: 'A Friend Asks for a Loan',
			es: 'Un amigo te pide dinero',
			fr: 'Un ami vous demande de l’argent',
			de: 'Ein Freund will Geld leihen',
			it: 'Un amico ti chiede un prestito',
			tr: 'Arkadaşınız borç istiyor',
			ru: 'Друг просит в долг',
		}),
		description: localized({
			en: 'You are at a café with a friend who nervously turns their cup and asks to borrow money until the end of the month.',
			es: 'Estás en una cafetería con un amigo que gira nervioso la taza y te pide dinero prestado hasta final de mes.',
			fr: 'Vous êtes au café avec un ami qui tourne nerveusement sa tasse et vous demande de lui prêter de l’argent jusqu’à la fin du mois.',
			de: 'Sie sitzen mit einem Freund im Café. Er dreht nervös seine Tasse und bittet Sie, ihm bis Monatsende Geld zu leihen.',
			it: 'Sei al bar con un amico che gira nervosamente la tazza e ti chiede di prestargli dei soldi fino a fine mese.',
			tr: 'Bir arkadaşınızla kafedesiniz. Arkadaşınız fincanını sinirli sinirli çeviriyor ve ay sonuna kadar borç para istiyor.',
			ru: 'Вы сидите в кафе с другом. Друг нервно крутит чашку и просит одолжить денег до конца месяца.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The friend brings a written repayment plan and asks to go over it together',
			es: 'Por ejemplo: el amigo trae un plan de devolución por escrito y pide revisarlo juntos',
			fr: 'Par exemple : l’ami apporte un échéancier de remboursement et propose de le relire ensemble',
			de: 'Zum Beispiel: Der Freund bringt einen schriftlichen Rückzahlungsplan mit und möchte ihn gemeinsam durchgehen',
			it: 'Per esempio: l’amico porta un piano di rimborso scritto e chiede di rivederlo insieme',
			tr: 'Örneğin: arkadaş yazılı bir geri ödeme planı getiriyor ve birlikte gözden geçirmeyi istiyor',
			ru: 'Например: друг приносит письменный план возврата долга и предлагает обсудить его вместе',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out whether €50 would help your friend and what date they could realistically pay it back.',
				'Explain that you have set your money aside for rent and offer to work out together which expenses your friend could put off until after the end of the month.',
				'Politely turn down your friend’s request and explain that you don’t lend money to anyone because you don’t want debts to strain your personal relationships.',
			],
			es: [
				'Averiguar si 50 euros le servirían a tu amigo y en qué fecha podría devolvértelos de manera realista.',
				'Explicar que has reservado el dinero para el alquiler y ofrecerte a ver juntos qué gastos puede aplazar hasta después de fin de mes.',
				'Rechazar con tacto la petición de tu amigo y explicar que no le prestas dinero a nadie para evitar que las deudas compliquen tus relaciones personales.',
			],
			fr: [
				'Savoir si 50 euros aideraient votre ami et à quelle date il pourrait réellement vous les rendre.',
				'Expliquer que vous avez mis l’argent de côté pour le loyer et proposer de voir ensemble quelles dépenses votre ami pourrait repousser au mois prochain.',
				'Décliner poliment la demande de votre ami et expliquer que vous ne prêtez d’argent à personne pour éviter que les dettes compliquent vos relations personnelles.',
			],
			de: [
				'Herausfinden, ob Ihrem Freund 50 Euro helfen würden und wann er sie realistischerweise zurückzahlen könnte.',
				'Erklären, dass Sie Ihr Geld für die Miete zurückgelegt haben, und anbieten, gemeinsam zu überlegen, welche Ausgaben bis nach Monatsende warten können.',
				'Die Bitte Ihres Freundes höflich ablehnen und erklären, dass Sie grundsätzlich niemandem Geld leihen, damit Schulden Ihre persönlichen Beziehungen nicht belasten.',
			],
			it: [
				'Capire se 50 euro aiuterebbero il tuo amico e in quale data potrebbe realisticamente restituirteli.',
				'Spiegare che hai messo da parte i soldi per l’affitto e proporti di capire insieme quali spese il tuo amico può rimandare al mese prossimo.',
				'Rifiutare con garbo la richiesta del tuo amico e spiegare che non presti soldi a nessuno per evitare che i debiti complichino i rapporti personali.',
			],
			tr: [
				'50 avronun arkadaşınızın işine yarayıp yaramayacağını ve bu parayı hangi tarihte geri ödeyebileceğini öğrenmek.',
				'Paranızı kiraya ayırdığınızı açıklamak ve arkadaşınızın hangi harcamaları gelecek aya erteleyebileceğini birlikte değerlendirmeyi önermek.',
				'Arkadaşınızın isteğini kibarca reddetmek ve borçların kişisel ilişkilerinizi zorlaştırmaması için kimseye borç para vermediğinizi açıklamak.',
			],
			ru: [
				'Выяснить, помогут ли другу 50 евро и к какой дате он сможет их вернуть.',
				'Объяснить, что деньги отложены на аренду, и предложить другу вместе посмотреть, какие расходы можно отложить до следующего месяца.',
				'Вежливо отказать другу и объяснить, что вы никому не даёте в долг, чтобы деньги не осложняли личные отношения.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk about money with people close to you and say no tactfully',
			es: 'Hablar de dinero con gente cercana y decir que no con tacto',
			fr: 'Parler d’argent avec vos proches et refuser avec tact',
			de: 'Mit nahestehenden Menschen über Geld sprechen und taktvoll ablehnen',
			it: 'Parlare di soldi con le persone vicine e dire di no con tatto',
			tr: 'Yakınlarınızla para konuşmak ve incelikle hayır demek',
			ru: 'Обсуждать деньги с близкими и деликатно отказывать',
		}),
		systemPrompt:
			"The participant is sitting in a café with a close friend. The friend is nervous, turns their cup in their hands and finally asks to borrow money until the end of the month. You play the friend, with a consistent personality, a reason for needing the money and your own feelings about asking. Answer the participant's questions honestly or evasively, as fits your character, and react to their decision. Do not decide for the participant whether they lend the money. Stay in character.",
	},*/
]
