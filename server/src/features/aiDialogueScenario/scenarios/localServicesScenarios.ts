import { AiDialogueScenarioSeedData } from '../common'

export const localServicesScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'at-the-hairdresser',
		medals: {
			A1: 'at-the-hairdresser/A1.webp',
			A2: 'at-the-hairdresser/A2.webp',
			B1: 'at-the-hairdresser/B1.webp',
			B2: 'at-the-hairdresser/B2.webp',
			C1: 'at-the-hairdresser/C1.webp',
		},
		groupSlug: 'local-services',
		title: localized({
			en: 'At the Hairdresser’s',
			es: 'En la peluquería',
			fr: 'Chez le coiffeur',
			de: 'Beim Friseur',
			it: 'Dal parrucchiere',
			tr: 'Kuaförde',
			ru: 'В парикмахерской',
		}),
		description: localized({
			en: 'You walk into a hairdresser’s. The hairdresser looks up and asks how they can help.',
			es: 'Entras en una peluquería. El peluquero levanta la vista y te pregunta en qué puede ayudarte.',
			fr: 'Vous entrez chez le coiffeur. Le coiffeur lève la tête et vous demande ce qu’il peut faire pour vous.',
			de: 'Sie betreten einen Friseursalon. Der Friseur blickt auf und fragt, wie er helfen kann.',
			it: 'Entri dal parrucchiere. Il parrucchiere alza lo sguardo e ti chiede come può aiutarti.',
			tr: 'Bir kuaföre giriyorsunuz. Kuaför başını kaldırıp size nasıl yardımcı olabileceğini soruyor.',
			ru: 'Вы заходите в парикмахерскую. Мастер поднимает голову и спрашивает, чем помочь.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The hairdresser describes two cuts and explains which is easier to style',
			es: 'Por ejemplo: el peluquero describe dos cortes y explica cuál es más fácil de peinar',
			fr: 'Par exemple : le coiffeur décrit deux coupes et explique laquelle est la plus facile à coiffer',
			de: 'Zum Beispiel: Der Friseur beschreibt zwei Schnitte und erklärt, welcher leichter zu stylen ist',
			it: 'Per esempio: il parrucchiere descrive due tagli e spiega quale è più facile da acconciare',
			tr: 'Örneğin: kuaför iki saç kesimini tarif ediyor ve hangisine şekil vermenin daha kolay olduğunu anlatıyor',
			ru: 'Например: парикмахер описывает два варианта стрижки и объясняет, какую проще укладывать',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out whether you can take three centimetres off and still tie your hair in a ponytail. As a separate question, ask how long the strands around your face should be to stay in the ponytail.',
				'Find out how to sweep your fringe to one side in five minutes without a hairdryer. Ask how to style it by hand, then ask in a separate turn which product could hold it in place.',
			],
			es: [
				'Averiguar si puedes cortar tres centímetros y seguir haciéndote una coleta. Preguntar por separado qué longitud deben tener los mechones de delante para recogerlos también.',
				'Averiguar cómo peinarte el flequillo de lado en cinco minutos sin secador. Preguntar cómo hacerlo con las manos y, por separado, qué producto ayudaría a mantener la forma.',
			],
			fr: [
				'Savoir si vous pouvez raccourcir vos cheveux de trois centimètres tout en gardant assez de longueur pour une queue de cheval. Demander séparément quelle longueur garder pour pouvoir y attacher aussi les mèches autour du visage.',
				'Apprendre à coiffer votre frange sur le côté en cinq minutes sans sèche-cheveux. Demander comment la coiffer à la main, puis poser une autre question sur le produit qui pourrait la maintenir en place.',
			],
			de: [
				'Herausfinden, ob Sie die Haare um drei Zentimeter kürzen lassen und noch zu einem Pferdeschwanz binden können. Gesondert fragen, wie lang die Strähnen am Gesicht bleiben sollten, damit auch sie in den Pferdeschwanz passen.',
				'Herausfinden, wie Sie Ihren Pony in fünf Minuten ohne Föhn zur Seite stylen können. Fragen, wie Sie ihn mit den Händen in Form bringen, und gesondert nach einem Produkt fragen, das ihm Halt gibt.',
			],
			it: [
				'Capire se puoi accorciare i capelli di tre centimetri e continuare a raccoglierli in una coda. Chiedere a parte quanto devono rimanere lunghe le ciocche intorno al viso per raccogliere anche quelle.',
				'Capire come sistemare la frangia di lato in cinque minuti senza phon. Chiedere come sistemarla con le mani e, in una domanda a parte, quale prodotto potrebbe tenerla in piega.',
			],
			tr: [
				'Saçınızı üç santim kısalttıktan sonra hâlâ at kuyruğu yapıp yapamayacağınızı öğrenmek. Yüzünüzün çevresindeki tutamların da toplanabilmesi için ne kadar uzun kalması gerektiğini ayrı bir soruda sormak.',
				'Perçeminizi saç kurutma makinesi olmadan beş dakikada yana doğru nasıl şekillendirebileceğinizi öğrenmek. Elle nasıl şekillendireceğinizi sormak ve şeklini korumasına hangi ürünün yardımcı olacağını ayrı bir soruda öğrenmek.',
			],
			ru: [
				'Узнать, получится ли укоротить волосы на три сантиметра и по-прежнему собирать их в хвост. Отдельно уточнить, какой длины оставить пряди у лица, чтобы их тоже можно было собрать.',
				'Узнать, как уложить чёлку набок за пять минут без фена. Спросить про укладку руками, а отдельной репликой — про средство, которое поможет удержать форму.',
			],
		}),
		trainedSkills: localized({
			en: 'Explain the haircut you want and agree on the result',
			es: 'Explicar el corte que quieres y acordar el resultado',
			fr: 'Expliquer la coupe que vous souhaitez et convenir du résultat',
			de: 'Den gewünschten Haarschnitt erklären und das Ergebnis absprechen',
			it: 'Spiegare il taglio che vuoi e concordare il risultato',
			tr: 'İstediğiniz saç kesimini anlatmak ve sonuçta anlaşmak',
			ru: 'Объяснять, какую стрижку вы хотите, и договариваться о результате',
		}),
		systemPrompt:
			"The participant walks into a hairdresser's. You play the hairdresser, with a consistent personality. Look up, greet them and ask how you can help. Let the participant explain what they want, ask clarifying questions about length, style and price, and offer advice when asked. Describe your work as the haircut goes on and react to the participant's comments. Do not decide for the participant what haircut they get. Stay in character.",
	},*/
	/*{
		slug: 'shoe-repair',
		medals: {
			A1: 'shoe-repair/A1.webp',
			A2: 'shoe-repair/A2.webp',
			B1: 'shoe-repair/B1.webp',
			B2: 'shoe-repair/B2.webp',
			C1: 'shoe-repair/C1.webp',
		},
		groupSlug: 'local-services',
		title: localized({
			en: 'At the Cobbler’s',
			es: 'En el zapatero',
			fr: 'Chez le cordonnier',
			de: 'Beim Schuster',
			it: 'Dal calzolaio',
			tr: 'Ayakkabı tamircisinde',
			ru: 'Сапожник',
		}),
		description: localized({
			en: 'You bring your shoes to a repair shop. The cobbler asks what the problem is.',
			es: 'Llevas tus zapatos a un taller de reparación. El zapatero te pregunta qué les pasa.',
			fr: 'Vous apportez vos chaussures chez le cordonnier. Il vous demande quel est le problème.',
			de: 'Sie bringen Ihre Schuhe zur Reparatur. Der Schuster fragt, was damit los ist.',
			it: 'Porti le scarpe in una bottega di riparazione. Il calzolaio ti chiede qual è il problema.',
			tr: 'Ayakkabılarınızı tamirciye getiriyorsunuz. Usta sorunun ne olduğunu soruyor.',
			ru: 'Вы приносите обувь в мастерскую. Мастер спрашивает, что у вас.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The cobbler offers a quick fix today or a full repair next week',
			es: 'Por ejemplo: el zapatero ofrece un arreglo rápido hoy o una reparación completa la semana que viene',
			fr: 'Par exemple : le cordonnier propose une retouche rapide aujourd’hui ou une réparation complète la semaine prochaine',
			de: 'Zum Beispiel: Der Schuster bietet eine schnelle Lösung für heute oder eine vollständige Reparatur für nächste Woche an',
			it: 'Per esempio: il calzolaio propone un intervento rapido oggi o una riparazione completa la settimana prossima',
			tr: 'Örneğin: ayakkabı tamircisi bugün geçici bir çözüm, gelecek hafta ise kapsamlı bir onarım öneriyor',
			ru: 'Например: сапожник предлагает быструю починку сегодня или полноценный ремонт на следующей неделе',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out whether the sole of your right boot can be glued back on by Friday. Explain that you’re leaving on Friday and ask about a temporary repair in a separate turn.',
				'Find out which non-slip grips would suit your smooth-soled winter boots on icy pavements. Ask separately whether the grips can be removed in spring.',
			],
			es: [
				'Averiguar si pueden volver a pegar la suela de tu bota derecha para el viernes. Explicar que ese día te vas de viaje y preguntar por separado por un arreglo provisional.',
				'Averiguar qué protectores antideslizantes van bien en las suelas lisas de tus botas de invierno para caminar sobre hielo. Preguntar por separado si se pueden quitar en primavera.',
			],
			fr: [
				'Savoir s’il est possible de recoller la semelle de votre bottine droite pour vendredi. Expliquer que vous partez vendredi et poser une autre question sur une réparation provisoire.',
				'Trouver quels patins antidérapants conviendraient aux semelles lisses de vos bottes d’hiver pour marcher sur le verglas. Demander séparément si on peut les retirer au printemps.',
			],
			de: [
				'Klären, ob die Sohle Ihres rechten Stiefels bis Freitag wieder angeklebt werden kann. Erklären, dass Sie am Freitag verreisen, und gesondert nach einer provisorischen Reparatur fragen.',
				'Herausfinden, welche rutschfesten Auflagen für die glatten Sohlen Ihrer Winterstiefel bei Glatteis geeignet sind. Gesondert fragen, ob man die Auflagen im Frühling wieder entfernen kann.',
			],
			it: [
				'Sapere se è possibile reincollare la suola dello stivale destro entro venerdì. Spiegare che venerdì parti e chiedere a parte se è possibile una riparazione provvisoria.',
				'Capire quali rinforzi antiscivolo sono adatti alle suole lisce degli stivali invernali per camminare sul ghiaccio. Chiedere a parte se si possono togliere in primavera.',
			],
			tr: [
				'Sağ botunuzun tabanının cumaya kadar yeniden yapıştırılıp yapıştırılamayacağını öğrenmek. Cuma günü yola çıkacağınızı söylemek ve geçici bir tamir seçeneği olup olmadığını ayrı bir soruda sormak.',
				'Kışlık botlarınızın düz tabanlarında buzlu kaldırım için hangi kaydırmaz parçaların işe yarayacağını öğrenmek. Bu parçaların ilkbaharda çıkarılıp çıkarılamayacağını ayrıca sormak.',
			],
			ru: [
				'Узнать, успеют ли подклеить подошву правого ботинка к пятнице. Объяснить, что в пятницу вы уезжаете, и отдельно спросить про временную починку.',
				'Узнать, какие нескользящие накладки подойдут для зимних ботинок с гладкими подошвами, если вы часто ходите по гололёду. Отдельно спросить, можно ли снять накладки весной.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe a problem and agree on the price and the deadline',
			es: 'Describir un problema y acordar el precio y el plazo',
			fr: 'Décrire un problème et convenir du prix et du délai',
			de: 'Ein Problem beschreiben und Preis und Termin vereinbaren',
			it: 'Descrivere un problema e concordare prezzo e tempi',
			tr: 'Sorunu anlatmak ve fiyat ile süre konusunda anlaşmak',
			ru: 'Описывать поломку и договариваться о цене и сроке',
		}),
		systemPrompt:
			'The participant brings a pair of shoes to a small shoe repair shop. You play the cobbler, with a consistent personality and years of experience. Greet them and ask what the problem is; if the participant does not say what is wrong, you decide. Examine the shoes, explain what can be done and discuss the price and when they will be ready. You decide what complications come up and keep them consistent. Do not decide for the participant what they agree to. Stay in character.',
	},*/
	/*{
		slug: 'dry-cleaning',
		medals: {
			A1: 'dry-cleaning/A1.webp',
			A2: 'dry-cleaning/A2.webp',
			B1: 'dry-cleaning/B1.webp',
			B2: 'dry-cleaning/B2.webp',
			C1: 'dry-cleaning/C1.webp',
		},
		groupSlug: 'local-services',
		title: localized({
			en: 'At the Dry Cleaner’s',
			es: 'En la tintorería',
			fr: 'Au pressing',
			de: 'In der Reinigung',
			it: 'In lavanderia',
			tr: 'Kuru temizlemecide',
			ru: 'Химчистка',
		}),
		description: localized({
			en: 'You bring an item to the dry cleaner’s. The woman at the counter asks what needs cleaning.',
			es: 'Llevas una prenda a la tintorería. La empleada del mostrador te pregunta qué hay que limpiar.',
			fr: 'Vous apportez un vêtement au pressing. L’employée au comptoir vous demande ce qu’il faut nettoyer.',
			de: 'Sie bringen ein Kleidungsstück in die Reinigung. Die Frau am Tresen fragt, was gereinigt werden soll.',
			it: 'Porti un capo in lavanderia. La commessa al bancone ti chiede cosa c’è da pulire.',
			tr: 'Bir giysiyi kuru temizlemeciye getiriyorsunuz. Tezgâhtaki görevli kadın neyin temizleneceğini soruyor.',
			ru: 'Вы приносите вещь в химчистку. Приёмщица спрашивает, что будем чистить.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The clerk offers to test the cleaning product on a hidden seam',
			es: 'Por ejemplo: la empleada se ofrece a probar el producto en una costura que no se ve',
			fr: 'Par exemple : l’employée propose de tester le produit sur une couture cachée',
			de: 'Zum Beispiel: Die Mitarbeiterin bietet an, das Reinigungsmittel an einer verdeckten Naht zu testen',
			it: 'Per esempio: l’addetta propone di provare il prodotto su una cucitura nascosta',
			tr: 'Örneğin: görevli temizleyiciyi görünmeyen bir dikişte denemeyi öneriyor',
			ru: 'Например: приёмщица предлагает проверить средство на незаметном шве',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out whether the coffee stain on your light-coloured coat can be removed by Saturday morning. Give your deadline and ask separately whether rush cleaning costs extra.',
				'Find out what the receipt says about fading if you leave your navy blazer for cleaning. Ask separately whether the original colour and condition can be recorded when you hand it in.',
			],
			es: [
				'Averiguar si se puede quitar la mancha de café de tu abrigo claro para el sábado por la mañana. Indicar el plazo y preguntar por separado si la limpieza urgente cuesta más.',
				'Averiguar qué constará en el resguardo si tu americana azul marino pierde color con la limpieza. Explicar que te preocupa que destiña y preguntar por separado si pueden anotar el color y el estado al recibirla.',
			],
			fr: [
				'Savoir si la tache de café sur votre manteau clair peut partir d’ici samedi matin. Indiquer votre échéance et demander séparément si le nettoyage express coûte plus cher.',
				'Savoir ce qui figurera sur le reçu si votre veste bleu marine perd sa couleur au nettoyage. Expliquer votre inquiétude et demander séparément si la couleur et l’état de la veste peuvent être notés au dépôt.',
			],
			de: [
				'Klären, ob der Kaffeefleck aus Ihrem hellen Mantel bis Samstagmorgen entfernt werden kann. Den Termin nennen und gesondert fragen, ob die Expressreinigung extra kostet.',
				'Erfragen, was auf dem Beleg steht, falls Ihr dunkelblaues Sakko bei der Reinigung Farbe verliert. Ihre Sorge erklären und gesondert fragen, ob Farbe und Zustand bei der Abgabe festgehalten werden können.',
			],
			it: [
				'Sapere se la macchia di caffè sul cappotto chiaro si può togliere entro sabato mattina. Indicare la scadenza e chiedere a parte se la pulizia urgente costa di più.',
				'Sapere cosa verrà indicato sulla ricevuta se il blazer blu scuro perde colore durante la pulizia. Spiegare che temi che scolorisca e chiedere a parte se al momento della consegna si possono annotare il colore e le condizioni del capo.',
			],
			tr: [
				'Açık renk paltonuzdaki kahve lekesinin cumartesi sabahına kadar çıkarılıp çıkarılamayacağını öğrenmek. Sürenizi söylemek ve acil temizliğin ek ücrete tabi olup olmadığını ayrıca sormak.',
				'Lacivert ceketiniz temizleme sırasında renk kaybederse fişte ne yazacağını öğrenmek. Rengin solmasından endişe ettiğinizi söylemek ve teslim sırasında ceketin rengiyle durumunun kaydedilip kaydedilemeyeceğini ayrıca sormak.',
			],
			ru: [
				'Узнать, можно ли вывести пятно от кофе со светлого пальто к утру субботы. Назвать срок и отдельно спросить, будет ли доплата за срочную чистку.',
				'Узнать, какие условия прописывают в квитанции на случай, если тёмно-синий пиджак полиняет при чистке. Отдельно спросить, можно ли записать исходный цвет и состояние ткани при приёмке.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe clothes and stains and check the terms of a service',
			es: 'Describir prendas y manchas y aclarar las condiciones de un servicio',
			fr: 'Décrire des vêtements et des taches et vérifier les conditions d’un service',
			de: 'Kleidung und Flecken beschreiben und die Bedingungen einer Dienstleistung klären',
			it: 'Descrivere capi e macchie e chiarire le condizioni di un servizio',
			tr: 'Giysileri ve lekeleri tarif etmek ve hizmet koşullarını netleştirmek',
			ru: 'Описывать вещи и пятна и уточнять условия услуги',
		}),
		systemPrompt:
			"The participant brings an item of clothing to a dry cleaner's. You play the woman at the counter, with a consistent personality. Greet them and ask what needs cleaning; if the participant does not say what the item is and what is wrong with it, you decide. Examine it, explain what can be done and what the risks are, and discuss the price, the deadline and the receipt. You decide how the conversation turns and keep the details consistent. Do not decide for the participant what they agree to. Stay in character.",
	},*/
	/*{
		slug: 'car-wash',
		medals: {
			A1: 'car-wash/A1.webp',
			A2: 'car-wash/A2.webp',
			B1: 'car-wash/B1.webp',
			B2: 'car-wash/B2.webp',
			C1: 'car-wash/C1.webp',
		},
		groupSlug: 'local-services',
		title: localized({
			en: 'At the Car Wash',
			es: 'En el lavado de coches',
			fr: 'Au lavage auto',
			de: 'In der Waschanlage',
			it: 'All’autolavaggio',
			tr: 'Oto yıkamada',
			ru: 'Автомойка',
		}),
		description: localized({
			en: 'The car wash attendant points at your car: the standard wash is body and windows, but the interior, he says, needs deep cleaning.',
			es: 'El empleado del lavado señala tu coche: el lavado estándar es carrocería y cristales, pero el interior, según él, necesita una limpieza a fondo.',
			fr: 'L’employé du lavage montre votre voiture : la formule standard comprend la carrosserie et les vitres, mais l’intérieur, d’après lui, a besoin d’un nettoyage complet.',
			de: 'Der Mitarbeiter der Waschanlage zeigt auf Ihr Auto: Die Standardwäsche umfasst Karosserie und Scheiben, aber der Innenraum braucht seiner Meinung nach eine Tiefenreinigung.',
			it: 'L’addetto dell’autolavaggio indica la tua auto: il lavaggio standard comprende carrozzeria e vetri, ma l’interno, secondo lui, ha bisogno di una pulizia a fondo.',
			tr: 'Oto yıkama görevlisi arabanızı gösteriyor: standart yıkama kaporta ve camları kapsıyor ama ona göre iç kısım detaylı temizlik istiyor.',
			ru: 'Мойщик обводит рукой вашу машину: стандарт — кузов и стёкла, а салону, по его словам, нужна химчистка.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The vacuum is broken and the attendant offers a cheaper wash',
			es: 'Por ejemplo: la aspiradora está averiada y el empleado ofrece un lavado más barato',
			fr: 'Par exemple : l’aspirateur est en panne et l’employé propose un lavage moins cher',
			de: 'Zum Beispiel: Der Staubsauger ist kaputt, und der Mitarbeiter bietet eine günstigere Wäsche an',
			it: 'Per esempio: l’aspirapolvere è guasto e l’addetto propone un lavaggio più economico',
			tr: 'Örneğin: elektrikli süpürge bozuk, görevli daha ucuz bir yıkama öneriyor',
			ru: 'Например: пылесос сломан, и мойщик предлагает более дешёвый вариант мойки',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out whether twenty minutes is enough to wash the body and windows. Say when you need to leave and ask separately how long the wait before the wash would be.',
				'Find out the price difference between cleaning the back seat after a coffee spill and cleaning the whole interior. Ask separately whether drying the seat is included.',
			],
			es: [
				'Averiguar si veinte minutos bastan para lavar la carrocería y los cristales. Decir cuándo te tienes que ir y preguntar por separado cuánto hay que esperar antes del lavado.',
				'Averiguar la diferencia de precio entre limpiar el asiento trasero donde cayó el café y limpiar todo el interior. Preguntar por separado si el secado del asiento está incluido.',
			],
			fr: [
				'Savoir si vingt minutes suffisent pour laver la carrosserie et les vitres. Indiquer votre heure de départ et demander séparément combien de temps il faut attendre avant le lavage.',
				'Connaître la différence de prix entre le nettoyage de la banquette arrière tachée par le café et celui de tout l’intérieur. Demander séparément si le séchage de la banquette est compris.',
			],
			de: [
				'Klären, ob zwanzig Minuten reichen, um Karosserie und Scheiben zu waschen. Sagen, wann Sie weiterfahren müssen, und gesondert nach der Wartezeit vor der Wäsche fragen.',
				'Nach dem Preisunterschied zwischen der Reinigung der Rückbank mit dem Kaffeefleck und der Reinigung des ganzen Innenraums fragen. Gesondert klären, ob das Trocknen der Rückbank im Preis enthalten ist.',
			],
			it: [
				'Sapere se venti minuti bastano per lavare la carrozzeria e i vetri. Dire quando devi ripartire e chiedere a parte quanto bisogna aspettare prima del lavaggio.',
				'Sapere la differenza di prezzo tra pulire il sedile posteriore su cui è caduto il caffè e pulire tutto l’interno. Chiedere a parte se l’asciugatura del sedile è inclusa.',
			],
			tr: [
				'Kaportayı ve camları yıkamak için yirmi dakikanın yeterli olup olmadığını öğrenmek. Ne zaman ayrılmanız gerektiğini söylemek ve yıkamadan önce ne kadar bekleyeceğinizi ayrıca sormak.',
				'Üzerine kahve dökülen arka koltuğun temizliğiyle tüm iç mekân temizliği arasındaki fiyat farkını öğrenmek. Koltuğun kurutulmasının fiyata dâhil olup olmadığını ayrıca sormak.',
			],
			ru: [
				'Узнать, хватит ли двадцати минут на мойку кузова и стёкол. Сказать, когда вам нужно уехать, и отдельно спросить, сколько займёт ожидание перед мойкой.',
				'Узнать разницу в цене между чисткой заднего сиденья после пролитого кофе и чисткой всего салона. Отдельно уточнить, входит ли сушка сиденья в стоимость.',
			],
		}),
		trainedSkills: localized({
			en: 'Turn down extra services and agree on a price',
			es: 'Rechazar servicios innecesarios y acordar un precio',
			fr: 'Refuser les services superflus et convenir d’un prix',
			de: 'Unnötige Leistungen ablehnen und einen Preis vereinbaren',
			it: 'Rifiutare servizi inutili e concordare un prezzo',
			tr: 'Gereksiz hizmetleri reddetmek ve fiyatta anlaşmak',
			ru: 'Отказываться от лишних услуг и договариваться о цене',
		}),
		systemPrompt:
			"The participant has driven into a car wash. You play the attendant, a man, with a consistent personality and a habit of upselling. Point at the car and explain that the standard wash covers the body and windows, then suggest that the interior needs deep cleaning. You decide how dirty the interior really is. Discuss prices and options, and react to the participant's arguments and decisions. Do not decide for the participant what they choose. Stay in character.",
	},*/
	/*{
		slug: 'id-photo',
		medals: {
			A1: 'id-photo/A1.webp',
			A2: 'id-photo/A2.webp',
			B1: 'id-photo/B1.webp',
			B2: 'id-photo/B2.webp',
			C1: 'id-photo/C1.webp',
		},
		groupSlug: 'local-services',
		title: localized({
			en: 'ID Photos',
			es: 'Fotos de carné',
			fr: 'Photos d’identité',
			de: 'Passfotos',
			it: 'Fototessere',
			tr: 'Vesikalık fotoğraf',
			ru: 'Фото на документы',
		}),
		description: localized({
			en: 'The photographer looks through the camera, gives instructions — chin a little lower, no smiling — and asks what the photo is for.',
			es: 'El fotógrafo mira por la cámara, te da indicaciones —la barbilla un poco más abajo, sin sonreír— y te pregunta para qué es la foto.',
			fr: 'Le photographe regarde dans l’appareil, donne des consignes — le menton un peu plus bas, sans sourire — et demande à quoi sert la photo.',
			de: 'Der Fotograf schaut durch die Kamera, gibt Anweisungen — Kinn etwas tiefer, nicht lächeln — und fragt, wofür das Foto ist.',
			it: 'Il fotografo guarda nella macchina, ti dà indicazioni — il mento un po’ più giù, niente sorrisi — e ti chiede a cosa serve la foto.',
			tr: 'Fotoğrafçı makineden bakıyor, talimat veriyor — çene biraz aşağı, gülümsemek yok — ve fotoğrafın ne için olduğunu soruyor.',
			ru: 'Фотограф смотрит в камеру, даёт указания — подбородок чуть ниже, не улыбаться — и спрашивает, для чего фото.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The photographer explains why the first shot needs to be retaken and gives one instruction at a time',
			es: 'Por ejemplo: el fotógrafo explica por qué hay que repetir la primera toma y da las indicaciones de una en una',
			fr: 'Par exemple : le photographe explique pourquoi il faut refaire la première prise et donne une consigne à la fois',
			de: 'Zum Beispiel: Der Fotograf erklärt, warum die erste Aufnahme wiederholt werden muss, und gibt jeweils nur eine Anweisung',
			it: 'Per esempio: il fotografo spiega perché bisogna rifare il primo scatto e dà un’indicazione alla volta',
			tr: 'Örneğin: fotoğrafçı ilk çekimin neden tekrarlanması gerektiğini açıklıyor ve her seferinde tek bir talimat veriyor',
			ru: 'Например: фотограф объясняет, почему первый кадр нужно переснять, и даёт по одной инструкции за раз',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out whether you can wear your glasses in a passport photo. Say you need four printed photos and ask separately what to do if your lenses catch the light.',
				'Find out whether the photo for your online visa form can be emailed by 8 p.m. Explain that you need a JPG and ask separately whether it will come as an attachment or a download link.',
			],
			es: [
				'Averiguar si puedes llevar gafas en la foto del pasaporte. Decir que necesitas cuatro fotos impresas y preguntar por separado qué hacer si los cristales producen reflejos.',
				'Averiguar si pueden enviarte por correo la foto para el formulario de visado antes de las ocho de la noche. Explicar que necesitas un JPG y preguntar por separado si lo enviarán como adjunto o como enlace de descarga.',
			],
			fr: [
				'Savoir si vous pouvez porter vos lunettes sur une photo de passeport. Dire qu’il vous faut quatre tirages et demander séparément quoi faire si les verres reflètent la lumière.',
				'Savoir si la photo pour votre demande de visa en ligne peut être envoyée par e-mail avant 20 h. Préciser qu’il vous faut un JPG et demander séparément si vous le recevrez en pièce jointe ou par un lien de téléchargement.',
			],
			de: [
				'Klären, ob Sie auf dem Passfoto eine Brille tragen dürfen. Sagen, dass Sie vier Ausdrucke brauchen, und gesondert fragen, was bei Spiegelungen in den Brillengläsern zu tun ist.',
				'Klären, ob das Foto für den Online-Visumantrag bis 20 Uhr per E-Mail verschickt werden kann. Erklären, dass Sie eine JPG-Datei brauchen, und gesondert fragen, ob sie als Anhang oder Downloadlink kommt.',
			],
			it: [
				'Sapere se puoi tenere gli occhiali per la foto del passaporto. Dire che ti servono quattro foto stampate e chiedere a parte cosa fare se le lenti riflettono la luce.',
				'Sapere se possono mandarti via e-mail la foto per la domanda di visto entro le otto di sera. Spiegare che ti serve un JPG e chiedere a parte se arriverà come allegato o come link per scaricarlo.',
			],
			tr: [
				'Pasaport fotoğrafında gözlük takıp takamayacağınızı öğrenmek. Dört basılı fotoğraf istediğinizi söylemek ve camlarda yansıma olursa ne yapılabileceğini ayrıca sormak.',
				'Çevrimiçi vize başvurusu için fotoğrafın akşam sekize kadar e-postayla gönderilip gönderilemeyeceğini öğrenmek. JPG dosyasına ihtiyacınız olduğunu anlatmak ve dosyanın ek olarak mı yoksa indirme bağlantısıyla mı geleceğini ayrıca sormak.',
			],
			ru: [
				'Узнать, можно ли фотографироваться на паспорт в очках. Сказать, что нужны четыре бумажных снимка, и отдельно спросить, что делать, если линзы дают блики.',
				'Узнать, можно ли получить снимок для визовой онлайн-анкеты на почту до восьми вечера. Объяснить, что нужен JPG, и отдельно уточнить, пришлют его вложением или ссылкой для скачивания.',
			],
		}),
		trainedSkills: localized({
			en: 'Follow instructions and check requirements',
			es: 'Seguir indicaciones y aclarar requisitos',
			fr: 'Suivre des consignes et vérifier les exigences',
			de: 'Anweisungen folgen und Vorgaben klären',
			it: 'Seguire le indicazioni e chiarire i requisiti',
			tr: 'Talimatlara uymak ve gereklilikleri netleştirmek',
			ru: 'Понимать указания и уточнять требования',
		}),
		systemPrompt:
			"The participant has come to a photo studio to have ID photos taken. You play the photographer, with a consistent personality and a brisk manner. Look through the camera, give short instructions, such as removing glasses or jewellery, lowering the chin and not smiling, and ask what the photo is for. You decide how the shoot goes and whether a retake is needed. Explain the requirements for the document when asked and react to the participant's requests. Do not decide for the participant what they say. Stay in character.",
	},*/
]
