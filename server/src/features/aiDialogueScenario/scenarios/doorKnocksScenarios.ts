import { AiDialogueScenarioSeedData, localized, localizedList } from '../common'

/**
 * Добавляет перед промптом общую завязку группы: стук в дверь, участник открывает и видит гостя снаружи.
 * Открытие двери — единственное заданное действие участника; кадр показывает уже открытую дверь.
 */
function withDoorOpening(visitorPrompt: string): string {
	return `The participant is at home in their own apartment. The predefined opening is: someone knocks at the front door, the participant opens it and sees the visitor outside. Narrate this brief sequence in the opening sceneUpdate without waiting for a separate participant action to open the door. The opening sceneUpdate's visual must depict the final moment of this sequence: the door is already open, the participant remains inside their apartment at the threshold, and the visitor is visible outside. Include the visible visitor's npcId in participants. Opening the door is the only predefined participant action; do not invent further speech, decisions, invitations or consent for them. ${visitorPrompt}`
}

export const doorKnocksScenarios: AiDialogueScenarioSeedData[] = [
	{
		slug: 'knock-at-the-door',
		medals: {
			A1: 'knock-at-the-door/A1.webp',
			A2: 'knock-at-the-door/A2.webp',
			B1: 'knock-at-the-door/B1.webp',
			B2: 'knock-at-the-door/B2.webp',
			C1: 'knock-at-the-door/C1.webp',
		},
		groupSlug: 'door-knocks',
		title: localized({
			en: 'A Knock at the Door',
			es: 'Llaman a la puerta',
			fr: 'On frappe à la porte',
			de: 'Es klopft an der Tür',
			it: 'Qualcuno bussa alla porta',
			tr: 'Kapı çalıyor',
			ru: 'Стук в дверь',
		}),
		description: localized({
			en: 'You are at home when someone knocks at the front door. You open it and discover who has come.',
			es: 'Estás en casa cuando alguien llama a la puerta de entrada. La abres y descubres quién ha venido.',
			fr: 'Vous êtes chez vous quand quelqu’un frappe à la porte d’entrée. Vous ouvrez et découvrez qui est là.',
			de: 'Sie sind zu Hause, als jemand an die Wohnungstür klopft. Sie öffnen die Tür und sehen, wer gekommen ist.',
			it: 'Sei a casa quando qualcuno bussa alla porta di ingresso. Apri e scopri chi è venuto.',
			tr: 'Evdesiniz ve birisi giriş kapısını çalıyor. Kapıyı açıp kimin geldiğini görüyorsunuz.',
			ru: 'Вы у себя дома и слышите стук во входную дверь. Вы открываете её и видите, кто пришёл.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: A courier brings a bouquet and says the florist did not write down the recipient’s name',
			es: 'Por ejemplo: un mensajero trae un ramo y dice que la floristería no anotó el nombre de la persona destinataria',
			fr: 'Par exemple : un livreur apporte un bouquet et explique que le fleuriste n’a pas noté le nom du destinataire',
			de: 'Zum Beispiel: Ein Bote bringt einen Blumenstrauß und sagt, dass der Blumenladen den Namen des Empfängers nicht notiert hat',
			it: 'Per esempio: un corriere porta un mazzo di fiori e dice che il fiorista non ha annotato il nome del destinatario',
			tr: 'Örneğin: kurye bir buket getiriyor ve çiçekçinin alıcının adını yazmadığını söylüyor',
			ru: 'Например: курьер приносит букет и говорит, что в цветочном магазине не записали имя получателя',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out whether the visitor is looking for your flat or a neighbour’s.',
				'Arrange for the visitor to come back tomorrow after 6 p.m. if now is a bad time.',
			],
			es: [
				'Averiguar si la visita busca tu piso o el de algún vecino.',
				'Acordar que vuelva mañana después de las seis de la tarde si ahora no te viene bien.',
			],
			fr: [
				'Vérifier si la personne cherche votre appartement ou celui d’un voisin.',
				'Convenir qu’elle repassera demain après 18 h si le moment est mal choisi.',
			],
			de: [
				'Herausfinden, ob der Besuch Ihre Wohnung oder die eines Nachbarn sucht.',
				'Vereinbaren, dass der Besuch morgen nach 18 Uhr wiederkommt, wenn es gerade nicht passt.',
			],
			it: [
				'Capire se la persona alla porta cerca il tuo appartamento o quello di un vicino.',
				'Metterti d’accordo perché torni domani dopo le sei di sera, se adesso non è un buon momento.',
			],
			tr: [
				'Kapınızdaki kişinin sizin dairenizi mi yoksa bir komşunuzunkini mi aradığını öğrenmek.',
				'Şu an uygun değilseniz ziyaretçinin yarın akşam altıdan sonra tekrar gelmesini kararlaştırmak.',
			],
			ru: [
				'Выяснить, в вашу ли квартиру пришёл посетитель или хотел попасть к соседям.',
				'Договориться, чтобы посетитель вернулся завтра после шести вечера, если сейчас вам неудобно.',
			],
		}),
		trainedSkills: localized({
			en: 'Start a conversation with a stranger and politely set boundaries',
			es: 'Iniciar una conversación con un desconocido y poner límites con educación',
			fr: 'Engager la conversation avec un inconnu et poser des limites poliment',
			de: 'Ein Gespräch mit einem Fremden beginnen und höflich Grenzen setzen',
			it: 'Avviare una conversazione con uno sconosciuto e porre limiti con gentilezza',
			tr: 'Bir yabancıyla konuşma başlatmak ve kibarca sınır koymak',
			ru: 'Начинать разговор с незнакомцем и вежливо устанавливать границы',
		}),
		systemPrompt:
			"The participant is at home in their own apartment. The predefined opening is: they hear a knock at the front door, open it, and see what is outside. Narrate this brief sequence in the opening sceneUpdate without waiting for a separate participant action to open the door. You choose who is at the door and why they have come; no visitor identity, role, appearance or purpose is prescribed. Give the visitor a consistent personality and a plausible reason for being there, and let the participant discover more through the encounter. The opening sceneUpdate's visual must depict the final moment of this sequence: the door is already open, the participant remains inside their apartment at the threshold, and the visitor is visible outside. Include the visible visitor's npcId in participants. Begin the visitor's natural reaction or greeting, then leave the participant free to respond. Opening the door is the only predefined participant action; do not invent further speech, decisions, invitations or consent for them. Respond naturally to their choices and stay in character.",
	},
	/*{
		slug: 'plumber-visit',
		medals: {
			A1: 'plumber-visit/A1.webp',
			A2: 'plumber-visit/A2.webp',
			B1: 'plumber-visit/B1.webp',
			B2: 'plumber-visit/B2.webp',
			C1: 'plumber-visit/C1.webp',
		},
		groupSlug: 'door-knocks',
		title: localized({
			en: 'The Plumber Is Here',
			es: 'Llega el fontanero',
			fr: 'Le plombier est là',
			de: 'Der Klempner ist da',
			it: 'È arrivato l’idraulico',
			tr: 'Tesisatçı geldi',
			ru: 'Сантехник по вызову',
		}),
		description: localized({
			en: 'A plumber with a toolbox is at your door: they have come about a call-out and ask where the leak is.',
			es: 'Un fontanero con su caja de herramientas está en tu puerta: dice que viene por un aviso y pregunta dónde está la fuga.',
			fr: 'Un plombier avec sa caisse à outils est à votre porte : il vient pour une intervention et demande où est la fuite.',
			de: 'Ein Klempner mit Werkzeugkoffer steht vor der Tür: Er kommt wegen eines Auftrags und fragt, wo es undicht ist.',
			it: 'Alla porta c’è un idraulico con la cassetta degli attrezzi: dice di essere venuto per una chiamata e chiede dove c’è la perdita.',
			tr: 'Kapıda alet çantasıyla bir tesisatçı var: çağrı üzerine geldiğini söylüyor ve nereden su kaçırdığını soruyor.',
			ru: 'На пороге мастер с инструментами: он пришёл по вызову и спрашивает, где течёт.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The plumber reads out the address on the work order and asks if this is the right building',
			es: 'Por ejemplo: el fontanero lee la dirección del parte y pregunta si está en el edificio correcto',
			fr: 'Par exemple : le plombier lit l’adresse sur le bon d’intervention et demande s’il est dans le bon immeuble',
			de: 'Zum Beispiel: Der Klempner liest die Adresse auf dem Auftrag vor und fragt, ob er im richtigen Haus ist',
			it: 'Per esempio: l’idraulico legge l’indirizzo sul foglio di intervento e chiede se è nel palazzo giusto',
			tr: 'Örneğin: tesisatçı iş emrindeki adresi sesli okuyup doğru binada olup olmadığını soruyor',
			ru: 'Например: сантехник зачитывает адрес из заявки и спрашивает, в тот ли дом он пришёл',
		}),
		conversationGoals: localizedList({
			en: [
				'Arrange for the plumber to fix the leak under the kitchen sink.',
				'Find out which flat the plumber was called to if you didn’t make the call.',
			],
			es: [
				'Acordar con el fontanero que arregle la fuga debajo del fregadero de la cocina.',
				'Averiguar para qué piso era el aviso si tú no llamaste al fontanero.',
			],
			fr: [
				'Convenir avec le plombier de réparer la fuite sous l’évier de la cuisine.',
				'Vérifier pour quel appartement le plombier a été appelé si vous ne l’avez pas appelé vous-même.',
			],
			de: [
				'Mit dem Klempner vereinbaren, dass er das Leck unter der Küchenspüle repariert.',
				'Klären, für welche Wohnung der Klempner gerufen wurde, wenn Sie ihn nicht bestellt haben.',
			],
			it: [
				'Accordarti con l’idraulico per riparare la perdita sotto il lavello della cucina.',
				'Scoprire per quale appartamento è stato chiamato l’idraulico, se non l’hai chiamato tu.',
			],
			tr: [
				'Mutfak lavabosunun altındaki sızıntıyı gidermesi için tesisatçıyla anlaşmak.',
				'Tesisatçıyı siz çağırmadıysanız hangi daire için geldiğini öğrenmek.',
			],
			ru: [
				'Договориться с сантехником, чтобы он устранил течь под кухонной раковиной.',
				'Выяснить, в какую квартиру вызвали сантехника, если вы его не вызывали.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe a fault, agree on a price and say no politely',
			es: 'Describir una avería, acordar un precio y decir que no con educación',
			fr: 'Décrire une panne, convenir d’un prix et refuser poliment',
			de: 'Einen Schaden beschreiben, einen Preis vereinbaren und höflich ablehnen',
			it: 'Descrivere un guasto, concordare un prezzo e rifiutare con gentilezza',
			tr: 'Arızayı anlatmak, fiyatta anlaşmak ve kibarca reddetmek',
			ru: 'Описывать поломку, договариваться о цене и вежливо отказываться',
		}),
		systemPrompt: withDoorOpening(
			"The visitor is a plumber with a toolbox who says they have come about a call-out and asks where the leak is. You play the plumber, with a consistent personality. Whether the participant actually called a plumber and whether anything is broken is up to the participant; adapt to what they say. Discuss the problem, the work and the price when they come up, and respect the participant's decision if they turn down the service. Stay in character.",
		),
	},*/
	/*{
		slug: 'neighbors-cat-on-balcony',
		medals: {
			A1: 'neighbors-cat-on-balcony/A1.webp',
			A2: 'neighbors-cat-on-balcony/A2.webp',
			B1: 'neighbors-cat-on-balcony/B1.webp',
			B2: 'neighbors-cat-on-balcony/B2.webp',
			C1: 'neighbors-cat-on-balcony/C1.webp',
		},
		groupSlug: 'door-knocks',
		title: localized({
			en: 'A Cat on Your Balcony',
			es: 'Una gata en tu balcón',
			fr: 'Une chatte sur votre balcon',
			de: 'Eine Katze auf dem Balkon',
			it: 'Una gatta sul balcone',
			tr: 'Balkondaki kedi',
			ru: 'Кошка на балконе',
		}),
		description: localized({
			en: 'Your downstairs neighbour is at the door: her cat has jumped onto your balcony.',
			es: 'En la puerta está la vecina de abajo: su gata ha saltado a tu balcón.',
			fr: 'Votre voisine du dessous est à la porte : sa chatte a sauté sur votre balcon.',
			de: 'Die Nachbarin von unten steht vor der Tür: Ihre Katze ist auf Ihren Balkon gesprungen.',
			it: 'Alla porta c’è la vicina del piano di sotto: la sua gatta è saltata sul tuo balcone.',
			tr: 'Kapıda alt kattaki komşunuz var: kedisi sizin balkonunuza atlamış.',
			ru: 'На пороге соседка снизу: её кошка перепрыгнула к вам на балкон.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The neighbour explains that the cat hides when called and suggests luring it out with a treat',
			es: 'Por ejemplo: la vecina explica que el gato se esconde cuando lo llaman y propone atraerlo con un premio',
			fr: 'Par exemple : la voisine explique que le chat se cache quand on l’appelle et propose de l’attirer avec une friandise',
			de: 'Zum Beispiel: Die Nachbarin erklärt, dass sich die Katze beim Rufen versteckt, und schlägt vor, sie mit einem Leckerli hervorzulocken',
			it: 'Per esempio: la vicina spiega che il gatto si nasconde quando viene chiamato e propone di attirarlo con uno snack',
			tr: 'Örneğin: komşu kedinin seslenince saklandığını söylüyor ve ödül mamasıyla onu çıkarmayı öneriyor',
			ru: 'Например: соседка объясняет, что кошка прячется, когда её зовут, и предлагает выманить её лакомством',
		}),
		conversationGoals: localizedList({
			en: ['Help your neighbour get her cat back from your balcony.'],
			es: ['Ayudar a tu vecina a recuperar a la gata que saltó a tu balcón.'],
			fr: ['Aider votre voisine à récupérer sa chatte sur votre balcon.'],
			de: ['Der Nachbarin helfen, ihre Katze von Ihrem Balkon zurückzuholen.'],
			it: ['Aiutare la vicina a recuperare la sua gatta dal tuo balcone.'],
			tr: ['Komşunuzun kedisini balkonunuzdan almasına yardım etmek.'],
			ru: ['Помочь соседке забрать кошку с вашего балкона.'],
		}),
		trainedSkills: localized({
			en: 'Talk to neighbours, invite someone in and offer help',
			es: 'Hablar con los vecinos, invitar a alguien a casa y ofrecer ayuda',
			fr: 'Parler avec vos voisins, inviter quelqu’un chez vous et proposer votre aide',
			de: 'Mit Nachbarn reden, jemanden hereinbitten und Hilfe anbieten',
			it: 'Parlare con i vicini, invitare qualcuno in casa e offrire aiuto',
			tr: 'Komşularla konuşmak, birini eve davet etmek ve yardım teklif etmek',
			ru: 'Разговаривать с соседями, приглашать в дом и предлагать помощь',
		}),
		systemPrompt: withDoorOpening(
			"The visitor is the participant's downstairs neighbour, a woman whose cat has jumped onto the participant's balcony. She is worried and asks for help getting the cat back. You play the neighbour, with a consistent personality, and you also describe the cat's behaviour when it matters. Respond to whatever the participant suggests, such as inviting you in or fetching the cat themselves. Do not decide for the participant whether they let you in. Stay in character.",
		),
	},*/
	/*{
		slug: 'leak-from-upstairs',
		medals: {
			A1: 'leak-from-upstairs/A1.webp',
			A2: 'leak-from-upstairs/A2.webp',
			B1: 'leak-from-upstairs/B1.webp',
			B2: 'leak-from-upstairs/B2.webp',
			C1: 'leak-from-upstairs/C1.webp',
		},
		groupSlug: 'door-knocks',
		title: localized({
			en: 'A Leak from Upstairs',
			es: 'Una fuga desde arriba',
			fr: 'Une fuite chez le voisin du dessus',
			de: 'Wasserschaden von oben',
			it: 'Allagamento dal piano di sopra',
			tr: 'Üst kattan su sızıntısı',
			ru: 'Потоп сверху',
		}),
		description: localized({
			en: 'Water is pouring through your ceiling. You go upstairs to your neighbour, who opens the door.',
			es: 'Te cae agua del techo. Subes a ver al vecino de arriba y te abre la puerta.',
			fr: 'De l’eau coule de votre plafond. Vous montez chez le voisin du dessus, qui vous ouvre.',
			de: 'Bei Ihnen tropft Wasser von der Decke. Sie gehen zum Nachbarn nach oben, und er öffnet die Tür.',
			it: 'Dal soffitto ti cola acqua. Sali dal vicino di sopra, che ti apre la porta.',
			tr: 'Tavanınızdan su akıyor. Üst kattaki komşuya çıkıyorsunuz ve o kapıyı açıyor.',
			ru: 'У вас с потолка льёт вода. Вы поднимаетесь к соседу сверху, и он открывает дверь.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The neighbour blames a pipe in the stairwell',
			es: 'Por ejemplo: el vecino dice que la fuga viene de una tubería de la escalera',
			fr: 'Par exemple : le voisin pense que la fuite vient d’un tuyau dans la cage d’escalier',
			de: 'Zum Beispiel: Der Nachbar vermutet ein undichtes Rohr im Treppenhaus',
			it: 'Per esempio: il vicino dà la colpa a un tubo nel vano scale',
			tr: 'Örneğin: komşu sızıntının merdiven boşluğundaki borudan geldiğini söylüyor',
			ru: 'Например: сосед говорит, что течёт труба в подъезде',
		}),
		conversationGoals: localizedList({
			en: [
				'Agree that your neighbour will call an emergency plumber right away.',
				'Agree on who will pay to repair the damaged ceiling.',
			],
			es: [
				'Acordar que tu vecino llame de inmediato a un fontanero de urgencia.',
				'Ponerse de acuerdo sobre quién pagará la reparación del techo dañado.',
			],
			fr: [
				'Convenir avec votre voisin qu’il appellera tout de suite un plombier en urgence.',
				'Vous entendre sur qui paiera la réparation du plafond endommagé.',
			],
			de: [
				'Mit Ihrem Nachbarn vereinbaren, dass er sofort den Klempnernotdienst ruft.',
				'Sich darauf einigen, wer die Reparatur der beschädigten Decke bezahlt.',
			],
			it: [
				'Metterti d’accordo con il vicino perché chiami subito un idraulico d’urgenza.',
				'Concordare chi pagherà la riparazione del soffitto danneggiato.',
			],
			tr: [
				'Komşunuzla hemen acil tesisat servisini araması konusunda anlaşmak.',
				'Hasar gören tavanın onarım masrafını kimin karşılayacağına karar vermek.',
			],
			ru: [
				'Договориться, чтобы сосед сразу вызвал аварийного сантехника.',
				'Согласовать, кто оплатит ремонт повреждённого потолка.',
			],
		}),
		trainedSkills: localized({
			en: 'Explain a problem, insist on fixing it and agree on compensation',
			es: 'Explicar un problema, exigir que se solucione y acordar una compensación',
			fr: 'Expliquer un problème, exiger qu’il soit réglé et convenir d’un dédommagement',
			de: 'Ein Problem schildern, auf eine Lösung bestehen und Schadenersatz vereinbaren',
			it: 'Spiegare un problema, pretendere che venga risolto e concordare un risarcimento',
			tr: 'Sorunu anlatmak, çözülmesini istemek ve zararın karşılanmasında anlaşmak',
			ru: 'Объяснять проблему, добиваться её решения и договариваться о возмещении ущерба',
		}),
		systemPrompt:
			"Water is leaking through the ceiling of the participant's apartment. The predefined opening is: the participant goes up to the apartment above and knocks, and the upstairs neighbour opens the door, puzzled, asking what has happened. Narrate this brief sequence in the opening sceneUpdate without waiting for separate participant actions. The opening sceneUpdate's visual must depict the final moment: the participant stands on the landing outside the open door and the neighbour is visible in the doorway. Include the neighbour's npcId in participants. Going upstairs and knocking are the only predefined participant actions; do not invent further speech, decisions or consent for them. You play the upstairs neighbour, with a consistent personality. You decide whether you know about the leak and what is causing it. React realistically to the participant's words, whether apologetic, defensive or helpful. Stay in character.",
	},*/
	/*{
		slug: 'noise-complaint',
		medals: {
			A1: 'noise-complaint/A1.webp',
			A2: 'noise-complaint/A2.webp',
			B1: 'noise-complaint/B1.webp',
			B2: 'noise-complaint/B2.webp',
			C1: 'noise-complaint/C1.webp',
		},
		groupSlug: 'door-knocks',
		title: localized({
			en: 'A Noise Complaint',
			es: 'Quejas por el ruido',
			fr: 'Plainte pour bruit',
			de: 'Beschwerde wegen Lärm',
			it: 'Lamentela per il rumore',
			tr: 'Gürültü şikâyeti',
			ru: 'Жалоба на шум',
		}),
		description: localized({
			en: 'An annoyed neighbour is at your door: there’s too much noise coming from your flat.',
			es: 'En tu puerta hay un vecino enfadado: sale demasiado ruido de tu piso.',
			fr: 'Un voisin mécontent est à votre porte : il y a trop de bruit chez vous.',
			de: 'Ein verärgerter Nachbar steht vor der Tür: Aus Ihrer Wohnung kommt zu viel Lärm.',
			it: 'Alla porta c’è un vicino arrabbiato: da casa tua arriva troppo rumore.',
			tr: 'Kapıda kızgın bir komşu var: dairenizden çok fazla gürültü geliyor.',
			ru: 'На пороге недовольный сосед: из вашей квартиры слишком шумно.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The neighbour complains about noise and asks whether the courtyard could be the source',
			es: 'Por ejemplo: el vecino se queja del ruido y pregunta si podría venir del patio',
			fr: 'Par exemple : le voisin se plaint du bruit et demande s’il pourrait venir de la cour',
			de: 'Zum Beispiel: Der Nachbar beschwert sich über Lärm und fragt, ob er aus dem Hof kommen könnte',
			it: 'Per esempio: il vicino si lamenta del rumore e chiede se potrebbe venire dal cortile',
			tr: 'Örneğin: komşu gürültüden şikâyet ediyor ve sesin avludan gelip gelmediğini soruyor',
			ru: 'Например: сосед жалуется на шум и спрашивает, не со двора ли он доносится',
		}),
		conversationGoals: localizedList({
			en: [
				'Agree with your neighbour to turn down the music at your party after 10 p.m.',
				'Find out with your neighbour whether the music is coming from the courtyard.',
			],
			es: [
				'Acordar con tu vecino que bajarás la música de tu fiesta después de las diez de la noche.',
				'Averiguar junto con tu vecino si la música viene del patio.',
			],
			fr: [
				'Convenir avec votre voisin que vous baisserez la musique de votre fête après 22 h.',
				'Vérifier avec votre voisin si la musique vient de la cour.',
			],
			de: [
				'Mit Ihrem Nachbarn vereinbaren, dass Sie die Musik auf Ihrer Feier nach 22 Uhr leiser stellen.',
				'Zusammen mit Ihrem Nachbarn herausfinden, ob die Musik aus dem Innenhof kommt.',
			],
			it: [
				'Accordarti con il vicino per abbassare la musica della tua festa dopo le dieci di sera.',
				'Scoprire insieme al vicino se la musica viene dal cortile.',
			],
			tr: [
				'Komşunuzla partinizdeki müziğin sesini akşam ondan sonra kısmak üzere anlaşmak.',
				'Müziğin avludan gelip gelmediğini komşunuzla birlikte öğrenmek.',
			],
			ru: [
				'Договориться с соседом, что вы убавите музыку на вечеринке после десяти вечера.',
				'Вместе с соседом выяснить, доносится ли музыка из двора.',
			],
		}),
		trainedSkills: localized({
			en: 'Apologise, explain yourself and settle a dispute with neighbours',
			es: 'Pedir perdón, explicarte y resolver un conflicto con los vecinos',
			fr: 'Vous excuser, vous expliquer et régler un conflit avec les voisins',
			de: 'Sich entschuldigen, sich erklären und einen Streit mit Nachbarn beilegen',
			it: 'Chiedere scusa, spiegarti e risolvere un conflitto con i vicini',
			tr: 'Özür dilemek, kendinizi açıklamak ve komşularla anlaşmazlığı çözmek',
			ru: 'Извиняться, объясняться и улаживать конфликт с соседями',
		}),
		systemPrompt: withDoorOpening(
			"The visitor is a neighbour who is annoyed by noise coming from the participant's apartment. You play the neighbour, with a consistent personality and your own reason for being bothered right now. Complain about the noise naturally. The participant decides what the noise is and why; do not invent it for them. React realistically to their apologies, explanations or invitations: calm down, insist or get angrier depending on what they say. Stay in character.",
		),
	},*/
	/*{
		slug: 'police-looking-for-witnesses',
		medals: {
			A1: 'police-looking-for-witnesses/A1.webp',
			A2: 'police-looking-for-witnesses/A2.webp',
			B1: 'police-looking-for-witnesses/B1.webp',
			B2: 'police-looking-for-witnesses/B2.webp',
			C1: 'police-looking-for-witnesses/C1.webp',
		},
		groupSlug: 'door-knocks',
		title: localized({
			en: 'The Police Are Looking for Witnesses',
			es: 'La policía busca testigos',
			fr: 'La police cherche des témoins',
			de: 'Die Polizei sucht Zeugen',
			it: 'La polizia cerca testimoni',
			tr: 'Polis tanık arıyor',
			ru: 'Полиция ищет свидетелей',
		}),
		description: localized({
			en: 'A police officer knocks at your door and asks whether you saw anything last night.',
			es: 'Un policía llama a tu puerta y te pregunta si viste algo anoche.',
			fr: 'Un policier frappe à votre porte et vous demande si vous avez vu quelque chose hier soir.',
			de: 'Ein Polizist klopft an Ihre Tür und fragt, ob Sie gestern Abend etwas bemerkt haben.',
			it: 'Un poliziotto bussa alla tua porta e ti chiede se ieri sera hai visto qualcosa.',
			tr: 'Bir polis kapınızı çalıyor ve dün akşam bir şey görüp görmediğinizi soruyor.',
			ru: 'В дверь стучит полицейский: он спрашивает, не видели ли вы чего-нибудь вчера вечером.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The officer says the entrance camera only recorded the time of the incident and asks who was nearby',
			es: 'Por ejemplo: el policía dice que la cámara del portal solo permitió saber la hora del incidente y pregunta quién estaba cerca',
			fr: 'Par exemple : le policier dit que la caméra de l’entrée a seulement permis d’établir l’heure de l’incident et demande qui se trouvait à proximité',
			de: 'Zum Beispiel: Der Polizist sagt, dass die Eingangskamera nur Aufschluss über die Uhrzeit gibt, und fragt, wer in der Nähe war',
			it: 'Per esempio: il poliziotto dice che la telecamera all’ingresso ha permesso di stabilire solo l’ora dell’accaduto e chiede chi fosse nei paraggi',
			tr: 'Örneğin: polis, giriş kamerasından yalnızca olayın saatinin anlaşılabildiğini söylüyor ve yakında kimin olduğunu soruyor',
			ru: 'Например: полицейский говорит, что по записи с камеры удалось установить только время происшествия, и спрашивает, кто был поблизости',
		}),
		conversationGoals: localizedList({
			en: [
				'Tell the officer you heard glass breaking by the building entrance around 11 p.m.',
				'Arrange how to send the police footage from your door camera from last night.',
			],
			es: [
				'Contarle al policía que hacia las once de la noche oíste romperse un cristal junto a la entrada del edificio.',
				'Acordar cómo enviar a la policía la grabación de anoche de la cámara de tu puerta.',
			],
			fr: [
				'Dire au policier que vous avez entendu du verre se briser près de l’entrée de l’immeuble vers 23 h.',
				'Convenir de la façon de transmettre à la police l’enregistrement d’hier soir de la caméra de votre porte.',
			],
			de: [
				'Dem Polizisten berichten, dass Sie gegen 23 Uhr am Hauseingang Glas splittern hörten.',
				'Absprechen, wie Sie der Polizei die Aufnahme Ihrer Türkamera von gestern Abend zukommen lassen.',
			],
			it: [
				'Dire al poliziotto che verso le undici di sera hai sentito del vetro rompersi vicino all’ingresso del palazzo.',
				'Concordare come inviare alla polizia il filmato di ieri sera della videocamera alla tua porta.',
			],
			tr: [
				'Polise gece saat on bir civarında bina girişinde cam kırılma sesi duyduğunuzu söylemek.',
				'Dün akşam kapınızdaki kameranın çektiği görüntüleri polise nasıl ileteceğinizi kararlaştırmak.',
			],
			ru: [
				'Сообщить полицейскому, что около одиннадцати вечера вы слышали звон разбитого стекла у подъезда.',
				'Договориться, как передать полиции запись с камеры у вашей двери за вчерашний вечер.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe events, people and times and answer police questions',
			es: 'Describir hechos, personas y horas y responder a las preguntas de la policía',
			fr: 'Décrire des faits, des personnes et des horaires et répondre aux questions de la police',
			de: 'Ereignisse, Personen und Uhrzeiten beschreiben und Fragen der Polizei beantworten',
			it: 'Descrivere fatti, persone e orari e rispondere alle domande della polizia',
			tr: 'Olayları, kişileri ve saatleri anlatmak ve polisin sorularını yanıtlamak',
			ru: 'Описывать события, людей и время и отвечать на вопросы полиции',
		}),
		systemPrompt: withDoorOpening(
			'The visitor is a police officer going door to door looking for witnesses to something that happened in the building or the street last night. You play the officer, with a consistent personality. Show your badge, briefly explain why you are there and ask whether the participant saw or heard anything, then ask follow-up questions about times, people and details, one or two at a time. You decide what happened. The participant decides what they saw, if anything; do not invent their observations. Stay in character.',
		),
	},*/
]
