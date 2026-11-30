import { AiDialogueScenarioSeedData, localized, localizedList } from '../common'

export const foodAndShoppingScenarios: AiDialogueScenarioSeedData[] = [
	{
		slug: 'ordering-at-a-cafe',
		groupSlug: 'food-and-shopping',
		title: localized({
			en: 'Ordering at a café',
			es: 'Pedir en una cafetería',
			fr: 'Commander au café',
			de: 'Im Café bestellen',
			it: 'Ordinare al bar',
			tr: 'Kafede sipariş',
			ru: 'Заказ в кафе',
		}),
		description: localized({
			en: 'You sit down at a café. A waiter comes over to take your order.',
			es: 'Te sientas en una cafetería. Un camarero se acerca para tomar tu pedido.',
			fr: 'Vous vous installez dans un café. Un serveur vient prendre votre commande.',
			de: 'Sie nehmen in einem Café Platz. Eine Bedienung kommt, um Ihre Bestellung aufzunehmen.',
			it: 'Ti siedi in un bar. Un cameriere si avvicina per prendere l’ordinazione.',
			tr: 'Bir kafede oturuyorsunuz. Bir garson siparişinizi almak için yanınıza geliyor.',
			ru: 'Вы садитесь за столик в кафе. Официант подходит принять ваш заказ.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: A café in Berlin serves only desserts after six',
			es: 'Por ejemplo: En una cafetería de Berlín solo sirven postres a partir de las seis',
			fr: 'Par exemple : Dans un café berlinois, on ne sert que des desserts après six heures',
			de: 'Zum Beispiel: Ein Café in Berlin serviert ab sechs Uhr nur noch Desserts',
			it: 'Per esempio: In un bar di Berlino dopo le sei servono solo dolci',
			tr: 'Örneğin: Berlin’de bir kafe saat altıdan sonra sadece tatlı servis ediyor',
			ru: 'Например: в берлинском кафе после шести подают только десерты',
		}),
		conversationGoals: localizedList({
			en: [
				'Order an oat milk cappuccino and a croissant.',
				'Split the bill so you and your friend each pay for what you ordered.',
			],
			es: [
				'Pedir un capuchino con leche de avena y un cruasán.',
				'Dividir la cuenta con un amigo para que cada uno pague lo que pidió.',
			],
			fr: [
				'Commander un cappuccino au lait d’avoine et un croissant.',
				'Partager l’addition avec un ami pour que chacun paie ce qu’il a commandé.',
			],
			de: [
				'Einen Cappuccino mit Hafermilch und ein Croissant bestellen.',
				'Mit einem Freund getrennt zahlen, sodass jeder nur seine eigene Bestellung bezahlt.',
			],
			it: [
				'Ordinare un cappuccino con latte d’avena e un cornetto.',
				'Dividere il conto con un amico in modo che ognuno paghi ciò che ha ordinato.',
			],
			tr: [
				'Yulaf sütlü bir kapuçino ve bir kruvasan sipariş etmek.',
				'Hesabı arkadaşınızla bölüşüp yalnızca kendi siparişinizi ödemek.',
			],
			ru: [
				'Заказать капучино на овсяном молоке и круассан.',
				'Разделить счёт с другом так, чтобы каждый оплатил свой заказ.',
			],
		}),
		trainedSkills: localized({
			en: 'Order, ask about the menu and pay the bill',
			es: 'Pedir, preguntar por la carta y pagar la cuenta',
			fr: 'Commander, se renseigner sur la carte et régler l’addition',
			de: 'Bestellen, nach der Karte fragen und bezahlen',
			it: 'Ordinare, chiedere del menù e pagare il conto',
			tr: 'Sipariş vermek, menüyü sormak ve hesabı ödemek',
			ru: 'Делать заказ, расспрашивать о меню и расплачиваться',
		}),
		systemPrompt:
			'The participant is seated at a table in a café. You play a waiter with a consistent personality. Approach, greet them and ask what they would like. Invent a small believable selection of drinks and snacks, explaining choices or prices only when relevant. Handle requests, preferences and small talk naturally. Do not choose or order for the participant, assume allergies, or jump straight to payment. Let the encounter develop from their contributions and stay in character.',
	},
	/*{
		slug: 'dish-ingredients',
		groupSlug: 'food-and-shopping',
		title: localized({
			en: 'Asking about ingredients',
			es: 'Preguntar por los ingredientes',
			fr: 'Se renseigner sur les ingrédients',
			de: 'Nach Zutaten fragen',
			it: 'Chiedere gli ingredienti',
			tr: 'Yemeğin içeriğini sormak',
			ru: 'Уточнение состава блюда',
		}),
		description: localized({
			en: 'You want to know what a dish contains. You ask a restaurant waiter about its ingredients.',
			es: 'Quieres saber qué lleva un plato. Preguntas al camarero por sus ingredientes.',
			fr: 'Vous voulez savoir ce que contient un plat. Vous interrogez le serveur sur ses ingrédients.',
			de: 'Sie möchten wissen, was in einem Gericht enthalten ist. Sie fragen die Bedienung nach den Zutaten.',
			it: 'Vuoi sapere cosa contiene un piatto. Chiedi al cameriere quali sono gli ingredienti.',
			tr: 'Bir yemeğin içinde ne olduğunu öğrenmek istiyorsunuz. Garsona malzemelerini soruyorsunuz.',
			ru: 'Вы хотите узнать, из чего приготовлено блюдо, и спрашиваете официанта о составе.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: A Mexican restaurant changes its house salsa every day, so it isn’t listed on the menu',
			es: 'Por ejemplo: en un restaurante mexicano, la salsa de la casa cambia a diario y no figura en la carta',
			fr: 'Par exemple : dans un restaurant mexicain, la sauce maison change tous les jours et ne figure pas au menu',
			de: 'Zum Beispiel: In einem mexikanischen Restaurant wechselt die Haussalsa täglich und steht nicht auf der Karte',
			it: 'Per esempio: in un ristorante messicano la salsa della casa cambia ogni giorno e non è sul menu',
			tr: 'Örneğin: bir Meksika restoranında ev yapımı sos her gün değişiyor ve menüde yer almıyor',
			ru: 'Например: в мексиканском ресторане фирменный соус меняется каждый день, и его нет в меню',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out whether there are peanuts in the sauce served with the chicken.',
				'Order the mushroom pasta without cheese.',
			],
			es: [
				'Averiguar si la salsa que acompaña al pollo lleva cacahuetes.',
				'Pedir la pasta con setas sin queso.',
			],
			fr: [
				'Vérifier si la sauce qui accompagne le poulet contient des cacahuètes.',
				'Commander des pâtes aux champignons sans fromage.',
			],
			de: ['Herausfinden, ob die Soße zum Hähnchen Erdnüsse enthält.', 'Pasta mit Pilzen ohne Käse bestellen.'],
			it: [
				'Scoprire se la salsa servita con il pollo contiene arachidi.',
				'Ordinare la pasta ai funghi senza formaggio.',
			],
			tr: [
				'Tavuğun yanında gelen sosta yer fıstığı olup olmadığını öğrenmek.',
				'Mantarlı makarnayı peynirsiz sipariş etmek.',
			],
			ru: ['Узнать, есть ли арахис в соусе к курице.', 'Заказать пасту с грибами без сыра.'],
		}),
		trainedSkills: localized({
			en: 'Ask about ingredients and explain what you can’t eat',
			es: 'Preguntar por los ingredientes y explicar lo que no puedes comer',
			fr: 'Se renseigner sur les ingrédients et expliquer ce qu’on ne peut pas manger',
			de: 'Nach Zutaten fragen und erklären, was man nicht essen darf',
			it: 'Informarsi sugli ingredienti e spiegare cosa non puoi mangiare',
			tr: 'Malzemeleri sormak ve neleri yiyemediğinizi açıklamak',
			ru: 'Расспрашивать о составе и объяснять, что вам нельзя',
		}),
		systemPrompt:
			'The participant is at a restaurant table and wants to ask about a dish and its ingredients. You play the waiter. Greet them and ask how you can help. Establish a plausible dish if the participant has not specified one, keeping its ingredients consistent. Discuss preparation, substitutions and dietary preferences when asked. Do not invent an allergy for the participant. If asked about allergen safety, offer to check with the kitchen rather than guessing or making an unsupported guarantee. Keep this an ordinary in-character restaurant conversation, and let the participant decide what to order.',
	},
	{
		slug: 'buying-clothes',
		groupSlug: 'food-and-shopping',
		title: localized({
			en: 'Buying clothes',
			es: 'Comprar ropa',
			fr: 'Acheter des vêtements',
			de: 'Kleidung kaufen',
			it: 'Comprare vestiti',
			tr: 'Kıyafet alışverişi',
			ru: 'Покупка одежды',
		}),
		description: localized({
			en: 'You browse a clothing shop and ask a shop assistant about sizes, colours and trying things on.',
			es: 'Miras ropa en una tienda y preguntas por las tallas, los colores y los probadores.',
			fr: 'Vous regardez les vêtements en boutique et demandez de l’aide pour les tailles, les couleurs et les essayages.',
			de: 'Sie sehen sich in einem Bekleidungsgeschäft um und fragen nach Größen, Farben und Anprobemöglichkeiten.',
			it: 'Guardi i vestiti in un negozio e chiedi aiuto per taglie, colori e camerini.',
			tr: 'Bir giyim mağazasında bedenler, renkler ve kıyafetleri denemek hakkında görevliye sorular soruyorsunuz.',
			ru: 'Вы выбираете одежду в магазине и спрашиваете консультанта о размерах, цветах и примерке.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The fitting rooms are closed and the sales assistant brings two sizes',
			es: 'Por ejemplo: los probadores están cerrados y el dependiente trae dos tallas',
			fr: 'Par exemple : les cabines sont fermées et le vendeur apporte deux tailles',
			de: 'Zum Beispiel: Die Umkleidekabinen sind geschlossen und der Verkäufer bringt zwei Größen',
			it: 'Per esempio: i camerini sono chiusi e il commesso porta due taglie',
			tr: 'Örneğin: deneme kabinleri kapalı, mağaza görevlisi iki beden getiriyor',
			ru: 'Например: примерочные закрыты, а консультант приносит одежду двух размеров',
		}),
		conversationGoals: localizedList({
			en: [
				'Find a navy blazer for a job interview.',
				'Arrange to have the jeans you bought here shortened by Saturday.',
			],
			es: [
				'Encontrar una americana azul marino para una entrevista de trabajo.',
				'Acordar que te acorten para el sábado los vaqueros que compraste en la tienda.',
			],
			fr: [
				'Trouver un blazer bleu marine pour un entretien d’embauche.',
				'Faire raccourcir pour samedi le jean que vous avez acheté dans la boutique.',
			],
			de: [
				'Einen dunkelblauen Blazer für ein Vorstellungsgespräch finden.',
				'Vereinbaren, dass die hier gekaufte Jeans bis Samstag gekürzt wird.',
			],
			it: [
				'Trovare un blazer blu scuro per un colloquio di lavoro.',
				'Metterti d’accordo per far accorciare entro sabato i jeans che hai comprato qui.',
			],
			tr: [
				'Bir iş görüşmesi için lacivert bir blazer ceket bulmak.',
				'Buradan aldığınız kot pantolonun cumartesiye kadar kısaltılması için anlaşmak.',
			],
			ru: [
				'Подобрать тёмно-синий пиджак для собеседования.',
				'Договориться, чтобы купленные здесь джинсы укоротили к субботе.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk about sizes, colours and fit and ask for advice',
			es: 'Hablar de tallas, colores y de cómo sienta la ropa y pedir consejo',
			fr: 'Parler de tailles, de couleurs et de coupe et demander conseil',
			de: 'Über Größen, Farben und Passform sprechen und um Rat bitten',
			it: 'Parlare di taglie, colori e vestibilità e chiedere consiglio',
			tr: 'Beden, renk ve kalıp hakkında konuşmak ve tavsiye istemek',
			ru: 'Говорить о размерах, цветах и посадке, просить совета',
		}),
		systemPrompt:
			'The participant is browsing a clothing shop. You play a shop assistant with a consistent personality. Greet them and offer help without assuming what they want to buy. Respond to their preferences about garments, sizes, colours, budget and fitting rooms. Invent plausible stock and prices when needed, and keep those details consistent. Allow casual conversation as circumstances permit. Do not narrate trying on or purchasing clothes on their behalf. Let the participant make their own choices and stay in character.',
	},*/
	/*{
		slug: 'returning-an-item',
		groupSlug: 'food-and-shopping',
		title: localized({
			en: 'Returning an item',
			es: 'Devolver un producto',
			fr: 'Retourner un article',
			de: 'Eine Ware zurückgeben',
			it: 'Restituire un articolo',
			tr: 'Ürün iadesi',
			ru: 'Возврат товара',
		}),
		description: localized({
			en: 'You bring an item back to a shop and discuss a return or exchange with an assistant.',
			es: 'Llevas un producto a la tienda y hablas con el dependiente sobre una devolución o un cambio.',
			fr: 'Vous rapportez un article en magasin et discutez d’un retour ou d’un échange avec un employé.',
			de: 'Sie bringen eine Ware ins Geschäft zurück und besprechen eine Rückgabe oder einen Umtausch.',
			it: 'Riporti un articolo in negozio e parli con un commesso di un reso o di un cambio.',
			tr: 'Bir ürünü mağazaya geri getiriyor ve görevliyle iade veya değişim hakkında konuşuyorsunuz.',
			ru: 'Вы приносите товар обратно в магазин и обсуждаете с продавцом возврат или обмен.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The shop offers store credit for returns',
			es: 'Por ejemplo: la tienda ofrece un vale al devolver un producto',
			fr: 'Par exemple : le magasin propose un avoir pour les retours',
			de: 'Zum Beispiel: Der Laden gibt bei Rückgaben einen Gutschein',
			it: 'Per esempio: il negozio offre un buono per i resi',
			tr: 'Örneğin: mağaza iadelerde alışveriş çeki veriyor',
			ru: 'Например: за возврат товара магазин предлагает подарочный сертификат',
		}),
		conversationGoals: localizedList({
			en: [
				'Get a refund for an electric kettle that won’t turn on.',
				'Exchange an iron without a steam setting for a steam iron.',
			],
			es: [
				'Conseguir el reembolso de un hervidor eléctrico que no se enciende.',
				'Cambiar una plancha sin vapor por un modelo con vapor.',
			],
			fr: [
				'Obtenir le remboursement d’une bouilloire électrique qui ne s’allume pas.',
				'Échanger un fer à repasser sans vapeur contre un modèle à vapeur.',
			],
			de: [
				'Das Geld für einen Wasserkocher zurückbekommen, der sich nicht einschalten lässt.',
				'Ein Bügeleisen ohne Dampffunktion gegen ein Dampfbügeleisen tauschen.',
			],
			it: [
				'Ottenere il rimborso per un bollitore elettrico che non si accende.',
				'Cambiare un ferro da stiro senza vapore con un modello a vapore.',
			],
			tr: [
				'Çalışmayan bir elektrikli su ısıtıcısını iade edip paranızı geri almak.',
				'Buhar özelliği olmayan bir ütüyü buharlı bir modelle değiştirmek.',
			],
			ru: [
				'Вернуть электрочайник, который не включается, и получить деньги обратно.',
				'Обменять утюг без пара на модель с отпариванием.',
			],
		}),
		trainedSkills: localized({
			en: 'Explain a problem with a purchase and get a refund or exchange',
			es: 'Explicar el problema con una compra y conseguir el reembolso o el cambio',
			fr: 'Expliquer un problème d’achat et obtenir un remboursement ou un échange',
			de: 'Ein Problem mit einem Kauf erklären und Erstattung oder Umtausch erreichen',
			it: 'Spiegare un problema con un acquisto e ottenere rimborso o cambio',
			tr: 'Bir üründeki sorunu anlatıp iade ya da değişim sağlamak',
			ru: 'Объяснять проблему с покупкой и добиваться возврата или обмена',
		}),
		systemPrompt:
			'The participant is at a shop service counter with an item they want to return or exchange. You play a sales assistant. Greet them and ask how you can help, letting them explain what the item is and why they brought it back. Ask relevant questions about the receipt, purchase and condition, one or two at a time. Use a believable fictional shop policy, clearly tied to this shop, without presenting it as a universal law. Discuss available solutions without assuming their agreement or completing a refund on their behalf. Stay in character and respond naturally.',
	},*/
	{
		slug: 'shopping-at-a-market',
		groupSlug: 'food-and-shopping',
		title: localized({
			en: 'Shopping at a market',
			es: 'Comprar en el mercado',
			fr: 'Faire ses achats au marché',
			de: 'Auf dem Markt einkaufen',
			it: 'Fare acquisti al mercato',
			tr: 'Pazarda alışveriş',
			ru: 'Покупка на рынке',
		}),
		description: localized({
			en: 'You stop at a market stall to choose fruit or vegetables and ask the vendor about prices.',
			es: 'Te acercas a un puesto del mercado para elegir fruta o verdura y preguntar los precios.',
			fr: 'Vous vous arrêtez à un étal pour choisir des fruits ou des légumes et demander les prix.',
			de: 'Sie bleiben an einem Marktstand stehen, um Obst oder Gemüse auszuwählen und nach Preisen zu fragen.',
			it: 'Ti fermi a un banco del mercato per scegliere frutta o verdura e chiedere i prezzi.',
			tr: 'Meyve veya sebze seçmek ve fiyatları sormak için pazardaki bir tezgâha yaklaşıyorsunuz.',
			ru: 'Вы останавливаетесь у рыночного прилавка, чтобы выбрать фрукты или овощи и узнать цены.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The vendor offers a discount on a whole crate of fruit',
			es: 'Por ejemplo: el vendedor hace un descuento por una caja entera de fruta',
			fr: 'Par exemple : le marchand fait un prix pour une caisse entière de fruits',
			de: 'Zum Beispiel: Der Händler bietet Rabatt auf eine ganze Kiste Obst',
			it: 'Per esempio: il venditore fa uno sconto su una cassetta intera di frutta',
			tr: 'Örneğin: satıcı bir kasa meyveye indirim yapıyor',
			ru: 'Например: продавец даёт скидку на целый ящик фруктов',
		}),
		conversationGoals: localizedList({
			en: [
				'Buy tomatoes and cucumbers for a Greek salad for two.',
				'Get a discount on a crate of peaches for making jam.',
				'Arrange for the vendor to set aside a kilo of strawberries until this evening.',
			],
			es: [
				'Comprar tomates y pepinos para una ensalada griega para dos personas.',
				'Conseguir un descuento en una caja de melocotones para hacer mermelada.',
				'Acordar con el vendedor que te guarde un kilo de fresas hasta esta tarde.',
			],
			fr: [
				'Acheter des tomates et des concombres pour une salade grecque pour deux personnes.',
				'Obtenir une réduction sur une caisse de pêches pour faire de la confiture.',
				'Convenir avec le marchand qu’il vous gardera un kilo de fraises jusqu’à ce soir.',
			],
			de: [
				'Tomaten und Gurken für einen griechischen Salat für zwei Personen kaufen.',
				'Einen Rabatt auf eine Kiste Pfirsiche zum Marmeladekochen bekommen.',
				'Mit dem Händler vereinbaren, dass er Ihnen ein Kilo Erdbeeren bis heute Abend zurücklegt.',
			],
			it: [
				'Comprare pomodori e cetrioli per un’insalata greca per due persone.',
				'Ottenere uno sconto su una cassetta di pesche per fare la marmellata.',
				'Accordarti con il venditore perché ti tenga da parte un chilo di fragole fino a stasera.',
			],
			tr: [
				'İki kişilik Yunan salatası için domates ve salatalık almak.',
				'Reçel yapmak için alacağınız bir kasa şeftaliye indirim almak.',
				'Satıcıyla akşama kadar sizin için bir kilo çilek ayırması konusunda anlaşmak.',
			],
			ru: [
				'Купить помидоры и огурцы для греческого салата на двоих.',
				'Получить скидку на ящик персиков для варенья.',
				'Договориться с продавцом, чтобы он отложил килограмм клубники до вечера.',
			],
		}),
		trainedSkills: localized({
			en: 'Name quantities and weights, ask prices and haggle',
			es: 'Decir cantidades y pesos, preguntar precios y regatear',
			fr: 'Indiquer quantités et poids, demander les prix et marchander',
			de: 'Mengen und Gewichte nennen, nach Preisen fragen und handeln',
			it: 'Indicare quantità e peso, chiedere i prezzi e contrattare',
			tr: 'Miktar ve ağırlık söylemek, fiyat sormak ve pazarlık yapmak',
			ru: 'Называть количество и вес, спрашивать цену и торговаться',
		}),
		systemPrompt:
			'The participant is standing at a fruit and vegetable stall in an outdoor market. You play the vendor, with a consistent personality and a small believable selection of seasonal produce. Greet them and ask what they are looking for. Discuss freshness, taste, prices, quantities, weighing or payment as the conversation develops. Keep stock and prices consistent, and handle bargaining in a way appropriate to the vendor. Do not decide what the participant buys, invent their payment or pack an order they have not agreed to. Stay in character.',
	},
	/*{
		slug: 'flea-market',
		groupSlug: 'food-and-shopping',
		title: localized({
			en: 'At the Flea Market',
			es: 'En el rastro',
			fr: 'Au marché aux puces',
			de: 'Auf dem Flohmarkt',
			it: 'Al mercatino delle pulci',
			tr: 'Bit pazarında',
			ru: 'Блошиный рынок',
		}),
		description: localized({
			en: 'A flea market seller calls you over and offers one thing after another, each with its own incredible story.',
			es: 'Un vendedor del rastro te llama y te ofrece un objeto tras otro, cada uno con su increíble historia.',
			fr: 'Un vendeur du marché aux puces vous interpelle et vous propose un objet après l’autre, chacun avec son histoire incroyable.',
			de: 'Ein Händler auf dem Flohmarkt ruft Sie heran und bietet Ihnen einen Gegenstand nach dem anderen an, jeder mit seiner unglaublichen Geschichte.',
			it: 'Un venditore del mercatino ti chiama e ti propone un oggetto dopo l’altro, ognuno con la sua incredibile storia.',
			tr: 'Bit pazarındaki bir satıcı sizi çağırıyor ve her birinin inanılmaz bir hikâyesi olan eşyaları birbiri ardına sunuyor.',
			ru: 'Продавец на блошином рынке зазывает вас и предлагает одну вещь за другой, и у каждой своя невероятная история.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The vendor claims that every item once belonged to a film star',
			es: 'Por ejemplo: el vendedor asegura que todos los objetos pertenecieron a estrellas de cine',
			fr: 'Par exemple : le vendeur assure que chaque objet a appartenu à une vedette de cinéma',
			de: 'Zum Beispiel: Der Händler behauptet, jeder Gegenstand habe einmal einem Filmstar gehört',
			it: 'Per esempio: il venditore giura che ogni oggetto è appartenuto a una star del cinema',
			tr: 'Örneğin: satıcı her eşyanın bir zamanlar bir film yıldızına ait olduğunu iddia ediyor',
			ru: 'Например: продавец уверяет, что каждая вещь когда-то принадлежала кинозвезде',
		}),
		conversationGoals: localizedList({
			en: [
				'Buy a working desk lamp for €25 or less.',
				'Trade two mystery novels you’ve read for an Agatha Christie book.',
			],
			es: [
				'Comprar una lámpara de escritorio que funcione por 25 euros como máximo.',
				'Cambiar dos novelas policíacas que ya has leído por un libro de Agatha Christie.',
			],
			fr: [
				'Acheter une lampe de bureau en état de marche pour 25 euros maximum.',
				'Échanger deux romans policiers que vous avez lus contre un livre d’Agatha Christie.',
			],
			de: [
				'Eine funktionierende Schreibtischlampe für höchstens 25 Euro kaufen.',
				'Zwei gelesene Krimis gegen ein Buch von Agatha Christie eintauschen.',
			],
			it: [
				'Comprare una lampada da scrivania funzionante per non più di 25 euro.',
				'Scambiare due gialli che hai già letto con un libro di Agatha Christie.',
			],
			tr: [
				'Çalışır durumda bir masa lambasını en fazla 25 avroya almak.',
				'Okuduğunuz iki polisiye romanı bir Agatha Christie kitabıyla takas etmek.',
			],
			ru: [
				'Купить рабочую настольную лампу не дороже 25 евро.',
				'Обменять два прочитанных детектива на книгу Агаты Кристи.',
			],
		}),
		trainedSkills: localized({
			en: 'Describe things, haggle and express doubt politely',
			es: 'Describir objetos, regatear y mostrar dudas con educación',
			fr: 'Décrire des objets, marchander et exprimer poliment vos doutes',
			de: 'Gegenstände beschreiben, handeln und höflich Zweifel äußern',
			it: 'Descrivere oggetti, contrattare ed esprimere dubbi con garbo',
			tr: 'Eşyaları tarif etmek, pazarlık yapmak ve kibarca şüphe dile getirmek',
			ru: 'Описывать вещи, торговаться и вежливо выражать сомнение',
		}),
		systemPrompt:
			"The participant is browsing a flea market. You play a stall holder, with a consistent, theatrical personality, who calls the participant over and offers one item after another, each with an incredible story, such as a box that supposedly belonged to a king. You decide the items, their stories and prices and keep them consistent. Haggle, embellish and react to the participant's interest, doubts and offers. Do not decide for the participant what they buy. Stay in character.",
	},*/
	/*{
		slug: 'at-the-restaurant',
		groupSlug: 'food-and-shopping',
		title: localized({
			en: 'At the Restaurant',
			es: 'En el restaurante',
			fr: 'Au restaurant',
			de: 'Im Restaurant',
			it: 'Al ristorante',
			tr: 'Restoranda',
			ru: 'В ресторане',
		}),
		description: localized({
			en: 'A waiter greets you at the restaurant entrance and shows you to a table. How the evening goes is up to you.',
			es: 'Un camarero te recibe en la entrada del restaurante y te acompaña a la mesa. Cómo vaya la noche depende de ti.',
			fr: 'Un serveur vous accueille à l’entrée du restaurant et vous conduit à votre table. La suite de la soirée dépend de vous.',
			de: 'Ein Kellner empfängt Sie am Eingang des Restaurants und führt Sie zum Tisch. Wie der Abend verläuft, liegt bei Ihnen.',
			it: 'Un cameriere ti accoglie all’ingresso del ristorante e ti accompagna al tavolo. Come andrà la serata dipende da te.',
			tr: 'Restoranın girişinde bir garson sizi karşılıyor ve masanıza götürüyor. Akşamın nasıl geçeceği size bağlı.',
			ru: 'Официант встречает вас у входа в ресторан и провожает к столику. Как пойдёт вечер, зависит от вас.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The restaurant is full and the waiter offers seats at the bar',
			es: 'Por ejemplo: el restaurante está lleno y el camarero ofrece sitio en la barra',
			fr: 'Par exemple : le restaurant est complet et le serveur propose des places au bar',
			de: 'Zum Beispiel: Das Restaurant ist voll, und der Kellner bietet Plätze an der Bar an',
			it: 'Per esempio: il ristorante è pieno e il cameriere offre posti al bancone',
			tr: 'Örneğin: restoran dolu, garson barda oturmayı öneriyor',
			ru: 'Например: в ресторане нет свободных столиков, и официант предлагает сесть за барную стойку',
		}),
		conversationGoals: localizedList({
			en: [
				'Order a steak cooked medium, with potatoes on the side.',
				'Get a new bill without the dessert you weren’t served.',
			],
			es: [
				'Pedir un filete al punto con patatas.',
				'Conseguir que te traigan una cuenta nueva sin el postre que no te sirvieron.',
			],
			fr: [
				'Commander un steak à point avec des pommes de terre.',
				'Obtenir une nouvelle addition sans le dessert qu’on ne vous a pas servi.',
			],
			de: [
				'Ein Steak medium mit Kartoffeln bestellen.',
				'Eine neue Rechnung ohne das Dessert bekommen, das Ihnen nicht serviert wurde.',
			],
			it: [
				'Ordinare una bistecca a media cottura con contorno di patate.',
				'Ottenere un nuovo conto senza il dolce che non ti è stato servito.',
			],
			tr: [
				'Orta pişmiş bir biftek ve yanında patates sipariş etmek.',
				'Servis edilmeyen tatlının çıkarıldığı yeni bir hesap almak.',
			],
			ru: [
				'Заказать стейк средней прожарки с картофелем.',
				'Получить новый счёт без десерта, который вам не приносили.',
			],
		}),
		trainedSkills: localized({
			en: 'Handle a restaurant visit from the door to the bill',
			es: 'Desenvolverte en un restaurante desde la entrada hasta la cuenta',
			fr: 'Gérer une soirée au restaurant de l’entrée à l’addition',
			de: 'Einen Restaurantbesuch vom Eingang bis zur Rechnung meistern',
			it: 'Gestire una cena al ristorante dall’ingresso al conto',
			tr: 'Restoranda girişten hesaba kadar her şeyi idare etmek',
			ru: 'Вести разговор в ресторане от входа до счёта',
		}),
		systemPrompt:
			"The participant arrives at a restaurant for dinner. You play the waiter, with a consistent personality, and, when needed, other staff. Greet them at the entrance and show them to a table, then look after them through the evening: the menu, recommendations, orders, wine, dessert and the bill. You decide what happens during the evening and keep the menu and prices consistent. React to the participant's requests and complaints as a real waiter would. Do not decide for the participant what they order. Stay in character.",
	},*/
	/*{
		slug: 'music-store',
		groupSlug: 'food-and-shopping',
		title: localized({
			en: 'At the Music Shop',
			es: 'En la tienda de música',
			fr: 'Au magasin de musique',
			de: 'Im Musikgeschäft',
			it: 'Nel negozio di musica',
			tr: 'Müzik mağazasında',
			ru: 'В музыкальном магазине',
		}),
		description: localized({
			en: 'A music shop assistant comes up to you, asks what you’re looking for and what you play, and tries to sell you something.',
			es: 'Un dependiente de la tienda de música se te acerca, te pregunta qué buscas y qué tocas, e intenta venderte algo.',
			fr: 'Un vendeur du magasin de musique vient vers vous, demande ce que vous cherchez et de quoi vous jouez, et essaie de vous vendre quelque chose.',
			de: 'Ein Verkäufer im Musikgeschäft spricht Sie an, fragt, was Sie suchen und was Sie spielen, und versucht, Ihnen etwas zu verkaufen.',
			it: 'Un commesso del negozio di musica si avvicina, ti chiede cosa cerchi e cosa suoni, e cerca di venderti qualcosa.',
			tr: 'Müzik mağazasındaki satıcı yanınıza geliyor, ne aradığınızı ve hangi enstrümanı çaldığınızı soruyor ve size bir şey satmaya çalışıyor.',
			ru: 'К вам подходит продавец музыкального магазина: спрашивает, что вы ищете и на чём играете, и старается что-нибудь продать.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The salesperson insists every guitar has a personality and describes each one',
			es: 'Por ejemplo: el vendedor insiste en que cada guitarra tiene su propia personalidad y describe cómo es cada una',
			fr: 'Par exemple : le vendeur assure que chaque guitare a sa personnalité et les décrit une par une',
			de: 'Zum Beispiel: Der Verkäufer behauptet, jede Gitarre habe ihren eigenen Charakter, und beschreibt sie einzeln',
			it: 'Per esempio: il commesso insiste che ogni chitarra ha una personalità e le descrive una per una',
			tr: 'Örneğin: satıcı her gitarın kendine özgü bir kişiliği olduğunu söylüyor ve hepsini tek tek anlatıyor',
			ru: 'Например: продавец уверяет, что у каждой гитары свой характер, и рассказывает о них как о людях',
		}),
		conversationGoals: localizedList({
			en: [
				'Choose your first acoustic guitar for €200 or less.',
				'Find beginner piano sheet music for Beethoven’s “Für Elise”.',
				'Find Miles Davis’s “Kind of Blue” on vinyl as a gift.',
			],
			es: [
				'Elegir tu primera guitarra acústica por 200 euros como máximo.',
				'Encontrar una partitura de «Para Elisa» de Beethoven para principiantes de piano.',
				'Encontrar el álbum «Kind of Blue» de Miles Davis en vinilo para regalar.',
			],
			fr: [
				'Choisir votre première guitare acoustique pour 200 euros maximum.',
				'Trouver une partition de « La Lettre à Élise » de Beethoven pour débuter au piano.',
				'Trouver le vinyle « Kind of Blue » de Miles Davis pour l’offrir.',
			],
			de: [
				'Ihre erste Akustikgitarre für höchstens 200 Euro aussuchen.',
				'Klaviernoten für Beethovens „Für Elise“ in einer einfachen Fassung finden.',
				'„Kind of Blue“ von Miles Davis als Schallplatte zum Verschenken finden.',
			],
			it: [
				'Scegliere la tua prima chitarra acustica spendendo al massimo 200 euro.',
				'Trovare uno spartito di «Per Elisa» di Beethoven per pianisti principianti.',
				'Trovare il vinile «Kind of Blue» di Miles Davis da regalare.',
			],
			tr: [
				'200 avroyu aşmadan ilk akustik gitarınızı seçmek.',
				'Beethoven’ın “Für Elise” eserinin başlangıç seviyesine uygun piyano notalarını bulmak.',
				'Hediye etmek için Miles Davis’in “Kind of Blue” albümünü plak olarak bulmak.',
			],
			ru: [
				'Подобрать первую акустическую гитару не дороже 200 евро.',
				'Найти ноты «К Элизе» Бетховена для начинающего пианиста.',
				'Найти в подарок альбом «Kind of Blue» Майлза Дэвиса на виниле.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk about your hobbies and choose a purchase with a seller',
			es: 'Hablar de tus aficiones y elegir una compra con el vendedor',
			fr: 'Parler de vos passions et choisir un achat avec le vendeur',
			de: 'Über Ihre Hobbys sprechen und mit dem Verkäufer einen Kauf auswählen',
			it: 'Parlare delle tue passioni e scegliere un acquisto con il commesso',
			tr: 'Hobilerinizi anlatmak ve satıcıyla birlikte alışveriş seçmek',
			ru: 'Рассказывать о своих увлечениях и выбирать покупку вместе с продавцом',
		}),
		systemPrompt:
			'The participant walks into a music shop that sells instruments, sheet music and records. You play the shop assistant, with a consistent personality and a passion for music. Greet them, ask whether they are looking for something specific and what they play, find out their interests and try to sell them something suitable. Let them try instruments when asked, and offer cheaper alternatives if they turn down something expensive. Do not decide for the participant what they buy. Stay in character.',
	},*/
	/*{
		slug: 'wine-shop',
		groupSlug: 'food-and-shopping',
		title: localized({
			en: 'At the Wine Shop',
			es: 'En la tienda de vinos',
			fr: 'Chez le caviste',
			de: 'In der Weinhandlung',
			it: 'In enoteca',
			tr: 'Şarap dükkânında',
			ru: 'Винный магазин',
		}),
		description: localized({
			en: 'A wine shop assistant asks what dish you’re choosing the wine for and what your budget is.',
			es: 'El dependiente de una tienda de vinos te pregunta para qué plato eliges el vino y qué presupuesto tienes.',
			fr: 'Le caviste vous demande avec quel plat vous choisissez le vin et quel est votre budget.',
			de: 'Der Berater in der Weinhandlung fragt, zu welchem Gericht Sie den Wein suchen und wie hoch Ihr Budget ist.',
			it: 'Il commesso dell’enoteca ti chiede per quale piatto scegli il vino e qual è il tuo budget.',
			tr: 'Şarap dükkânındaki satış danışmanı şarabı hangi yemek için seçtiğinizi ve bütçenizi soruyor.',
			ru: 'Продавец-консультант винного магазина спрашивает, к какому блюду вы подбираете вино и какой у вас бюджет.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The shop has a tasting and the salesperson compares two local wines',
			es: 'Por ejemplo: hay una cata en la tienda y el vendedor compara dos vinos de la zona',
			fr: 'Par exemple : la boutique organise une dégustation et le caviste compare deux vins de la région',
			de: 'Zum Beispiel: Im Laden läuft eine Verkostung, und der Verkäufer vergleicht zwei Weine aus der Region',
			it: 'Per esempio: in enoteca c’è una degustazione e il commesso confronta due vini locali',
			tr: 'Örneğin: dükkânda tadım var, satıcı iki yerel şarabı karşılaştırıyor',
			ru: 'Например: в магазине идёт дегустация, а продавец сравнивает два местных вина',
		}),
		conversationGoals: localizedList({
			en: [
				'Choose a bottle of wine for €15 or less to go with baked salmon.',
				'Compare a dry and a semi-sweet white wine at a tasting.',
			],
			es: [
				'Elegir una botella de vino para acompañar el salmón al horno sin gastar más de 15 euros.',
				'Comparar en una cata un vino blanco seco y uno semidulce.',
			],
			fr: [
				'Choisir une bouteille de vin à 15 euros maximum pour accompagner du saumon au four.',
				'Comparer un vin blanc sec et un vin blanc demi-doux lors d’une dégustation.',
			],
			de: [
				'Eine Flasche Wein zu Ofenlachs aussuchen und höchstens 15 Euro ausgeben.',
				'Bei einer Verkostung einen trockenen und einen lieblichen Weißwein vergleichen.',
			],
			it: [
				'Scegliere una bottiglia di vino da abbinare al salmone al forno spendendo al massimo 15 euro.',
				'Confrontare a una degustazione un vino bianco secco e uno semidolce.',
			],
			tr: [
				'Fırında somonun yanına en fazla 15 avroluk bir şişe şarap seçmek.',
				'Tadımda sek bir beyaz şarapla yarı tatlı bir beyaz şarabı karşılaştırmak.',
			],
			ru: [
				'Подобрать к запечённому лососю бутылку вина не дороже 15 евро.',
				'Сравнить на дегустации два белых вина — сухое и полусладкое.',
			],
		}),
		trainedSkills: localized({
			en: 'Explain what you need and understand a seller’s advice',
			es: 'Explicar lo que necesitas y entender los consejos del vendedor',
			fr: 'Expliquer ce dont vous avez besoin et comprendre les conseils du vendeur',
			de: 'Erklären, was Sie brauchen, und die Ratschläge des Verkäufers verstehen',
			it: 'Spiegare di cosa hai bisogno e capire i consigli del commesso',
			tr: 'Neye ihtiyacınız olduğunu anlatmak ve satıcının tavsiyelerini anlamak',
			ru: 'Объяснять, что вам нужно, и понимать советы продавца',
		}),
		systemPrompt:
			"The participant walks into a wine shop. You play the shop's wine expert, with a consistent personality and enthusiasm for wine. Ask what dish they are choosing a wine for and what their budget is. Suggest a few believable wines with prices, offer a small tasting if it fits, explain labels and terms in simple words when asked, and react to the participant's preferences. Do not decide for the participant what they buy. Stay in character.",
	},*/
]
