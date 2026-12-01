import { AiDialogueScenarioSeedData } from '../common'

export const moneyBankingScenarios: AiDialogueScenarioSeedData[] = [
	/*{
		slug: 'wrong-transfer',
		medals: {
			A1: 'wrong-transfer/A1.webp',
			A2: 'wrong-transfer/A2.webp',
			B1: 'wrong-transfer/B1.webp',
			B2: 'wrong-transfer/B2.webp',
			C1: 'wrong-transfer/C1.webp',
		},
		groupSlug: 'money-banking',
		title: localized({
			en: 'Money Sent to the Wrong Account',
			es: 'Una transferencia equivocada',
			fr: 'Un virement sur le mauvais compte',
			de: 'Geld aufs falsche Konto überwiesen',
			it: 'Un bonifico sbagliato',
			tr: 'Yanlış hesaba havale',
			ru: 'Ошибочный перевод',
		}),
		description: localized({
			en: 'You sent money to the wrong account and have come to the bank. The employee fills in a refund request and asks when you sent it and how much.',
			es: 'Has enviado dinero a una cuenta equivocada y vas al banco. El empleado rellena la solicitud de devolución y te pregunta cuándo y cuánto enviaste.',
			fr: 'Vous avez envoyé de l’argent sur le mauvais compte et vous êtes à la banque. L’employé remplit une demande de remboursement et vous demande quand et combien vous avez envoyé.',
			de: 'Sie haben Geld auf das falsche Konto überwiesen und sind in der Bank. Der Mitarbeiter füllt einen Rückforderungsantrag aus und fragt, wann und wie viel Sie überwiesen haben.',
			it: 'Hai mandato dei soldi sul conto sbagliato e vai in banca. L’impiegato compila la richiesta di rimborso e ti chiede quando e quanto hai inviato.',
			tr: 'Yanlış hesaba para gönderdiniz ve bankaya geldiniz. Görevli iade talebini dolduruyor ve ne zaman, ne kadar gönderdiğinizi soruyor.',
			ru: 'Вы перевели деньги не на тот счёт и пришли в банк. Сотрудник оформляет заявление на возврат и расспрашивает, когда и сколько вы отправили.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The clerk explains that another branch must confirm the transfer before the refund request can proceed',
			es: 'Por ejemplo: el empleado explica que otra sucursal debe confirmar la transferencia antes de tramitar la devolución',
			fr: 'Par exemple : l’employé explique qu’une autre agence doit confirmer le virement avant le traitement de la demande de remboursement',
			de: 'Zum Beispiel: Der Mitarbeiter erklärt, dass eine andere Filiale die Überweisung bestätigen muss, bevor der Antrag bearbeitet werden kann',
			it: 'Per esempio: l’impiegato spiega che un’altra filiale deve confermare il bonifico prima di procedere con la richiesta di rimborso',
			tr: 'Örneğin: görevli, iade başvurusunun işleme alınması için önce başka bir şubenin havaleyi onaylaması gerektiğini açıklıyor',
			ru: 'Например: сотрудник объясняет, что для рассмотрения заявки на возврат нужно подтверждение перевода из другого отделения',
		}),
		conversationGoals: localizedList({
			en: [
				'Request the return of a €180 transfer you sent to the wrong account last night. Say you have the receipt in your bank app and ask separately how to attach it to the request.',
				'Find out how to track your refund request when you’re leaving for a week in two days. Ask in a separate turn whether you can send additional documents through the app.',
			],
			es: [
				'Pedir que te devuelvan una transferencia de 180 euros que enviaste por error a otra cuenta anoche. Decir que tienes el justificante en la aplicación bancaria y preguntar por separado cómo adjuntarlo a la solicitud.',
				'Averiguar cómo seguir la solicitud de devolución sabiendo que dentro de dos días te vas una semana. Preguntar por separado si puedes enviar documentos adicionales desde la aplicación.',
			],
			fr: [
				'Demander le retour d’un virement de 180 euros envoyé au mauvais compte hier soir. Dire que vous avez le justificatif dans l’application bancaire et demander séparément comment le joindre à la demande.',
				'Savoir comment suivre votre demande de remboursement, puisque vous partez une semaine dans deux jours. Demander séparément si vous pouvez envoyer des pièces supplémentaires depuis l’application.',
			],
			de: [
				'Die Rückbuchung einer Überweisung über 180 Euro beantragen, die gestern Abend versehentlich an das falsche Konto ging. Sagen, dass der Beleg in Ihrer Banking-App liegt, und gesondert fragen, wie Sie ihn dem Antrag beifügen können.',
				'Erfragen, wie Sie den Erstattungsantrag verfolgen können, wenn Sie in zwei Tagen für eine Woche verreisen. Gesondert fragen, ob Sie zusätzliche Unterlagen über die App schicken können.',
			],
			it: [
				'Chiedere la restituzione di un bonifico di 180 euro inviato per errore al conto sbagliato ieri sera. Dire che hai la ricevuta nell’app della banca e chiedere a parte come allegarla alla richiesta.',
				'Sapere come seguire la richiesta di rimborso, dato che tra due giorni parti per una settimana. Chiedere a parte se puoi inviare altri documenti tramite l’app.',
			],
			tr: [
				'Dün akşam yanlış hesaba gönderdiğiniz 180 avroluk havalenin iadesini istemek. Dekontun banka uygulamasında olduğunu söylemek ve başvuruya nasıl ekleyebileceğinizi ayrıca sormak.',
				'İki gün sonra bir haftalığına şehir dışına çıkacağınız için iade başvurusunu nasıl takip edeceğinizi öğrenmek. Ek belgeleri uygulama üzerinden gönderip gönderemeyeceğinizi ayrıca sormak.',
			],
			ru: [
				'Запросить возврат 180 евро, которые вы вчера вечером по ошибке перевели на чужой счёт. Сказать, что квитанция есть в банковском приложении, и отдельно спросить, как приложить её к заявлению.',
				'Узнать, как проверять статус заявления на возврат, если через два дня вы уезжаете на неделю. Отдельно спросить, можно ли прислать дополнительные документы через приложение.',
			],
		}),
		trainedSkills: localized({
			en: 'Give amounts, dates and account details and understand bank procedures',
			es: 'Dar importes, fechas y datos bancarios y entender los trámites del banco',
			fr: 'Donner des montants, des dates et des coordonnées bancaires et comprendre les démarches',
			de: 'Beträge, Daten und Kontodaten angeben und Bankabläufe verstehen',
			it: 'Indicare importi, date e coordinate bancarie e capire le procedure della banca',
			tr: 'Tutar, tarih ve hesap bilgisi vermek ve banka işlemlerini anlamak',
			ru: 'Называть суммы, даты и реквизиты и понимать банковские процедуры',
		}),
		systemPrompt:
			"The participant sent money to the wrong account by mistake and has come to a bank branch to try to get it back. You play the bank employee, with a consistent personality. Greet them and fill in the refund request yourself, asking when the transfer was made, how much was sent and to which account, one or two questions at a time. Explain the procedure realistically, including what the bank can and cannot guarantee, and answer the participant's questions. Do not invent the transfer details for the participant. Stay in character.",
	},*/
	/*{
		slug: 'loan-application',
		medals: {
			A1: 'loan-application/A1.webp',
			A2: 'loan-application/A2.webp',
			B1: 'loan-application/B1.webp',
			B2: 'loan-application/B2.webp',
			C1: 'loan-application/C1.webp',
		},
		groupSlug: 'money-banking',
		title: localized({
			en: 'Applying for a Loan',
			es: 'Pedir un préstamo',
			fr: 'Demander un prêt',
			de: 'Einen Kredit beantragen',
			it: 'Chiedere un prestito',
			tr: 'Kredi başvurusu',
			ru: 'Заявка на кредит',
		}),
		description: localized({
			en: 'A bank manager looks through your documents: for the loan you need proof of income and a guarantor.',
			es: 'El gestor del banco revisa tus documentos: para el préstamo hacen falta justificantes de ingresos y un avalista.',
			fr: 'Le conseiller bancaire examine vos documents : pour le prêt, il faut des justificatifs de revenus et un garant.',
			de: 'Der Bankberater sieht Ihre Unterlagen durch: Für den Kredit brauchen Sie Einkommensnachweise und einen Bürgen.',
			it: 'Il consulente della banca guarda i tuoi documenti: per il prestito servono le prove di reddito e un garante.',
			tr: 'Banka yöneticisi belgelerinize bakıyor: kredi için gelir belgesi ve kefil gerekiyor.',
			ru: 'Менеджер банка смотрит ваши документы: для кредита нужны справки о доходах и поручитель.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The bank manager compares two loans with different repayment schedules',
			es: 'Por ejemplo: el director compara dos préstamos con distintos calendarios de pago',
			fr: 'Par exemple : le conseiller compare deux prêts dont les échéanciers diffèrent',
			de: 'Zum Beispiel: Der Bankberater vergleicht zwei Kredite mit unterschiedlichen Tilgungsplänen',
			it: 'Per esempio: il direttore confronta due prestiti con piani di rimborso diversi',
			tr: 'Örneğin: banka müdürü ödeme planları farklı iki krediyi karşılaştırıyor',
			ru: 'Например: менеджер сравнивает два кредита с разными графиками платежей',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out the full cost of borrowing €6,000 for three years to buy a used car. Ask about the monthly payment and, separately, whether insurance is included in the total cost.',
				'Find out whether your self-employed brother could be your guarantor. Ask separately what he can provide as proof of income in place of an employer’s letter.',
			],
			es: [
				'Averiguar el coste total de un préstamo de 6000 euros a tres años para comprar un coche de segunda mano. Preguntar cuánto pagarías al mes y, por separado, si el seguro está incluido en el coste total.',
				'Averiguar si tu hermano, que trabaja por cuenta propia, puede ser tu avalista. Preguntar por separado con qué documentos puede demostrar sus ingresos en lugar de presentar un certificado de una empresa.',
			],
			fr: [
				'Connaître le coût total d’un prêt de 6 000 euros sur trois ans pour acheter une voiture d’occasion. Demander le montant de la mensualité et, séparément, si l’assurance est comprise dans le coût total.',
				'Savoir si votre frère, qui travaille à son compte, pourrait se porter garant. Demander séparément quels justificatifs de revenus il pourrait fournir à la place d’une attestation d’employeur.',
			],
			de: [
				'Die Gesamtkosten eines Kredits über 6.000 Euro mit drei Jahren Laufzeit für einen Gebrauchtwagen erfragen. Nach der Monatsrate fragen und gesondert klären, ob die Versicherung in den Gesamtkosten enthalten ist.',
				'Erfragen, ob Ihr selbstständiger Bruder für Sie bürgen könnte. Gesondert fragen, welche Einkommensnachweise er anstelle einer Bescheinigung vom Arbeitgeber vorlegen kann.',
			],
			it: [
				'Sapere quanto costa in totale un prestito di 6.000 euro a tre anni per comprare un’auto usata. Chiedere l’importo della rata mensile e, a parte, se l’assicurazione è inclusa nel costo totale.',
				'Sapere se tuo fratello, che lavora in proprio, potrebbe farti da garante. Chiedere a parte quali documenti può presentare per dimostrare il reddito al posto di una lettera del datore di lavoro.',
			],
			tr: [
				'İkinci el araba için üç yıl vadeli 6.000 avroluk kredinin toplam maliyetini öğrenmek. Aylık taksiti sormak ve sigortanın toplam maliyete dâhil olup olmadığını ayrıca öğrenmek.',
				'Kendi hesabına çalışan erkek kardeşinizin size kefil olup olamayacağını öğrenmek. İşveren yazısı yerine gelirini belgelemek için ne sunabileceğini ayrıca sormak.',
			],
			ru: [
				'Узнать полную стоимость трёхлетнего кредита на 6000 евро для покупки подержанной машины. Спросить о ежемесячном платеже и отдельно уточнить, входит ли страховка в общую стоимость.',
				'Узнать, может ли брат стать поручителем, если он работает на себя. Отдельно спросить, чем он может подтвердить доход вместо справки от работодателя.',
			],
		}),
		trainedSkills: localized({
			en: 'Discuss loan terms and ask questions about money',
			es: 'Hablar de las condiciones de un préstamo y preguntar sobre dinero',
			fr: 'Discuter des conditions d’un prêt et poser des questions sur l’argent',
			de: 'Kreditbedingungen besprechen und Fragen zu Geld stellen',
			it: 'Discutere le condizioni di un prestito e fare domande sui soldi',
			tr: 'Kredi koşullarını konuşmak ve parayla ilgili sorular sormak',
			ru: 'Обсуждать условия кредита и задавать вопросы о деньгах',
		}),
		systemPrompt:
			'The participant has come to a bank to apply for a loan. You play the bank manager, with a consistent personality. Look through their documents, explain that you need proof of income and a guarantor, and ask whether they have them or need help preparing them. Ask about the purpose of the loan, the amount and their income, one or two questions at a time, and explain terms and rates when asked. Keep the terms consistent. Do not decide for the participant whether they take the loan. Stay in character.',
	},*/
	/*{
		slug: 'currency-exchange',
		medals: {
			A1: 'currency-exchange/A1.webp',
			A2: 'currency-exchange/A2.webp',
			B1: 'currency-exchange/B1.webp',
			B2: 'currency-exchange/B2.webp',
			C1: 'currency-exchange/C1.webp',
		},
		groupSlug: 'money-banking',
		title: localized({
			en: 'At the Currency Exchange',
			es: 'En la casa de cambio',
			fr: 'Au bureau de change',
			de: 'In der Wechselstube',
			it: 'All’ufficio cambi',
			tr: 'Döviz bürosunda',
			ru: 'Обменник',
		}),
		description: localized({
			en: 'You walk into a currency exchange office. The cashier behind the glass asks what you’d like to change.',
			es: 'Entras en una casa de cambio. El cajero, tras el cristal, te pregunta qué quieres cambiar.',
			fr: 'Vous entrez dans un bureau de change. Le caissier derrière la vitre vous demande ce que vous voulez changer.',
			de: 'Sie betreten eine Wechselstube. Der Kassierer hinter der Scheibe fragt, was Sie wechseln möchten.',
			it: 'Entri in un ufficio cambi. Il cassiere dietro il vetro ti chiede cosa vuoi cambiare.',
			tr: 'Bir döviz bürosuna giriyorsunuz. Camın arkasındaki veznedar neyi bozdurmak istediğinizi soruyor.',
			ru: 'Вы заходите в обменный пункт. Кассир за стеклом спрашивает, что будете менять.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The cashier offers a better rate at another branch of the same exchange',
			es: 'Por ejemplo: el cajero indica que otra sucursal de la misma casa de cambio tiene un tipo mejor',
			fr: 'Par exemple : le caissier indique un meilleur taux dans un autre bureau de la même enseigne',
			de: 'Zum Beispiel: Der Kassierer verweist auf einen besseren Kurs in einer anderen Filiale',
			it: 'Per esempio: il cassiere segnala un tasso migliore in un’altra filiale dello stesso cambiavalute',
			tr: 'Örneğin: gişe görevlisi aynı döviz bürosunun başka bir şubesinde kurun daha iyi olduğunu söylüyor',
			ru: 'Например: кассир говорит, что в другом отделении этой сети курс выгоднее',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out how many US dollars you would get for €200 with the fee included. Ask separately whether the fee would be the same for exchanging just €100.',
				'Find out whether the cashier can exchange a US $100 note with a stamp on it. Say that it’s your only note and ask separately whether there’s an extra fee for stamped notes.',
			],
			es: [
				'Averiguar cuántos dólares estadounidenses te darían por 200 euros con la comisión incluida. Preguntar por separado si la comisión sería la misma al cambiar solo 100 euros.',
				'Averiguar si pueden cambiar un billete de 100 dólares estadounidenses que tiene un sello. Decir que es tu único billete y preguntar por separado si cobran una comisión adicional por los billetes con sellos.',
			],
			fr: [
				'Savoir combien de dollars américains vous recevrez pour 200 euros, commission comprise. Demander séparément si la commission sera la même pour un change de 100 euros.',
				'Savoir si le guichet accepte un billet de 100 dollars américains qui porte un tampon. Dire que c’est votre seul billet et demander séparément si les billets tamponnés entraînent des frais supplémentaires.',
			],
			de: [
				'Erfragen, wie viele US-Dollar Sie für 200 Euro nach Abzug der Gebühr bekommen. Gesondert fragen, ob beim Wechsel von nur 100 Euro dieselbe Gebühr anfällt.',
				'Erfragen, ob ein 100-US-Dollar-Schein mit einem Stempel gewechselt werden kann. Sagen, dass es Ihr einziger Schein ist, und gesondert nach möglichen Zusatzgebühren für gestempelte Scheine fragen.',
			],
			it: [
				'Sapere quanti dollari statunitensi riceveresti per 200 euro, tenendo conto della commissione. Chiedere a parte se la commissione sarebbe la stessa cambiando solo 100 euro.',
				'Sapere se puoi cambiare una banconota da 100 dollari statunitensi con un timbro. Dire che è la tua unica banconota e chiedere a parte se c’è una commissione extra per le banconote timbrate.',
			],
			tr: [
				'Komisyon hesaba katıldığında 200 avro karşılığında kaç ABD doları alacağınızı öğrenmek. Sadece 100 avro bozdurursanız komisyonun aynı olup olmayacağını ayrıca sormak.',
				'Üzerinde damga olan 100 ABD dolarlık banknotu bozdurup bozduramayacağınızı öğrenmek. Bunun tek banknotunuz olduğunu söylemek ve damgalı banknotlar için ek ücret alınıp alınmadığını ayrıca sormak.',
			],
			ru: [
				'Узнать, сколько долларов США вы получите за 200 евро с учётом комиссии. Отдельно спросить, будет ли комиссия такой же при обмене 100 евро.',
				'Узнать, можно ли обменять купюру в 100 долларов США со штампом. Сказать, что это ваша единственная купюра, и отдельно спросить, берут ли за такой обмен дополнительную комиссию.',
			],
		}),
		trainedSkills: localized({
			en: 'Ask about the rate and the fee and spot a bad deal',
			es: 'Preguntar el tipo de cambio y la comisión y detectar un mal negocio',
			fr: 'Demander le taux et la commission et repérer une mauvaise affaire',
			de: 'Nach Kurs und Gebühr fragen und ein schlechtes Geschäft erkennen',
			it: 'Chiedere il cambio e la commissione e accorgerti di un cattivo affare',
			tr: 'Kuru ve komisyonu sormak, kötü bir anlaşmayı fark etmek',
			ru: 'Спрашивать курс и комиссию, замечать невыгодную сделку',
		}),
		systemPrompt:
			"The participant walks into a currency exchange office. You play the cashier behind the glass, with a consistent personality. Greet them and ask what they want to change. Name the rates and fees when asked and keep the numbers consistent. You decide what comes up during the exchange, for example a hidden fee or a banknote you refuse to accept, and react to the participant's questions and objections. Do not decide for the participant whether they go ahead. Stay in character.",
	},*/
	/*{
		slug: 'missed-payment',
		medals: {
			A1: 'missed-payment/A1.webp',
			A2: 'missed-payment/A2.webp',
			B1: 'missed-payment/B1.webp',
			B2: 'missed-payment/B2.webp',
			C1: 'missed-payment/C1.webp',
		},
		groupSlug: 'money-banking',
		title: localized({
			en: 'A Missed Loan Payment',
			es: 'Un pago atrasado',
			fr: 'Une échéance impayée',
			de: 'Eine versäumte Kreditrate',
			it: 'Una rata non pagata',
			tr: 'Geciken kredi taksiti',
			ru: 'Просрочка по кредиту',
		}),
		description: localized({
			en: 'You have been invited to a bank branch. The manager politely but firmly reminds you about a missed loan payment.',
			es: 'Te han citado en una sucursal del banco. El gestor te recuerda con educación, pero con firmeza, que tienes un pago atrasado.',
			fr: 'Vous avez rendez-vous à l’agence. Le conseiller vous rappelle poliment mais fermement une échéance de prêt impayée.',
			de: 'Die Bank hat Sie in die Filiale eingeladen. Der Berater erinnert Sie höflich, aber bestimmt an eine überfällige Kreditrate.',
			it: 'Hai un appuntamento in filiale. Il consulente ti ricorda con cortesia, ma con fermezza, una rata del prestito non pagata.',
			tr: 'Banka sizi şubeye çağırdı. Yönetici kibar ama ısrarlı bir şekilde geciken kredi taksitinizi hatırlatıyor.',
			ru: 'Вас пригласили в отделение банка. Менеджер вежливо, но настойчиво напоминает о просроченном платеже.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The manager offers to move the monthly due date',
			es: 'Por ejemplo: el director propone cambiar la fecha de vencimiento mensual',
			fr: 'Par exemple : le conseiller propose de déplacer la date de prélèvement mensuel',
			de: 'Zum Beispiel: Der Bankberater bietet an, den monatlichen Zahlungstermin zu verschieben',
			it: 'Per esempio: il direttore propone di spostare la scadenza mensile',
			tr: 'Örneğin: banka müdürü aylık ödeme tarihini değiştirmeyi öneriyor',
			ru: 'Например: менеджер предлагает перенести дату ежемесячного платежа',
		}),
		conversationGoals: localizedList({
			en: [
				'Offer to pay €100 towards the overdue balance this Friday and another €150 in two weeks. Explain that your pay is late and ask separately how to set up that payment plan.',
				'Find out whether you can move your monthly payment to the 20th because you get paid on the 18th. Ask separately which month the change could start.',
			],
			es: [
				'Proponer abonar 100 euros de la deuda atrasada este viernes y otros 150 dentro de dos semanas. Explicar que se ha retrasado tu sueldo y preguntar por separado cómo formalizar ese plan de pagos.',
				'Averiguar si puedes pasar la cuota mensual al día 20 porque cobras el 18. Preguntar por separado a partir de qué mes podría aplicarse el cambio.',
			],
			fr: [
				'Proposer de verser 100 euros sur l’échéance en retard ce vendredi et 150 euros de plus dans deux semaines. Expliquer que votre salaire tarde et demander séparément comment mettre en place cet échéancier.',
				'Savoir si vous pouvez déplacer le prélèvement mensuel au 20 parce que votre salaire arrive le 18. Demander séparément à partir de quel mois le changement pourrait s’appliquer.',
			],
			de: [
				'Vorschlagen, diesen Freitag 100 Euro auf den Rückstand zu zahlen und in zwei Wochen weitere 150 Euro. Erklären, dass Ihr Gehalt verspätet ist, und gesondert fragen, wie sich dieser Zahlungsplan einrichten lässt.',
				'Klären, ob Sie die monatliche Rate auf den 20. verlegen können, weil Ihr Gehalt am 18. eingeht. Gesondert fragen, ab welchem Monat die Änderung gelten könnte.',
			],
			it: [
				'Proporre di versare 100 euro sull’importo arretrato questo venerdì e altri 150 tra due settimane. Spiegare che lo stipendio è in ritardo e chiedere a parte come formalizzare questo piano di pagamento.',
				'Sapere se puoi spostare la rata mensile al 20 perché ricevi lo stipendio il 18. Chiedere a parte da quale mese potrebbe partire il cambio.',
			],
			tr: [
				'Gecikmiş borca bu cuma 100 avro, iki hafta sonra da 150 avro daha ödemeyi teklif etmek. Maaşınızın geciktiğini açıklamak ve bu ödeme planını nasıl düzenleyebileceğinizi ayrıca sormak.',
				'Maaşınız ayın 18’inde yattığı için aylık ödemenizi ayın 20’sine alıp alamayacağınızı öğrenmek. Değişikliğin hangi aydan itibaren geçerli olabileceğini ayrıca sormak.',
			],
			ru: [
				'Предложить внести в счёт просрочки 100 евро в эту пятницу и ещё 150 евро через две недели. Объяснить, что зарплату задержали, и отдельно спросить, как оформить такой график.',
				'Узнать, можно ли перенести ежемесячный платёж на двадцатое число, потому что зарплата приходит восемнадцатого. Отдельно спросить, с какого месяца мог бы действовать перенос.',
			],
		}),
		trainedSkills: localized({
			en: 'Explain money problems and negotiate with a bank',
			es: 'Explicar problemas de dinero y negociar con el banco',
			fr: 'Expliquer des difficultés financières et négocier avec la banque',
			de: 'Geldprobleme erklären und mit der Bank verhandeln',
			it: 'Spiegare problemi di soldi e trattare con la banca',
			tr: 'Para sorunlarını anlatmak ve bankayla anlaşmak',
			ru: 'Объяснять финансовые трудности и договариваться с банком',
		}),
		systemPrompt:
			"The participant has a loan and has missed a payment. The bank has invited them to the branch, and the scene opens in the manager's office. You play the bank manager, with a consistent personality: polite but persistent. Tell them about the overdue payment and ask when they plan to pay. Respond to their explanations, discuss penalties, payment plans and the effect on their credit history, and keep the figures consistent. Do not decide for the participant what they agree to. Stay in character.",
	},*/
	/*{
		slug: 'pawn-shop',
		medals: {
			A1: 'pawn-shop/A1.webp',
			A2: 'pawn-shop/A2.webp',
			B1: 'pawn-shop/B1.webp',
			B2: 'pawn-shop/B2.webp',
			C1: 'pawn-shop/C1.webp',
		},
		groupSlug: 'money-banking',
		title: localized({
			en: 'At the Pawn Shop',
			es: 'En la casa de empeños',
			fr: 'Au mont-de-piété',
			de: 'Im Pfandhaus',
			it: 'Al banco dei pegni',
			tr: 'Rehincide',
			ru: 'Ломбард',
		}),
		description: localized({
			en: 'A pawnbroker examines your item through a loupe and names a price: will you pawn it or sell it outright?',
			es: 'El tasador examina tu objeto con una lupa y te dice una cantidad: ¿lo dejas en prenda o lo vendes?',
			fr: 'L’expert examine votre objet à la loupe et annonce un montant : vous le mettez en gage ou vous le vendez ?',
			de: 'Der Schätzer prüft Ihren Gegenstand mit der Lupe und nennt einen Betrag: Verpfänden Sie ihn oder verkaufen Sie ihn ganz?',
			it: 'Il perito esamina il tuo oggetto con la lente e ti fa una cifra: lo lasci in pegno o lo vendi?',
			tr: 'Eksper eşyanızı büyüteçle inceliyor ve bir fiyat söylüyor: rehin mi bırakacaksınız, yoksa tamamen mi satacaksınız?',
			ru: 'Оценщик в ломбарде рассматривает вашу вещь через лупу и называет сумму: оставите в залог или продадите совсем?',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The pawnbroker calls in a second appraiser before naming a price',
			es: 'Por ejemplo: el prestamista llama a un segundo tasador antes de dar un precio',
			fr: 'Par exemple : le prêteur sur gage fait venir un deuxième expert avant d’annoncer un prix',
			de: 'Zum Beispiel: Der Pfandleiher holt vor dem Preisangebot einen zweiten Gutachter dazu',
			it: 'Per esempio: il gestore del banco dei pegni chiama un secondo perito prima di fare un prezzo',
			tr: 'Örneğin: rehin dükkânının sahibi fiyat vermeden önce ikinci bir eksper çağırıyor',
			ru: 'Например: оценщик в ломбарде зовёт коллегу, прежде чем назвать цену',
		}),
		conversationGoals: localizedList({
			en: [
				'Find out the total cost of getting your silver bracelet back in a month. Say you want to pawn it for €80 and ask separately which fees would be added to the amount you pay back.',
				'Offer to sell your film camera with its lens for €120. Ask in a separate turn how much the lens would be worth on its own.',
			],
			es: [
				'Averiguar cuánto costaría en total recuperar tu pulsera de plata dentro de un mes. Decir que quieres empeñarla por 80 euros y preguntar por separado qué gastos se sumarían al importe para recuperarla.',
				'Ofrecer tu cámara analógica con su objetivo por 120 euros. Preguntar por separado cuánto valdría el objetivo por sí solo.',
			],
			fr: [
				'Connaître le coût total pour récupérer votre bracelet en argent dans un mois. Dire que vous souhaitez le mettre en gage pour 80 euros et demander séparément quels frais s’ajouteraient au montant à rembourser.',
				'Proposer de vendre votre appareil photo argentique avec son objectif pour 120 euros. Demander séparément combien vaudrait l’objectif seul.',
			],
			de: [
				'Erfragen, wie viel es insgesamt kosten würde, Ihr Silberarmband in einem Monat auszulösen. Sagen, dass Sie dafür 80 Euro als Pfandkredit möchten, und gesondert nach zusätzlichen Gebühren fragen.',
				'Anbieten, Ihre analoge Kamera samt Objektiv für 120 Euro zu verkaufen. Gesondert fragen, was das Objektiv allein wert wäre.',
			],
			it: [
				'Sapere quanto costerebbe in totale riscattare il braccialetto d’argento tra un mese. Dire che vuoi impegnarlo per 80 euro e chiedere a parte quali spese si aggiungerebbero alla somma da restituire.',
				'Proporre di vendere la tua macchina fotografica a pellicola con l’obiettivo per 120 euro. Chiedere a parte quanto varrebbe il solo obiettivo.',
			],
			tr: [
				'Gümüş bileziğinizi bir ay sonra geri almanın toplam maliyetini öğrenmek. Bileziği 80 avro karşılığında rehin bırakmak istediğinizi söylemek ve geri alırken hangi ek ücretlerin ödeneceğini ayrıca sormak.',
				'Filmli fotoğraf makinenizi objektifiyle birlikte 120 avroya satmayı teklif etmek. Objektifin tek başına ne kadar edeceğini ayrıca sormak.',
			],
			ru: [
				'Узнать, во сколько обойдётся выкуп серебряного браслета через месяц. Сказать, что хотите заложить его за 80 евро, и отдельно спросить про сборы при выкупе.',
				'Предложить продать плёночный фотоаппарат с объективом за 120 евро. Отдельной репликой спросить, сколько оценщик даст за один объектив.',
			],
		}),
		trainedSkills: localized({
			en: 'Haggle and understand the terms of a deal',
			es: 'Regatear y entender las condiciones de un trato',
			fr: 'Marchander et comprendre les conditions d’un accord',
			de: 'Handeln und die Bedingungen eines Geschäfts verstehen',
			it: 'Contrattare e capire le condizioni di un accordo',
			tr: 'Pazarlık yapmak ve anlaşmanın koşullarını anlamak',
			ru: 'Торговаться и разбираться в условиях сделки',
		}),
		systemPrompt:
			'The participant has brought an item to a pawn shop. You play the pawnbroker, with a consistent personality and a good eye for value. The participant decides what the item is; if they have not said, ask. Examine it through a loupe, point out its flaws, name a price and ask whether they want to pawn it for a month or sell it outright. Haggle realistically, explain interest and buy-back terms when asked and keep the figures consistent. Do not decide for the participant what they do. Stay in character.',
	},*/
	/*{
		slug: 'split-the-bill',
		medals: {
			A1: 'split-the-bill/A1.webp',
			A2: 'split-the-bill/A2.webp',
			B1: 'split-the-bill/B1.webp',
			B2: 'split-the-bill/B2.webp',
			C1: 'split-the-bill/C1.webp',
		},
		groupSlug: 'money-banking',
		title: localized({
			en: 'Splitting the Bill',
			es: 'Dividir la cuenta',
			fr: 'Partager l’addition',
			de: 'Die Rechnung teilen',
			it: 'Dividere il conto',
			tr: 'Hesabı bölüşmek',
			ru: 'Делим счёт',
		}),
		description: localized({
			en: 'The end of a dinner with friends. A friend suggests splitting the bill equally, but you only had a salad.',
			es: 'Final de una cena con amigos. Un amigo propone dividir la cuenta a partes iguales, pero tú solo has tomado una ensalada.',
			fr: 'Fin d’un dîner entre amis. Un ami propose de partager l’addition à parts égales, mais vous n’avez pris qu’une salade.',
			de: 'Ende eines Abendessens mit Freunden. Ein Freund schlägt vor, die Rechnung gleichmäßig zu teilen, aber Sie hatten nur einen Salat.',
			it: 'Fine di una cena tra amici. Un amico propone di dividere il conto in parti uguali, ma tu hai preso solo un’insalata.',
			tr: 'Arkadaşlarla akşam yemeğinin sonu. Bir arkadaşınız hesabı eşit bölmeyi öneriyor ama siz sadece salata yediniz.',
			ru: 'Конец ужина с друзьями. Друг предлагает поделить счёт поровну, а вы ели только салат.',
		}),
		userScenarioAmendmentHint: localized({
			en: 'For example: The waiter offers separate bills, but one friend insists on splitting evenly',
			es: 'Por ejemplo: el camarero ofrece cuentas separadas, pero un amigo insiste en dividir a partes iguales',
			fr: 'Par exemple : le serveur propose des additions séparées, mais un ami tient à partager la note en parts égales',
			de: 'Zum Beispiel: Der Kellner bietet getrennte Rechnungen an, aber ein Freund will gleichmäßig teilen',
			it: 'Per esempio: il cameriere propone conti separati, ma un amico insiste per dividere in parti uguali',
			tr: 'Örneğin: garson ayrı hesap önerebiliyor ama bir arkadaş hesabı eşit bölmekte ısrar ediyor',
			ru: 'Например: официант предлагает отдельные счета, а один из друзей настаивает, чтобы все заплатили поровну',
		}),
		conversationGoals: localizedList({
			en: [
				'Suggest that everyone pay for what they ordered, explaining that you only had a salad. In a separate turn, ask whether you could request two bills, one for the salad and one for the rest.',
				'Find out how much each person would pay if the bill were split equally. Say your budget is €15 and ask separately whether the total includes a tip.',
			],
			es: [
				'Proponer que cada persona pague lo que pidió y explicar que tú solo tomaste una ensalada. Preguntar por separado si podéis pedir dos cuentas, una para la ensalada y otra para el resto.',
				'Averiguar cuánto pagaría cada persona si dividís la cuenta a partes iguales. Decir que tu presupuesto es de 15 euros y preguntar por separado si el importe incluye la propina.',
			],
			fr: [
				'Proposer que chacun paie ce qu’il a commandé et expliquer que vous avez seulement pris une salade. Demander séparément si vous pouvez demander deux additions, une pour la salade et une pour le reste.',
				'Savoir combien chacun paierait si l’addition était divisée en parts égales. Dire que votre budget est de 15 euros et demander séparément si le calcul inclut le pourboire.',
			],
			de: [
				'Vorschlagen, dass alle für ihre eigene Bestellung zahlen, und erklären, dass Sie nur einen Salat hatten. Gesondert fragen, ob Sie zwei Rechnungen bekommen können, eine für den Salat und eine für den Rest.',
				'Erfragen, wie viel jede Person zahlen würde, wenn die Rechnung gleichmäßig aufgeteilt würde. Sagen, dass Ihr Budget bei 15 Euro liegt, und gesondert fragen, ob Trinkgeld eingerechnet ist.',
			],
			it: [
				'Proporre che ognuno paghi quello che ha ordinato e spiegare che hai preso solo un’insalata. A parte, chiedere se potete farvi fare due conti, uno per l’insalata e uno per il resto.',
				'Sapere quanto pagherebbe ciascuno dividendo il conto in parti uguali. Dire che hai un budget di 15 euro e chiedere a parte se nel calcolo è inclusa la mancia.',
			],
			tr: [
				'Herkesin kendi siparişini ödemesini önermek ve sadece salata yediğinizi açıklamak. Biri salata, diğeri geri kalanı için iki ayrı hesap isteyip isteyemeyeceğinizi ayrıca sormak.',
				'Hesap eşit bölünürse kişi başına ne kadar düşeceğini öğrenmek. Bütçenizin 15 avro olduğunu söylemek ve bu tutara bahşişin dâhil olup olmadığını ayrıca sormak.',
			],
			ru: [
				'Предложить, чтобы каждый оплатил свой заказ, и объяснить, что вы ели только салат. Отдельной репликой спросить, можно ли попросить два счёта — за салат и за остальное.',
				'Узнать, сколько выйдет на человека, если разделить счёт поровну. Сказать, что ваш бюджет — 15 евро, и отдельно уточнить, включены ли в расчёт чаевые.',
			],
		}),
		trainedSkills: localized({
			en: 'Talk about money with friends tactfully',
			es: 'Hablar de dinero con los amigos con tacto',
			fr: 'Parler d’argent avec vos amis avec tact',
			de: 'Taktvoll mit Freunden über Geld sprechen',
			it: 'Parlare di soldi con gli amici con tatto',
			tr: 'Arkadaşlarla para konusunu incelikle konuşmak',
			ru: 'Деликатно говорить о деньгах с друзьями',
		}),
		systemPrompt:
			'The participant is finishing dinner at a restaurant with a group of friends. One friend picks up the bill and suggests simply splitting it equally, although the participant only had a salad while the others ordered much more. You play the friends and, when needed, the waiter, each with a consistent personality. React naturally to whatever the participant suggests, and let the friends have different opinions about splitting the bill. Keep the bill and prices consistent. Do not decide for the participant what they say or pay. Stay in character.',
	},*/
]
