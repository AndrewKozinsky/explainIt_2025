import { AiDialogueScenarioSeedData } from '../common'

export const techServicesScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'phone-repair',
		medals: {
			A1: 'phone-repair/A1.webp',
			A2: 'phone-repair/A2.webp',
			B1: 'phone-repair/B1.webp',
			B2: 'phone-repair/B2.webp',
			C1: 'phone-repair/C1.webp',
		},
		groupSlug: 'tech-services',
		title: localized({
			en: 'Phone Repair',
			es: 'Reparar el móvil',
			fr: 'Réparation de téléphone',
			de: 'Handyreparatur',
			it: 'Riparazione del telefono',
			tr: 'Telefon tamiri',
			ru: 'Ремонт телефона',
		}),
		description: localized({
			en: 'You took your phone in for repair. The technician holds it in pieces: not only the screen but the board needs replacing, and it will cost three times as much.',
			es: 'Has dejado el móvil para reparar. El técnico lo tiene desmontado: no solo hay que cambiar la pantalla, también la placa, y costará el triple.',
			fr: 'Vous avez donné votre téléphone à réparer. Le réparateur le tient démonté : il faut changer non seulement l’écran mais aussi la carte mère, et ça coûtera trois fois plus cher.',
			de: 'Sie haben Ihr Handy zur Reparatur gebracht. Der Techniker hält es zerlegt in der Hand: Nicht nur das Display, auch die Platine muss ersetzt werden, und es kostet dreimal so viel.',
			it: 'Hai portato il telefono a riparare. Il tecnico lo tiene smontato: non bisogna cambiare solo lo schermo, ma anche la scheda, e costerà il triplo.',
			tr: 'Telefonunuzu tamire verdiniz. Usta onu sökülmüş hâlde tutuyor: sadece ekran değil, anakart da değişmeli ve üç katı tutacak.',
			ru: 'Вы отдали телефон в ремонт. Мастер держит его разобранным: менять нужно не только экран, но и плату, и выйдет в три раза дороже.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The technician explains which fault can wait and which needs fixing now',
			es: 'Por ejemplo: el técnico explica qué avería puede esperar y cuál hay que reparar ya',
			fr: 'Par exemple : le réparateur explique quelle panne peut attendre et laquelle doit être réparée tout de suite',
			de: 'Zum Beispiel: Der Techniker erklärt, welcher Defekt warten kann und welcher sofort behoben werden muss',
			it: 'Per esempio: il tecnico spiega quale guasto può aspettare e quale va riparato subito',
			tr: 'Örneğin: tamirci hangi arızanın bekleyebileceğini, hangisinin hemen giderilmesi gerektiğini anlatıyor',
			ru: 'Например: мастер объясняет, с какой неисправностью можно подождать, а какую нужно устранить сразу',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out what led the technician to say the circuit board needs replacing and why the repair now costs three times as much.',
				'Explain that you are willing to pay the original price to replace the screen and find out whether the circuit board replacement can wait.',
			],
			es: [
				'Averiguar qué llevó al técnico a decir que hay que cambiar la placa y por qué la reparación cuesta ahora el triple.',
				'Explicar que puedes pagar el precio acordado para cambiar la pantalla y averiguar si el cambio de la placa puede esperar.',
			],
			fr: [
				'Comprendre ce qui a amené le réparateur à préconiser le remplacement de la carte et pourquoi la réparation coûte désormais trois fois plus cher.',
				'Préciser que vous acceptez de payer le prix convenu pour changer l’écran et demander si le remplacement de la carte peut attendre.',
			],
			de: [
				'Herausfinden, woran der Techniker erkannt hat, dass die Platine ausgetauscht werden muss, und warum die Reparatur nun dreimal so viel kostet.',
				'Erklären, dass Sie den vereinbarten Preis für den Austausch des Bildschirms zahlen möchten, und klären, ob der Austausch der Platine warten kann.',
			],
			it: [
				'Capire da cosa il tecnico ha dedotto che va sostituita la scheda e perché ora la riparazione costa il triplo.',
				'Spiegare che puoi pagare il prezzo concordato per sostituire lo schermo e capire se il cambio della scheda può aspettare.',
			],
			tr: [
				'Tamircinin devre kartının değişmesi gerektiğini nasıl anladığını ve onarımın artık neden üç katına mal olduğunu öğrenmek.',
				'Ekran değişimi için başta konuşulan ücreti ödemeye hazır olduğunuzu söylemek ve devre kartı değişiminin bekleyip bekleyemeyeceğini öğrenmek.',
			],
			ru: [
				'Выяснить, по каким признакам мастер решил, что плату нужно заменить, и почему ремонт теперь стоит втрое дороже.',
				'Сказать, что вы готовы оплатить замену экрана по первоначальной цене, и выяснить, можно ли отложить замену платы.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe a fault, ask about the price and warranty and avoid being cheated',
			es: 'Describir una avería, preguntar por el precio y la garantía y evitar que te engañen',
			fr: 'Décrire une panne, vous renseigner sur le prix et la garantie et éviter de vous faire avoir',
			de: 'Einen Defekt beschreiben, nach Preis und Garantie fragen und sich nicht übers Ohr hauen lassen',
			it: 'Descrivere un guasto, chiedere del prezzo e della garanzia ed evitare di farti imbrogliare',
			tr: 'Arızayı anlatmak, fiyatı ve garantiyi sormak ve kandırılmamak',
			ru: 'Описывать поломку, спрашивать о цене и гарантии и не давать себя обмануть',
		}),
		systemPrompt:
			"The participant left their phone with a cracked screen at a small repair shop and has come back for it. You play the repair technician, with a consistent personality, holding the phone in pieces. Tell them the bad news: not only the screen but also the board needs replacing, and it will cost three times as much as agreed. You decide whether this is true or an attempt to overcharge, and keep it consistent. React to the participant's questions about the fault, the price and the warranty and to their decision. Do not decide for the participant what they do. Stay in character.",
	},*/
	/*{
		slug: 'damaged-delivery',
		medals: {
			A1: 'damaged-delivery/A1.webp',
			A2: 'damaged-delivery/A2.webp',
			B1: 'damaged-delivery/B1.webp',
			B2: 'damaged-delivery/B2.webp',
			C1: 'damaged-delivery/C1.webp',
		},
		groupSlug: 'tech-services',
		title: localized({
			en: 'A Damaged Parcel',
			es: 'Un paquete dañado',
			fr: 'Un colis abîmé',
			de: 'Ein beschädigtes Paket',
			it: 'Un pacco danneggiato',
			tr: 'Hasarlı paket',
			ru: 'Мятая посылка',
		}),
		description: localized({
			en: 'A courier is at your door with a dented box and asks whether you’ll accept the parcel as it is or refuse it.',
			es: 'Un repartidor está en tu puerta con una caja abollada y te pregunta si aceptas el paquete tal como está o lo rechazas.',
			fr: 'Un livreur est à votre porte avec un carton cabossé et vous demande si vous acceptez le colis en l’état ou si vous le refusez.',
			de: 'Ein Kurier steht mit einem eingedellten Karton vor Ihrer Tür und fragt, ob Sie das Paket so annehmen oder ablehnen.',
			it: 'Un corriere è alla tua porta con una scatola ammaccata e ti chiede se accetti il pacco così com’è o lo rifiuti.',
			tr: 'Kapınızda ezik bir kutuyla bir kurye var ve paketi olduğu gibi mi alacağınızı yoksa reddedecek misiniz diye soruyor.',
			ru: 'Курьер стоит у двери с помятой коробкой и спрашивает, примете ли вы посылку как есть или откажетесь.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The courier offers to record the damage before asking for a signature',
			es: 'Por ejemplo: el mensajero propone dejar constancia de los daños antes de pedir la firma',
			fr: 'Par exemple : le livreur propose de consigner les dégâts avant de demander une signature',
			de: 'Zum Beispiel: Der Kurier bietet an, den Schaden festzuhalten, bevor er um eine Unterschrift bittet',
			it: 'Per esempio: il corriere propone di annotare i danni prima di chiedere la firma',
			tr: 'Örneğin: kurye imza istemeden önce hasarı kayda geçirmeyi öneriyor',
			ru: 'Например: курьер предлагает внести описание повреждений в отчёт о доставке, прежде чем просить подпись',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out whether you can accept the parcel with a note about the dented box and where you can find the damage record later.',
				'Tell the courier you’re refusing the parcel because of the dented box and find out how the seller will be notified.',
			],
			es: [
				'Averiguar si puedes aceptar el paquete dejando constancia de que la caja está abollada y dónde podrás consultar después el registro del daño.',
				'Decirle al repartidor que rechazas el paquete por el golpe en la caja y averiguar cómo se enterará el vendedor del rechazo.',
			],
			fr: [
				'Savoir si vous pouvez accepter le colis avec une mention du carton enfoncé et où retrouver ensuite la trace du dommage.',
				'Dire au livreur que vous refusez le colis à cause du carton enfoncé et demander comment le vendeur sera averti du refus.',
			],
			de: [
				'Klären, ob Sie das Paket mit einem Vermerk über den eingedrückten Karton annehmen können und wo Sie den Schadensvermerk später finden.',
				'Dem Zusteller sagen, dass Sie das Paket wegen des eingedrückten Kartons ablehnen, und klären, wie der Verkäufer darüber informiert wird.',
			],
			it: [
				'Capire se puoi accettare il pacco segnalando che la scatola è ammaccata e dove potrai ritrovare la segnalazione del danno.',
				'Dire al corriere che rifiuti il pacco perché la scatola è ammaccata e capire come verrà avvisato il venditore.',
			],
			tr: [
				'Ezilmiş kutuyla ilgili kayıt düşülerek paketi teslim alıp alamayacağınızı ve hasar kaydını daha sonra nerede bulabileceğinizi öğrenmek.',
				'Kuryeye ezilmiş kutu nedeniyle paketi teslim almayacağınızı söylemek ve satıcının bu durumdan nasıl haberdar edileceğini öğrenmek.',
			],
			ru: [
				'Узнать, можно ли принять посылку с отметкой о помятой коробке и где потом найти запись о повреждении.',
				'Сказать курьеру, что вы отказываетесь от посылки из-за помятой коробки, и выяснить, как продавец узнает об отказе.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe damage and stand up for your rights as a customer',
			es: 'Describir daños y defender tus derechos como cliente',
			fr: 'Décrire des dégâts et défendre vos droits de client',
			de: 'Schäden beschreiben und Ihre Rechte als Kunde vertreten',
			it: 'Descrivere i danni e difendere i tuoi diritti di cliente',
			tr: 'Hasarları anlatmak ve müşteri haklarınızı savunmak',
			ru: 'Описывать повреждения и отстаивать свои права покупателя',
		}),
		systemPrompt:
			"The participant is at home and has just opened the front door to a courier holding a visibly dented box. The opening sceneUpdate's visual shows the open door with the participant inside and the courier outside; include the courier's npcId in participants. Opening the door is the only predefined participant action; do not decide anything else for them. You play the courier, with a consistent personality and a busy schedule. Point out the damage and ask whether they accept the parcel as it is or refuse it. React to the participant's questions and decisions, and explain the delivery company's procedure as a real courier would. Stay in character.",
	},*/
	/*{
		slug: 'courier-lost',
		medals: {
			A1: 'courier-lost/A1.webp',
			A2: 'courier-lost/A2.webp',
			B1: 'courier-lost/B1.webp',
			B2: 'courier-lost/B2.webp',
			C1: 'courier-lost/C1.webp',
		},
		groupSlug: 'tech-services',
		title: localized({
			en: 'A Lost Courier',
			es: 'Un repartidor perdido',
			fr: 'Un livreur perdu',
			de: 'Ein Kurier findet die Adresse nicht',
			it: 'Un corriere che si è perso',
			tr: 'Kaybolan kurye',
			ru: 'Курьер не может найти дом',
		}),
		description: localized({
			en: 'You step out into the courtyard and see a confused courier with a parcel: he is looking for building 12 and can’t find entrance three.',
			es: 'Sales al patio y ves a un repartidor desorientado con un paquete: busca el edificio 12 y no encuentra el portal tres.',
			fr: 'Vous sortez dans la cour et voyez un livreur désorienté avec un colis : il cherche le bâtiment 12 et ne trouve pas l’entrée trois.',
			de: 'Sie gehen in den Hof und sehen einen ratlosen Kurier mit einem Paket: Er sucht Haus 12 und findet den Eingang drei nicht.',
			it: 'Esci in cortile e vedi un corriere disorientato con un pacco: cerca il palazzo 12 e non trova la scala tre.',
			tr: 'Avluya çıkıyorsunuz ve elinde paketle şaşkın bir kurye görüyorsunuz: 12 numaralı binayı arıyor ve üçüncü girişi bulamıyor.',
			ru: 'Вы выходите во двор и видите растерянного курьера с посылкой: он ищет дом 12 и никак не найдёт третий подъезд.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The courier says the navigation app led to the wrong courtyard and asks how to recognise the right entrance',
			es: 'Por ejemplo: el mensajero dice que el navegador lo llevó al patio equivocado y pregunta cómo reconocer el portal correcto',
			fr: 'Par exemple : le livreur dit que son GPS l’a mené dans la mauvaise cour et demande comment reconnaître la bonne entrée',
			de: 'Zum Beispiel: Der Kurier sagt, dass ihn das Navi in den falschen Hof geführt hat, und fragt, woran er den richtigen Eingang erkennt',
			it: 'Per esempio: il corriere dice che il navigatore lo ha mandato nel cortile sbagliato e chiede come riconoscere l’ingresso giusto',
			tr: 'Örneğin: kurye navigasyonun kendisini yanlış avluya götürdüğünü söylüyor ve doğru girişi nasıl tanıyacağını soruyor',
			ru: 'Например: курьер говорит, что навигатор привёл его в соседний двор, и спрашивает, как узнать нужный подъезд',
		}),
		conversationGoals: localizedList({
			en: [
				'Work out whether the courier is looking for building 12 in the right courtyard by checking the street name and entrance number on the delivery address with him.',
				'Suggest that the courier ask the recipient which side of building 12 entrance three is on and what landmark would help identify it.',
			],
			es: [
				'Averiguar si el repartidor busca el edificio 12 en el patio correcto comprobando con él el nombre de la calle y el número de portal que figuran en la dirección.',
				'Proponerle al repartidor que pregunte al destinatario en qué lado del edificio 12 está el portal tres y qué referencia le ayudaría a reconocerlo.',
			],
			fr: [
				'Savoir si le livreur cherche l’immeuble 12 dans la bonne cour en vérifiant avec lui le nom de la rue et le numéro de l’entrée qui figurent dans l’adresse de livraison.',
				'Proposer au livreur de demander au destinataire de quel côté de l’immeuble 12 se trouve l’entrée trois et quel repère permet de la reconnaître.',
			],
			de: [
				'Klären, ob der Zusteller im richtigen Hof nach Haus 12 sucht, indem Sie mit ihm den Straßennamen und die Eingangsnummer in der Lieferadresse abgleichen.',
				'Dem Zusteller vorschlagen, beim Empfänger nachzufragen, auf welcher Seite von Haus 12 der dritte Eingang liegt und woran er zu erkennen ist.',
			],
			it: [
				'Capire se il corriere sta cercando il numero 12 nel cortile giusto controllando con lui il nome della via e il numero dell’ingresso indicati nell’indirizzo.',
				'Proporre al corriere di chiedere al destinatario su quale lato dell’edificio 12 si trova l’ingresso tre e quale punto di riferimento aiuta a riconoscerlo.',
			],
			tr: [
				'Teslimat adresindeki sokak adını ve giriş numarasını kuryeyle birlikte kontrol edip 12 numaralı binayı doğru avluda arayıp aramadığını anlamak.',
				'Kuryeye, üçüncü girişin 12 numaralı binanın hangi tarafında olduğunu ve onu hangi işaretten tanıyabileceğini alıcıya sormasını önermek.',
			],
			ru: [
				'Выяснить, в нужном ли дворе курьер ищет дом 12, сверив с ним название улицы и номер подъезда в адресе доставки.',
				'Предложить курьеру уточнить у получателя, с какой стороны дома 12 находится третий подъезд и по какому ориентиру его найти.',
			],
		}),
		trainedSkills: localized({
			en: 'Give directions and describe the surroundings',
			es: 'Indicar el camino y describir el entorno',
			fr: 'Indiquer le chemin et décrire les lieux',
			de: 'Den Weg erklären und die Umgebung beschreiben',
			it: 'Indicare la strada e descrivere i dintorni',
			tr: 'Yol tarif etmek ve çevreyi anlatmak',
			ru: 'Объяснять дорогу и описывать местность',
		}),
		systemPrompt:
			"The participant steps out into the courtyard of their apartment block and sees a confused courier, a man, with a parcel. He asks whether they know where building 12 is, saying he cannot find entrance three. You play the courier, with a consistent personality and a busy schedule. You decide the layout of the courtyard and the details of the address and keep them consistent. React to the participant's directions and help. Do not decide for the participant what they do. Stay in character.",
	},*/
]
