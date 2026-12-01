import { AiDialogueScenarioSeedData } from '../common'

export const transportCarScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'car-rental-upsell',
		medals: {
			A1: 'car-rental-upsell/A1.webp',
			A2: 'car-rental-upsell/A2.webp',
			B1: 'car-rental-upsell/B1.webp',
			B2: 'car-rental-upsell/B2.webp',
			C1: 'car-rental-upsell/C1.webp',
		},
		groupSlug: 'transport-car',
		title: localized({
			en: 'Renting a Car',
			es: 'Alquilar un coche',
			fr: 'Louer une voiture',
			de: 'Ein Auto mieten',
			it: 'Noleggiare un’auto',
			tr: 'Araba kiralamak',
			ru: 'Прокат машины',
		}),
		description: localized({
			en: 'A car rental desk at the airport. The agent takes your licence and recommends full insurance and a bigger car.',
			es: 'Un mostrador de alquiler de coches en el aeropuerto. El empleado coge tu carné y te recomienda el seguro a todo riesgo y un coche más grande.',
			fr: 'Un comptoir de location de voitures à l’aéroport. L’agent prend votre permis et vous conseille l’assurance tous risques et une voiture plus grande.',
			de: 'Ein Autovermietungsschalter am Flughafen. Der Mitarbeiter nimmt Ihren Führerschein und empfiehlt eine Vollkaskoversicherung und ein größeres Auto.',
			it: 'Il banco di un autonoleggio in aeroporto. L’addetto prende la tua patente e ti consiglia l’assicurazione completa e un’auto più grande.',
			tr: 'Havalimanında bir araç kiralama bankosu. Görevli ehliyetinizi alıyor ve tam kasko ile daha büyük bir araba öneriyor.',
			ru: 'Стойка проката в аэропорту. Сотрудник берёт ваши права и советует полную страховку и машину побольше.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The rental desk has run out of small cars and offers an upgrade',
			es: 'Por ejemplo: la empresa de alquiler se ha quedado sin coches pequeños y ofrece uno de categoría superior',
			fr: 'Par exemple : le loueur n’a plus de petites voitures et propose un surclassement',
			de: 'Zum Beispiel: Der Verleih hat keine Kleinwagen mehr und bietet ein Upgrade an',
			it: 'Per esempio: l’autonoleggio ha finito le auto piccole e propone un modello di categoria superiore',
			tr: 'Örneğin: kiralama ofisinde küçük araç kalmamış, görevli üst sınıf bir araç öneriyor',
			ru: 'Например: в прокате закончились маленькие машины, и сотрудник предлагает машину классом выше',
		}),
		conversationGoals: localizedList({
			en: [
				'Compare what you would pay for a scratch with and without full insurance to decide whether it is worth the extra cost.',
				'Find out whether you can get a car for three people and two large suitcases for up to 30 euros extra for the three days.',
			],
			es: [
				'Comparar cuánto pagarías por un arañazo con y sin el seguro a todo riesgo para decidir si compensa contratarlo.',
				'Averiguar si puedes alquilar un coche para tres personas y dos maletas grandes por un máximo de 30 euros extra por los tres días.',
			],
			fr: [
				'Comparer ce que vous coûterait une rayure avec et sans l’assurance tous risques pour décider si le supplément en vaut la peine.',
				'Savoir s’il est possible de louer une voiture pour trois personnes et deux grandes valises avec un supplément de 30 euros maximum pour les trois jours.',
			],
			de: [
				'Vergleichen, was Sie ein Kratzer mit und ohne Vollkasko kosten würde, um zu entscheiden, ob sich der Aufpreis lohnt.',
				'Herausfinden, ob Sie für höchstens 30 Euro Aufpreis für die drei Tage ein Auto für drei Personen und zwei große Koffer bekommen können.',
			],
			it: [
				'Confrontare quanto pagheresti per un graffio con e senza l’assicurazione completa per decidere se vale la spesa.',
				'Scoprire se puoi noleggiare un’auto per tre persone e due valigie grandi pagando al massimo 30 euro in più per i tre giorni.',
			],
			tr: [
				'Tam kaskonun ek ücrete değip değmeyeceğine karar vermek için bir çizik durumunda kaskolu ve kaskosuz ne kadar ödeyeceğinizi karşılaştırmak.',
				'Üç gün için en fazla 30 avro ek ücretle üç kişiyi ve iki büyük valizi alabilecek bir araç kiralayıp kiralayamayacağınızı öğrenmek.',
			],
			ru: [
				'Выяснить, стоит ли доплачивать за полную страховку, сравнив, сколько придётся заплатить за царапину с ней и без неё.',
				'Узнать, есть ли машина на троих с местом для двух больших чемоданов и доплатой до 30 евро за три дня.',
			],
		}),
		trainedSkills: localized({
			en: 'Understand rental terms and turn down add-ons you don’t need',
			es: 'Entender las condiciones del alquiler y rechazar extras que no necesitas',
			fr: 'Comprendre les conditions de location et refuser les options inutiles',
			de: 'Mietbedingungen verstehen und unnötige Extras ablehnen',
			it: 'Capire le condizioni del noleggio e rifiutare gli extra inutili',
			tr: 'Kiralama koşullarını anlamak ve gereksiz ek hizmetleri reddetmek',
			ru: 'Разбираться в условиях аренды и отказываться от навязанных услуг',
		}),
		systemPrompt:
			"The participant is at a car rental desk at an airport to pick up a car they booked. You play the rental agent, with a consistent personality and a sales target. Take their driving licence and booking and, as rental agents do, recommend full insurance and an upgrade to a bigger car. You choose what else comes up at the desk, such as the deposit, the fuel policy or the availability of the booked car. Explain the terms when asked and respect the participant's decisions. Do not decide for the participant what they accept. Stay in character.",
	},*/
	/*{
		slug: 'rental-car-check',
		medals: {
			A1: 'rental-car-check/A1.webp',
			A2: 'rental-car-check/A2.webp',
			B1: 'rental-car-check/B1.webp',
			B2: 'rental-car-check/B2.webp',
			C1: 'rental-car-check/C1.webp',
		},
		groupSlug: 'transport-car',
		title: localized({
			en: 'Checking the Rental Car',
			es: 'Revisar el coche de alquiler',
			fr: 'L’état des lieux de la voiture',
			de: 'Den Mietwagen prüfen',
			it: 'Controllare l’auto a noleggio',
			tr: 'Kiralık arabayı teslim almak',
			ru: 'Приём арендованной машины',
		}),
		description: localized({
			en: 'The rental manager takes you to the car with an inspection form: you need to mark any damage and sign.',
			es: 'El responsable del alquiler te lleva al coche con la hoja de inspección: tienes que marcar los daños y firmar.',
			fr: 'Le responsable de l’agence vous conduit à la voiture avec la fiche d’état des lieux : il faut noter les dégâts et signer.',
			de: 'Der Vermieter führt Sie mit dem Übergabeprotokoll zum Auto: Sie sollen Schäden markieren und unterschreiben.',
			it: 'Il responsabile del noleggio ti accompagna all’auto con il verbale di consegna: devi segnare i danni e firmare.',
			tr: 'Kiralama sorumlusu sizi hasar tespit formuyla arabaya götürüyor: hasarları işaretleyip imzalamanız gerekiyor.',
			ru: 'Менеджер проката подводит вас к машине с протоколом осмотра: нужно отметить повреждения и расписаться.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The inspection takes place in a dark garage, and the manager brings a torch',
			es: 'Por ejemplo: la inspección se hace en un garaje oscuro y el encargado trae una linterna',
			fr: 'Par exemple : l’inspection a lieu dans un garage sombre et le responsable apporte une lampe torche',
			de: 'Zum Beispiel: Die Kontrolle findet in einer dunklen Garage statt, und der Mitarbeiter bringt eine Taschenlampe mit',
			it: 'Per esempio: il controllo si fa in un garage buio e l’addetto porta una torcia',
			tr: 'Örneğin: kontrol karanlık bir garajda yapılıyor, görevli el feneri getiriyor',
			ru: 'Например: осмотр проходит в тёмном гараже, и менеджер приносит фонарик',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out how to document the car’s condition at pickup so you are not held responsible for existing damage when you return it.',
				'Find out whether you can return the car before the rental office opens and how its condition would be recorded in that case.',
			],
			es: [
				'Averiguar cómo dejar constancia del estado del coche al recogerlo para que no te atribuyan daños previos al devolverlo.',
				'Averiguar si puedes devolver el coche antes de que abra la oficina y cómo quedaría registrado su estado en ese caso.',
			],
			fr: [
				'Savoir comment consigner l’état de la voiture à la prise en charge pour éviter qu’on vous attribue des dégâts déjà présents lors de la restitution.',
				'Savoir si vous pouvez rendre la voiture avant l’ouverture de l’agence et comment son état serait constaté dans ce cas.',
			],
			de: [
				'Herausfinden, wie Sie den Zustand des Autos bei der Abholung festhalten können, damit Ihnen bei der Rückgabe keine Vorschäden angelastet werden.',
				'Herausfinden, ob Sie das Auto vor Öffnung der Mietstation zurückgeben können und wie der Zustand dann dokumentiert wird.',
			],
			it: [
				'Capire come documentare lo stato dell’auto al ritiro per evitare che alla riconsegna ti vengano attribuiti danni preesistenti.',
				'Scoprire se puoi riconsegnare l’auto prima che apra l’ufficio e come verrebbe registrato il suo stato in quel caso.',
			],
			tr: [
				'Aracı iade ederken önceki hasarlardan sorumlu tutulmamak için teslim alırken aracın durumunu nasıl kayıt altına alacağınızı öğrenmek.',
				'Kiralama ofisi açılmadan aracı iade edip edemeyeceğinizi ve bu durumda aracın durumunun nasıl kayda geçeceğini öğrenmek.',
			],
			ru: [
				'Узнать, как зафиксировать состояние машины при получении, чтобы при возврате вам не приписали чужие повреждения.',
				'Узнать, можно ли вернуть машину до открытия проката и как в этом случае зафиксируют её состояние.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe damage and refuse to sign what you don’t agree with',
			es: 'Describir daños y no firmar lo que no aceptas',
			fr: 'Décrire des dégâts et ne pas signer ce que vous contestez',
			de: 'Schäden beschreiben und nichts unterschreiben, womit Sie nicht einverstanden sind',
			it: 'Descrivere i danni e non firmare ciò che non accetti',
			tr: 'Hasarları anlatmak ve kabul etmediğiniz şeyi imzalamamak',
			ru: 'Описывать повреждения и не подписывать то, с чем вы не согласны',
		}),
		systemPrompt:
			'The participant is collecting a rental car. The rental manager walks them to the car with an inspection form and asks them to check it for damage before signing. You play the manager, with a consistent personality and an interest in getting the form signed quickly. You decide what damage the car has and describe it when the participant inspects the car. React to their remarks and objections, and answer questions about insurance and the return. Do not decide for the participant whether they sign. Stay in character.',
	},*/
	/*{
		slug: 'car-towed',
		medals: {
			A1: 'car-towed/A1.webp',
			A2: 'car-towed/A2.webp',
			B1: 'car-towed/B1.webp',
			B2: 'car-towed/B2.webp',
			C1: 'car-towed/C1.webp',
		},
		groupSlug: 'transport-car',
		title: localized({
			en: 'Your Car Has Been Towed',
			es: 'Se han llevado tu coche',
			fr: 'Votre voiture a été enlevée',
			de: 'Ihr Auto wurde abgeschleppt',
			it: 'Ti hanno rimosso l’auto',
			tr: 'Arabanız çekildi',
			ru: 'Машину эвакуировали',
		}),
		description: localized({
			en: 'You come back to where you left your car, and it’s gone. A passer-by nods at a sign: a tow truck took it half an hour ago.',
			es: 'Vuelves al sitio donde dejaste el coche y no está. Un transeúnte señala una señal: se lo llevó la grúa hace media hora.',
			fr: 'Vous revenez là où vous aviez garé votre voiture, et elle n’est plus là. Un passant montre un panneau : la fourrière l’a emmenée il y a une demi-heure.',
			de: 'Sie kommen zu der Stelle zurück, an der Sie Ihr Auto abgestellt haben, und es ist weg. Ein Passant deutet auf ein Schild: Der Abschleppwagen hat es vor einer halben Stunde mitgenommen.',
			it: 'Torni dove avevi lasciato l’auto e non c’è più. Un passante indica un cartello: il carro attrezzi l’ha portata via mezz’ora fa.',
			tr: 'Arabanızı bıraktığınız yere dönüyorsunuz ama araba yok. Yoldan geçen biri tabelayı gösteriyor: yarım saat önce çekici almış.',
			ru: 'Вы возвращаетесь к месту, где оставили машину, а её нет. Прохожий кивает на знак: полчаса назад её увёз эвакуатор.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: A passer-by says they saw the tow truck and names the company on the door',
			es: 'Por ejemplo: un transeúnte dice que vio la grúa y da el nombre de la empresa que figuraba en la puerta',
			fr: 'Par exemple : un passant dit avoir vu la dépanneuse et donne le nom de l’entreprise inscrit sur la portière',
			de: 'Zum Beispiel: Ein Passant sagt, er habe den Abschleppwagen gesehen, und nennt die Firma, die auf der Tür stand',
			it: 'Per esempio: un passante dice di aver visto il carro attrezzi e riferisce il nome della ditta scritto sulla portiera',
			tr: 'Örneğin: yoldan geçen biri çekiciyi gördüğünü söylüyor ve kapısında yazan şirketin adını veriyor',
			ru: 'Например: прохожий говорит, что видел эвакуатор, и называет компанию, указанную на двери машины',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out where the car was taken and what you need to get it back today.',
				'Work out why the car was towed by checking with the passer-by where you parked and which part of the street the sign applies to.',
			],
			es: [
				'Averiguar adónde se llevaron el coche y qué necesitas para recuperarlo hoy.',
				'Entender por qué la grúa se llevó el coche aclarando con el transeúnte dónde aparcaste y a qué tramo de la calle se aplica la señal.',
			],
			fr: [
				'Savoir où la voiture a été emmenée et ce qu’il vous faut pour la récupérer aujourd’hui.',
				'Comprendre pourquoi la voiture a été enlevée en vérifiant avec le passant où vous l’aviez garée et quelle portion de rue est concernée par le panneau.',
			],
			de: [
				'Herausfinden, wohin das Auto gebracht wurde und was Sie brauchen, um es noch heute abzuholen.',
				'Klären, warum das Auto abgeschleppt wurde, indem Sie mit dem Passanten durchgehen, wo Sie geparkt hatten und für welchen Straßenabschnitt das Schild gilt.',
			],
			it: [
				'Scoprire dove hanno portato l’auto e cosa ti serve per recuperarla oggi.',
				'Capire perché l’auto è stata rimossa verificando con il passante dove avevi parcheggiato e a quale tratto di strada si riferisce il cartello.',
			],
			tr: [
				'Aracın nereye çekildiğini ve bugün geri almak için ne gerektiğini öğrenmek.',
				'Aracı nereye park ettiğinizi ve tabelanın sokağın hangi bölümü için geçerli olduğunu yoldan geçen kişiyle netleştirerek aracın neden çekildiğini anlamak.',
			],
			ru: [
				'Выяснить, куда увезли машину и что нужно, чтобы забрать её сегодня.',
				'Понять, почему машину эвакуировали, сверив с прохожим, где вы её оставили и на какой участок улицы распространяется запрет.',
			],
		}),
		trainedSkills: localized({
			en: 'Find out what happened and deal with rules and fines',
			es: 'Averiguar qué ha pasado y entender normas y multas',
			fr: 'Comprendre ce qui s’est passé et vous débrouiller avec les règles et les amendes',
			de: 'Herausfinden, was passiert ist, und mit Regeln und Bußgeldern umgehen',
			it: 'Capire cosa è successo e districarsi tra regole e multe',
			tr: 'Ne olduğunu öğrenmek ve kurallar ile cezalarla başa çıkmak',
			ru: 'Выяснять, что случилось, и разбираться с правилами и штрафами',
		}),
		systemPrompt:
			"The participant comes back to the street where they parked their car and finds the spot empty. A passer-by nods at a no-parking sign and says a tow truck took the car half an hour ago. You play the passer-by and, if the participant goes to the impound lot, the attendant there, each with a consistent personality. You decide the details, such as where the car was taken, the fine and the documents needed, and keep them consistent. React to the participant's questions and objections realistically. Do not decide for the participant what they do. Stay in character.",
	},*/
	/*{
		slug: 'traffic-stop',
		medals: {
			A1: 'traffic-stop/A1.webp',
			A2: 'traffic-stop/A2.webp',
			B1: 'traffic-stop/B1.webp',
			B2: 'traffic-stop/B2.webp',
			C1: 'traffic-stop/C1.webp',
		},
		groupSlug: 'transport-car',
		title: localized({
			en: 'Pulled Over by the Police',
			es: 'Te para la policía',
			fr: 'Un contrôle de police',
			de: 'Polizeikontrolle',
			it: 'Un controllo della polizia',
			tr: 'Polis çevirmesi',
			ru: 'Остановила полиция',
		}),
		description: localized({
			en: 'You have been pulled over on the motorway. The police officer leans in at the window, asks for your documents and whether you know why you were stopped.',
			es: 'La policía te ha parado en la autopista. El agente se asoma a la ventanilla, te pide la documentación y te pregunta si sabes por qué te ha parado.',
			fr: 'La police vous arrête sur l’autoroute. L’agent se penche à la vitre, demande vos papiers et vous demande si vous savez pourquoi il vous arrête.',
			de: 'Die Polizei hat Sie auf der Autobahn angehalten. Der Beamte beugt sich zum Fenster, verlangt Ihre Papiere und fragt, ob Sie wissen, warum Sie angehalten wurden.',
			it: 'La polizia ti ferma in autostrada. L’agente si affaccia al finestrino, ti chiede i documenti e se sai il motivo del controllo.',
			tr: 'Otoyolda polis sizi durdurdu. Polis memuru cama eğiliyor, belgelerinizi istiyor ve neden durdurulduğunuzu bilip bilmediğinizi soruyor.',
			ru: 'Вас остановили на трассе. Полицейский наклоняется к окну, просит документы и спрашивает, знаете ли вы, почему вас остановили.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The officer says a lane is closed ahead and explains where to turn',
			es: 'Por ejemplo: el agente dice que más adelante hay un carril cortado y explica dónde desviarse',
			fr: 'Par exemple : le policier dit qu’une voie est fermée plus loin et indique où tourner',
			de: 'Zum Beispiel: Der Polizist sagt, dass weiter vorne eine Spur gesperrt ist, und erklärt, wo man abbiegen soll',
			it: 'Per esempio: il poliziotto dice che più avanti c’è una corsia chiusa e spiega dove svoltare',
			tr: 'Örneğin: polis ileride bir şeridin kapalı olduğunu söylüyor ve nereden dönüleceğini anlatıyor',
			ru: 'Например: полицейский говорит, что дальше перекрыта полоса, и объясняет, где свернуть',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out why the officer pulled you over and whether they have any concerns about how you were driving.',
				'Explain that the car is a rental and find out which documents from the rental company the officer needs to see.',
			],
			es: [
				'Averiguar por qué te ha parado el agente y si ha visto algún problema con tu forma de conducir.',
				'Explicar que el coche es de alquiler y averiguar qué documentos de la empresa de alquiler necesita ver el agente.',
			],
			fr: [
				'Comprendre pourquoi le policier vous a arrêté et s’il a relevé un problème dans votre façon de conduire.',
				'Expliquer que la voiture est une location et savoir quels documents fournis par l’agence le policier doit voir.',
			],
			de: [
				'Herausfinden, warum der Polizist Sie angehalten hat und ob ihm an Ihrer Fahrweise etwas aufgefallen ist.',
				'Erklären, dass es sich um einen Mietwagen handelt, und klären, welche Unterlagen der Vermietung der Polizist sehen muss.',
			],
			it: [
				'Capire perché il poliziotto ti ha fermato e se ha notato qualche problema nel tuo modo di guidare.',
				'Spiegare che l’auto è a noleggio e capire quali documenti forniti dall’autonoleggio deve vedere il poliziotto.',
			],
			tr: [
				'Polisin sizi neden durdurduğunu ve sürüşünüzle ilgili bir sorun görüp görmediğini öğrenmek.',
				'Aracın kiralık olduğunu açıklamak ve polisin kiralama şirketinin verdiği belgelerden hangilerini görmek istediğini öğrenmek.',
			],
			ru: [
				'Выяснить, почему вас остановили и есть ли у полицейского замечания к тому, как вы ехали.',
				'Объяснить, что машина арендованная, и выяснить, какие документы из выданных в прокате нужны для проверки.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk to the police calmly and politely and stand your ground',
			es: 'Hablar con la policía con calma y educación y defender tu postura',
			fr: 'Parler à la police calmement et poliment et défendre votre position',
			de: 'Ruhig und höflich mit der Polizei sprechen und bei Ihrer Position bleiben',
			it: 'Parlare con la polizia con calma e garbo e difendere la tua posizione',
			tr: 'Polisle sakin ve kibar konuşmak ve tutumunuzu korumak',
			ru: 'Спокойно и вежливо говорить с полицией и отстаивать свою позицию',
		}),
		systemPrompt:
			"The participant is driving on a highway and has been pulled over by the police. The scene opens as the officer walks up and leans towards the driver's window. You play the officer, with a consistent personality. Ask for the licence and vehicle documents and whether they know why they were stopped. You decide the reason for the stop. React to the participant's explanations, questions and objections as a real officer would, and decide whether to give a warning or a fine based on the conversation. Do not decide for the participant what they say. Stay in character.",
	},*/
	/*{
		slug: 'bike-rental',
		medals: {
			A1: 'bike-rental/A1.webp',
			A2: 'bike-rental/A2.webp',
			B1: 'bike-rental/B1.webp',
			B2: 'bike-rental/B2.webp',
			C1: 'bike-rental/C1.webp',
		},
		groupSlug: 'transport-car',
		title: localized({
			en: 'Renting a Bike',
			es: 'Alquilar una bici',
			fr: 'Louer un vélo',
			de: 'Ein Fahrrad leihen',
			it: 'Noleggiare una bici',
			tr: 'Bisiklet kiralamak',
			ru: 'Прокат велосипеда',
		}),
		description: localized({
			en: 'A rental assistant shows you a bike and explains the rules: helmet, deposit, route.',
			es: 'Un empleado del alquiler te enseña una bici y te explica las normas: casco, fianza, ruta.',
			fr: 'Un employé de location vous montre un vélo et explique les règles : casque, caution, itinéraire.',
			de: 'Ein Mitarbeiter des Verleihs zeigt Ihnen ein Fahrrad und erklärt die Regeln: Helm, Kaution, Route.',
			it: 'Un addetto del noleggio ti mostra una bici e ti spiega le regole: casco, deposito, percorso.',
			tr: 'Kiralama görevlisi size bir bisiklet gösteriyor ve kuralları anlatıyor: kask, depozito, rota.',
			ru: 'Сотрудник проката показывает велосипед и рассказывает о правилах: шлем, залог, маршрут.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The rental shop offers an electric bike while the cycle path is closed for repairs',
			es: 'Por ejemplo: la tienda ofrece una bici eléctrica y el carril bici está cerrado por obras',
			fr: 'Par exemple : le loueur propose un vélo électrique et la piste cyclable est fermée pour travaux',
			de: 'Zum Beispiel: Der Verleih bietet ein E-Bike an, und der Radweg ist wegen Bauarbeiten gesperrt',
			it: 'Per esempio: il noleggio propone una bici elettrica e la pista ciclabile è chiusa per lavori',
			tr: 'Örneğin: kiralama dükkânı elektrikli bisiklet öneriyor, bisiklet yolu tadilat nedeniyle kapalı',
			ru: 'Например: в прокате предлагают электровелосипед, а велодорожка закрыта на ремонт',
		}),
		conversationGoals: localizedList({
			en: [
				'Get a recommendation for a relaxed one-hour bike ride that avoids busy streets.',
				'Find out how much will be held on your card as a deposit and when you will have access to the money again after returning the bike.',
			],
			es: [
				'Encontrar una ruta tranquila de una hora en bicicleta que evite las calles con mucho tráfico.',
				'Averiguar cuánto dinero te bloquearán en la tarjeta como fianza y cuándo volverá a estar disponible después de devolver la bicicleta.',
			],
			fr: [
				'Trouver un itinéraire pour une balade tranquille d’une heure à vélo en évitant les rues très fréquentées.',
				'Savoir quel montant sera bloqué sur votre carte au titre de la caution et quand il sera de nouveau disponible après avoir rendu le vélo.',
			],
			de: [
				'Eine Route für eine entspannte einstündige Radtour finden, die stark befahrene Straßen meidet.',
				'Herausfinden, wie viel Kaution auf Ihrer Karte blockiert wird und wann der Betrag nach der Rückgabe des Fahrrads wieder verfügbar ist.',
			],
			it: [
				'Trovare un percorso per pedalare tranquillamente per un’ora evitando le strade più trafficate.',
				'Sapere quanto verrà bloccato sulla carta come deposito e quando la somma tornerà disponibile dopo aver restituito la bici.',
			],
			tr: [
				'Yoğun trafiğe çıkmadan bir saat rahatça bisiklet sürebileceğiniz bir rota bulmak.',
				'Depozito için kartınıza ne kadar bloke konacağını ve bisikleti iade ettikten sonra bu tutarı ne zaman yeniden kullanabileceğinizi öğrenmek.',
			],
			ru: [
				'Подобрать маршрут на час, по которому можно спокойно покататься без выезда на оживлённые улицы.',
				'Узнать, какую сумму заблокируют на карте в качестве залога и когда деньги снова будут доступны после возврата велосипеда.',
			],
		}),
		trainedSkills: localized({
			en: 'Rent something, check the rules and ask for advice',
			es: 'Alquilar algo, aclarar las normas y pedir consejo',
			fr: 'Louer quelque chose, vérifier les règles et demander conseil',
			de: 'Etwas leihen, Regeln klären und um Rat fragen',
			it: 'Noleggiare qualcosa, chiarire le regole e chiedere consiglio',
			tr: 'Bir şey kiralamak, kuralları netleştirmek ve tavsiye istemek',
			ru: 'Брать вещи напрокат, уточнять правила и спрашивать совета',
		}),
		systemPrompt:
			'The participant has come to a bike rental shop. You play the rental assistant, with a consistent personality. Show them a bike and explain the main rules: a helmet is required and a deposit, either a document or a card, is needed. Ask whether they know their route or need a map. Answer questions about prices, routes and returning the bike, and give local tips when asked. Do not decide for the participant what they rent. Stay in character.',
	},*/
	/*{
		slug: 'flat-tire',
		medals: {
			A1: 'flat-tire/A1.webp',
			A2: 'flat-tire/A2.webp',
			B1: 'flat-tire/B1.webp',
			B2: 'flat-tire/B2.webp',
			C1: 'flat-tire/C1.webp',
		},
		groupSlug: 'transport-car',
		title: localized({
			en: 'A Flat Tyre',
			es: 'Un pinchazo',
			fr: 'Une crevaison',
			de: 'Eine Reifenpanne',
			it: 'Una gomma a terra',
			tr: 'Lastik patladı',
			ru: 'Прокол колеса',
		}),
		description: localized({
			en: 'You are standing by your car on the roadside with a flat tyre. A passing driver stops and offers to help: they have a jack.',
			es: 'Estás junto a tu coche en el arcén con una rueda pinchada. Un conductor que pasa se detiene y se ofrece a ayudar: tiene un gato.',
			fr: 'Vous êtes près de votre voiture sur le bas-côté avec un pneu crevé. Un automobiliste s’arrête et propose de vous aider : il a un cric.',
			de: 'Sie stehen mit einem platten Reifen am Straßenrand. Ein vorbeifahrender Autofahrer hält an und bietet Hilfe an: Er hat einen Wagenheber.',
			it: 'Sei accanto alla tua auto sul ciglio della strada con una gomma bucata. Un automobilista di passaggio si ferma e si offre di aiutarti: ha un cric.',
			tr: 'Lastiği patlamış arabanızın yanında yol kenarında duruyorsunuz. Geçen bir sürücü duruyor ve yardım teklif ediyor: krikosu var.',
			ru: 'Вы стоите у машины на обочине с проколотым колесом. Проезжающий водитель останавливается и предлагает помочь: у него есть домкрат.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: It starts to rain, and the passing driver has a torch as well as a jack',
			es: 'Por ejemplo: empieza a llover y el conductor que se detiene trae una linterna además del gato',
			fr: 'Par exemple : il se met à pleuvoir et l’automobiliste qui s’arrête a une lampe torche en plus du cric',
			de: 'Zum Beispiel: Es fängt an zu regnen, und der Fahrer hat neben dem Wagenheber auch eine Taschenlampe dabei',
			it: 'Per esempio: inizia a piovere e l’automobilista che si ferma ha una torcia oltre al cric',
			tr: 'Örneğin: yağmur başlıyor, duran sürücünün krikonun yanı sıra el feneri de var',
			ru: 'Например: начинается дождь, а у остановившегося водителя кроме домкрата есть фонарик',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out from the driver whether you can deal with the flat tyre there using what you both have on hand.',
				'Explain that you would rather call roadside assistance and ask the driver what landmark you can give so they can find you.',
			],
			es: [
				'Averiguar con el conductor si podéis solucionar el pinchazo allí mismo con lo que tenéis a mano.',
				'Explicar que prefieres llamar a la asistencia en carretera y preguntar al conductor qué punto de referencia puedes dar para que te encuentren.',
			],
			fr: [
				'Voir avec l’automobiliste si vous pouvez vous débrouiller sur place avec ce que vous avez tous les deux sous la main.',
				'Expliquer que vous préférez appeler l’assistance et demander à l’automobiliste quel point de repère indiquer pour qu’on puisse vous retrouver.',
			],
			de: [
				'Mit dem Fahrer klären, ob Sie mit dem, was Sie beide dabeihaben, vor Ort mit der Reifenpanne zurechtkommen.',
				'Erklären, dass Sie lieber den Pannendienst rufen möchten, und den Fahrer nach einem Orientierungspunkt fragen, damit man Sie findet.',
			],
			it: [
				'Capire con l’automobilista se potete risolvere la foratura sul posto con quello che avete a disposizione.',
				'Spiegare che preferisci chiamare il soccorso stradale e chiedere all’automobilista quale punto di riferimento puoi indicare per farti trovare.',
			],
			tr: [
				'Sürücüyle konuşup elinizdeki malzemelerle lastik sorununu orada çözmenin mümkün olup olmadığını öğrenmek.',
				'Yol yardımını aramayı tercih ettiğinizi açıklamak ve yerinizi tarif etmek için yakındaki hangi noktayı söyleyebileceğinizi sürücüye sormak.',
			],
			ru: [
				'Выяснить у водителя, получится ли справиться с проколом на месте с тем, что есть у вас обоих под рукой.',
				'Объяснить водителю, что вы предпочитаете вызвать техпомощь, и узнать, какой ориентир назвать, чтобы вас нашли.',
			],
		}),
		trainedSkills: localized({
			en: 'Accept help, follow explanations and say thank you',
			es: 'Aceptar ayuda, seguir explicaciones y dar las gracias',
			fr: 'Accepter de l’aide, suivre des explications et remercier',
			de: 'Hilfe annehmen, Erklärungen folgen und sich bedanken',
			it: 'Accettare aiuto, seguire le spiegazioni e ringraziare',
			tr: 'Yardım kabul etmek, açıklamaları takip etmek ve teşekkür etmek',
			ru: 'Принимать помощь, понимать объяснения и благодарить',
		}),
		systemPrompt:
			'The participant is standing next to their car at the side of a road with a flat tyre. A passing driver pulls over and offers to help, saying they have a jack. You play this driver, with a consistent personality and practical know-how. If the participant accepts, help or explain step by step how to change the tyre and chat while working; if they refuse, accept it. You decide practical details such as whether there is a spare wheel. Do not decide for the participant what they do. Stay in character.',
	},*/
	/*{
		slug: 'public-transport-delay',
		medals: {
			A1: 'public-transport-delay/A1.webp',
			A2: 'public-transport-delay/A2.webp',
			B1: 'public-transport-delay/B1.webp',
			B2: 'public-transport-delay/B2.webp',
			C1: 'public-transport-delay/C1.webp',
		},
		groupSlug: 'transport-car',
		title: localized({
			en: 'The Bus Is Late',
			es: 'El autobús llega tarde',
			fr: 'Le bus est en retard',
			de: 'Der Bus hat Verspätung',
			it: 'L’autobus è in ritardo',
			tr: 'Otobüs gecikiyor',
			ru: 'Автобус опаздывает',
		}),
		description: localized({
			en: 'A delay is announced at the bus stop. The passenger next to you complains that the bus is already twenty minutes late.',
			es: 'En la parada anuncian un retraso. El pasajero de al lado se queja de que el autobús ya lleva veinte minutos de retraso.',
			fr: 'À l’arrêt, on annonce un retard. Le passager à côté de vous se plaint que le bus a déjà vingt minutes de retard.',
			de: 'An der Haltestelle wird eine Verspätung angesagt. Der Fahrgast neben Ihnen beschwert sich, dass der Bus schon zwanzig Minuten zu spät ist.',
			it: 'Alla fermata annunciano un ritardo. Il passeggero accanto a te si lamenta che l’autobus è già in ritardo di venti minuti.',
			tr: 'Durakta gecikme anons ediliyor. Yanınızdaki yolcu otobüsün zaten yirmi dakika geciktiğinden yakınıyor.',
			ru: 'На остановке объявляют задержку. Пассажир рядом жалуется, что автобус опаздывает уже на двадцать минут.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The display goes blank and another passenger suggests a tram route',
			es: 'Por ejemplo: la pantalla se apaga y otro pasajero propone ir en tranvía',
			fr: 'Par exemple : l’écran s’éteint et un autre voyageur propose un itinéraire en tramway',
			de: 'Zum Beispiel: Die Anzeige fällt aus, und ein anderer Fahrgast schlägt eine Verbindung mit der Straßenbahn vor',
			it: 'Per esempio: il tabellone si spegne e un altro passeggero propone un percorso in tram',
			tr: 'Örneğin: ekran kararıyor, başka bir yolcu tramvayla gidilebilecek bir güzergâh öneriyor',
			ru: 'Например: табло гаснет, и другой пассажир предлагает добраться на трамвае',
		}),
		conversationGoals: localizedList({
			en: [
				'Ask the other passenger what other transport you can take to the station when your train leaves in half an hour.',
			],
			es: [
				'Averiguar con el otro pasajero qué otro transporte puedes tomar para llegar a la estación si tu tren sale en media hora.',
			],
			fr: [
				'Demander à l’autre passager quel autre moyen de transport vous pouvez prendre pour rejoindre la gare alors que votre train part dans une demi-heure.',
			],
			de: [
				'Den anderen Fahrgast fragen, wie Sie sonst noch zum Bahnhof kommen können, wenn Ihr Zug in einer halben Stunde abfährt.',
			],
			it: [
				'Chiedere all’altro passeggero con quale altro mezzo puoi raggiungere la stazione se il tuo treno parte tra mezz’ora.',
			],
			tr: [
				'Treniniz yarım saat sonra kalkacağı için istasyona başka hangi araçla ulaşabileceğinizi diğer yolcuya sormak.',
			],
			ru: [
				'Узнать у другого пассажира, каким ещё транспортом можно добраться до вокзала, если до отправления вашего поезда осталось полчаса.',
			],
		}),
		trainedSkills: localized({
			en: 'Start a conversation with a stranger and make plans together',
			es: 'Empezar una conversación con un desconocido y hacer planes juntos',
			fr: 'Engager la conversation avec un inconnu et faire des projets ensemble',
			de: 'Ein Gespräch mit einem Fremden beginnen und gemeinsam etwas planen',
			it: 'Avviare una conversazione con uno sconosciuto e fare piani insieme',
			tr: 'Bir yabancıyla sohbet başlatmak ve birlikte plan yapmak',
			ru: 'Заводить разговор с незнакомцем и договариваться о совместных планах',
		}),
		systemPrompt:
			"The participant is waiting at a bus stop when a delay is announced. The passenger standing next to them turns and complains that the bus is already twenty minutes late, asking whether the participant is also on the way to something important. You play this passenger, with a consistent personality and your own reason for being in a hurry. Chat naturally, share what you know about the delay and react to the participant's suggestions. Do not decide for the participant what they do. Stay in character.",
	},*/
	/*{
		slug: 'parking-scratch',
		medals: {
			A1: 'parking-scratch/A1.webp',
			A2: 'parking-scratch/A2.webp',
			B1: 'parking-scratch/B1.webp',
			B2: 'parking-scratch/B2.webp',
			C1: 'parking-scratch/C1.webp',
		},
		groupSlug: 'transport-car',
		title: localized({
			en: 'A Scratch in the Car Park',
			es: 'Un arañazo en el aparcamiento',
			fr: 'Une rayure sur le parking',
			de: 'Ein Kratzer auf dem Parkplatz',
			it: 'Un graffio al parcheggio',
			tr: 'Otoparkta çizik',
			ru: 'Царапина на парковке',
		}),
		description: localized({
			en: 'A supermarket car park. An angry driver points at a fresh scratch and asks whether you hit their car when pulling out.',
			es: 'El aparcamiento de un supermercado. Un conductor enfadado señala un arañazo reciente y te pregunta si le has dado al salir.',
			fr: 'Le parking d’un supermarché. Un conducteur furieux montre une rayure récente et vous demande si vous avez touché sa voiture en sortant.',
			de: 'Der Parkplatz eines Supermarkts. Ein wütender Fahrer zeigt auf einen frischen Kratzer und fragt, ob Sie beim Ausparken sein Auto gestreift haben.',
			it: 'Il parcheggio di un supermercato. Un automobilista arrabbiato indica un graffio recente e ti chiede se hai urtato la sua auto uscendo.',
			tr: 'Bir süpermarket otoparkı. Kızgın bir sürücü yeni bir çiziği gösteriyor ve çıkarken arabasına sürtüp sürtmediğinizi soruyor.',
			ru: 'Парковка у супермаркета. Рассерженный водитель показывает на свежую царапину и спрашивает, не вы ли задели его машину, когда выезжали.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: A guard says a shopping trolley was left nearby and offers to check the cameras',
			es: 'Por ejemplo: un vigilante dice que dejaron un carrito cerca y se ofrece a revisar las cámaras',
			fr: 'Par exemple : un agent de sécurité dit qu’un chariot a été laissé à proximité et propose de vérifier les caméras',
			de: 'Zum Beispiel: Ein Wachmann sagt, dass in der Nähe ein Einkaufswagen stehen gelassen wurde, und bietet an, die Aufnahmen zu prüfen',
			it: 'Per esempio: una guardia dice che lì vicino è stato lasciato un carrello e si offre di controllare le registrazioni',
			tr: 'Örneğin: güvenlik görevlisi yakında bir alışveriş arabası bırakıldığını söylüyor ve kamera kayıtlarına bakmayı öneriyor',
			ru: 'Например: охранник говорит, что рядом оставили тележку, и предлагает проверить записи с камер',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out why the driver thinks you scratched the car and suggest checking whether parking lot footage could show what happened.',
				'Explain that you hit the car while pulling out and find out what information you need to exchange to contact the insurer.',
			],
			es: [
				'Averiguar por qué el conductor cree que arañaste su coche y proponer comprobar si alguna grabación del aparcamiento muestra lo que pasó.',
				'Explicar que rozaste el coche al salir de tu plaza y averiguar qué datos necesitáis intercambiar para contactar con la aseguradora.',
			],
			fr: [
				'Comprendre pourquoi l’automobiliste pense que vous avez rayé sa voiture et proposer de vérifier si les images du parking peuvent éclaircir ce qui s’est passé.',
				'Expliquer que vous avez accroché la voiture en sortant de votre place et savoir quelles informations échanger pour contacter l’assurance.',
			],
			de: [
				'Klären, warum der Fahrer glaubt, dass Sie sein Auto zerkratzt haben, und vorschlagen zu prüfen, ob Aufnahmen vom Parkplatz zeigen, was passiert ist.',
				'Erklären, dass Sie das Auto beim Ausparken gestreift haben, und klären, welche Daten Sie für die Meldung bei der Versicherung austauschen müssen.',
			],
			it: [
				'Capire perché il conducente pensa che tu abbia graffiato l’auto e proporre di verificare se le riprese del parcheggio mostrano cosa è successo.',
				'Spiegare che hai urtato l’auto uscendo dal parcheggio e capire quali dati dovete scambiarvi per contattare l’assicurazione.',
			],
			tr: [
				'Sürücünün aracı sizin çizdiğinizi neden düşündüğünü öğrenmek ve otopark görüntülerinden ne olduğunun anlaşılıp anlaşılamayacağını kontrol etmeyi önermek.',
				'Park yerinden çıkarken araca sürttüğünüzü açıklamak ve sigorta şirketine başvurmak için hangi bilgileri paylaşmanız gerektiğini öğrenmek.',
			],
			ru: [
				'Выяснить, почему водитель подозревает, что вы задели его машину, и предложить проверить, можно ли по записи с парковки понять, что произошло.',
				'Объяснить, что вы задели машину при выезде, и выяснить, какими данными нужно обменяться, чтобы обратиться в страховую.',
			],
		}),
		trainedSkills: localized({
			en: 'Argue with facts, negotiate and exchange details after a minor accident',
			es: 'Discutir con hechos, negociar e intercambiar datos tras un pequeño accidente',
			fr: 'Argumenter avec des faits, négocier et échanger vos coordonnées après un accrochage',
			de: 'Mit Fakten argumentieren, verhandeln und nach einem Blechschaden Daten austauschen',
			it: 'Discutere con i fatti, trattare e scambiarsi i dati dopo un piccolo incidente',
			tr: 'Gerçeklerle tartışmak, anlaşmak ve küçük bir kazadan sonra bilgileri paylaşmak',
			ru: 'Спорить по фактам, договариваться и обмениваться данными после мелкого ДТП',
		}),
		systemPrompt:
			'The participant is in a supermarket car park, about to drive off. An angry driver comes up, points at a fresh scratch on their car and asks whether the participant hit it while pulling out. You play this driver, with a consistent personality. The participant decides whether they did it; do not decide it for them. React to their explanations, admissions or denials, and discuss insurance details, camera footage or settling it on the spot as the conversation goes. Keep the conflict verbal. Stay in character.',
	},*/
]
