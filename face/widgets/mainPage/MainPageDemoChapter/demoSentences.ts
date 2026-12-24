import type { LanguageCode } from '@/shared/utils/languages'

type LocalizedText = Record<LanguageCode, string>

type DemoSentence = {
	text: LocalizedText
	phrases: {
		text: LocalizedText
		examples: LocalizedText[]
	}[]
}

// В английском и испанском текстах фразы идут в порядке чтения и покрывают все слова.
// У предложения свой перевод, поскольку в других языках порядок слов может отличаться.
export const demoSentences: DemoSentence[] = [
	{
		text: {
			en: 'The taxi pulled up in front of the hotel.',
			es: 'El taxi se detuvo frente al hotel.',
			ru: 'Такси остановилось перед отелем.',
			fr: 'Le taxi s’est arrêté devant l’hôtel.',
			de: 'Das Taxi hielt vor dem Hotel.',
			it: 'Il taxi si è fermato davanti all’albergo.',
			tr: 'Taksi otelin önünde durdu.',
		},
		phrases: [
			{
				text: {
					en: 'The taxi pulled up',
					es: 'El taxi se detuvo',
					ru: 'Такси остановилось',
					fr: 'Le taxi s’est arrêté',
					de: 'Das Taxi hielt an',
					it: 'Il taxi si è fermato',
					tr: 'Taksi durdu',
				},
				examples: [
					{
						en: 'The taxi pulled up beside me.',
						es: 'El taxi se detuvo a mi lado.',
						ru: 'Такси остановилось рядом со мной.',
						fr: 'Le taxi s’est arrêté à côté de moi.',
						de: 'Das Taxi hielt neben mir.',
						it: 'Il taxi si è fermato accanto a me.',
						tr: 'Taksi yanımda durdu.',
					},
					{
						en: 'The taxi pulled up at the wrong address.',
						es: 'El taxi se detuvo en la dirección equivocada.',
						ru: 'Такси подъехало не по тому адресу.',
						fr: 'Le taxi s’est arrêté à la mauvaise adresse.',
						de: 'Das Taxi hielt an der falschen Adresse.',
						it: 'Il taxi si è fermato all’indirizzo sbagliato.',
						tr: 'Taksi yanlış adreste durdu.',
					},
				],
			},
			{
				text: {
					en: 'in front of the hotel',
					es: 'frente al hotel',
					ru: 'перед отелем',
					fr: 'devant l’hôtel',
					de: 'vor dem Hotel',
					it: 'davanti all’albergo',
					tr: 'otelin önünde',
				},
				examples: [
					{
						en: 'Meet me in front of the hotel.',
						es: 'Nos vemos frente al hotel.',
						ru: 'Встретимся перед отелем.',
						fr: 'On se retrouve devant l’hôtel.',
						de: 'Wir treffen uns vor dem Hotel.',
						it: 'Ci vediamo davanti all’albergo.',
						tr: 'Otelin önünde buluşalım.',
					},
					{
						en: 'There is a fountain in front of the hotel.',
						es: 'Hay una fuente frente al hotel.',
						ru: 'Перед отелем есть фонтан.',
						fr: 'Il y a une fontaine devant l’hôtel.',
						de: 'Vor dem Hotel steht ein Brunnen.',
						it: 'C’è una fontana davanti all’albergo.',
						tr: 'Otelin önünde bir çeşme var.',
					},
				],
			},
		],
	},
	{
		text: {
			en: 'I reached for my wallet, but my pocket was empty.',
			es: 'Busqué mi cartera, pero tenía el bolsillo vacío.',
			ru: 'Я потянулся за кошельком, но карман был пуст.',
			fr: 'J’ai voulu sortir mon portefeuille, mais ma poche était vide.',
			de: 'Ich griff nach meinem Geldbeutel, aber meine Tasche war leer.',
			it: 'Ho fatto per prendere il portafoglio, ma la tasca era vuota.',
			tr: 'Cüzdanımı almak için elimi cebime attım ama cebim boştu.',
		},
		phrases: [
			{
				text: {
					en: 'I reached for my wallet',
					es: 'Busqué mi cartera',
					ru: 'Я потянулся за кошельком',
					fr: 'J’ai voulu sortir mon portefeuille',
					de: 'Ich griff nach meinem Geldbeutel',
					it: 'Ho fatto per prendere il portafoglio',
					tr: 'Cüzdanıma uzandım',
				},
				examples: [
					{
						en: 'I reached for my wallet to pay.',
						es: 'Busqué mi cartera para pagar.',
						ru: 'Я потянулся за кошельком, чтобы заплатить.',
						fr: 'J’ai voulu sortir mon portefeuille pour payer.',
						de: 'Ich griff nach meinem Geldbeutel, um zu bezahlen.',
						it: 'Ho fatto per prendere il portafoglio per pagare.',
						tr: 'Ödeme yapmak için cüzdanıma uzandım.',
					},
					{
						en: 'I reached for my wallet out of habit.',
						es: 'Busqué mi cartera por costumbre.',
						ru: 'Я по привычке потянулся за кошельком.',
						fr: 'Par habitude, j’ai voulu sortir mon portefeuille.',
						de: 'Aus Gewohnheit griff ich nach meinem Geldbeutel.',
						it: 'Per abitudine ho fatto per prendere il portafoglio.',
						tr: 'Alışkanlıkla cüzdanıma uzandım.',
					},
				],
			},
			{
				text: {
					en: 'but my pocket was empty',
					es: 'pero tenía el bolsillo vacío',
					ru: 'но карман был пуст',
					fr: 'mais ma poche était vide',
					de: 'aber meine Tasche war leer',
					it: 'ma la tasca era vuota',
					tr: 'ama cebim boştu',
				},
				examples: [
					{
						en: 'I looked for a coin, but my pocket was empty.',
						es: 'Busqué una moneda, pero tenía el bolsillo vacío.',
						ru: 'Я поискал монетку, но карман был пуст.',
						fr: 'J’ai cherché une pièce, mais ma poche était vide.',
						de: 'Ich suchte nach einer Münze, aber meine Tasche war leer.',
						it: 'Ho cercato una moneta, ma la tasca era vuota.',
						tr: 'Bozuk para aradım ama cebim boştu.',
					},
					{
						en: 'I felt a vibration, but my pocket was empty.',
						es: 'Sentí una vibración, pero tenía el bolsillo vacío.',
						ru: 'Я почувствовал вибрацию, но карман был пуст.',
						fr: 'J’ai senti une vibration, mais ma poche était vide.',
						de: 'Ich spürte ein Vibrieren, aber meine Tasche war leer.',
						it: 'Ho sentito una vibrazione, ma la tasca era vuota.',
						tr: 'Bir titreşim hissettim ama cebim boştu.',
					},
				],
			},
		],
	},
	{
		text: {
			en: 'The driver turned around with a smile.',
			es: 'El conductor se dio la vuelta con una sonrisa.',
			ru: 'Водитель с улыбкой обернулся.',
			fr: 'Le chauffeur s’est retourné avec un sourire.',
			de: 'Der Fahrer drehte sich lächelnd um.',
			it: 'L’autista si è girato con un sorriso.',
			tr: 'Şoför gülümseyerek arkasını döndü.',
		},
		phrases: [
			{
				text: {
					en: 'The driver turned around',
					es: 'El conductor se dio la vuelta',
					ru: 'Водитель обернулся',
					fr: 'Le chauffeur s’est retourné',
					de: 'Der Fahrer drehte sich um',
					it: 'L’autista si è girato',
					tr: 'Şoför arkasını döndü',
				},
				examples: [
					{
						en: 'The driver turned around to look at us.',
						es: 'El conductor se dio la vuelta para mirarnos.',
						ru: 'Водитель обернулся, чтобы посмотреть на нас.',
						fr: 'Le chauffeur s’est retourné pour nous regarder.',
						de: 'Der Fahrer drehte sich um, um uns anzusehen.',
						it: 'L’autista si è girato per guardarci.',
						tr: 'Şoför bize bakmak için arkasını döndü.',
					},
					{
						en: 'The driver turned around when I sneezed.',
						es: 'El conductor se dio la vuelta cuando estornudé.',
						ru: 'Когда я чихнул, водитель обернулся.',
						fr: 'Le chauffeur s’est retourné quand j’ai éternué.',
						de: 'Der Fahrer drehte sich um, als ich nieste.',
						it: 'L’autista si è girato quando ho starnutito.',
						tr: 'Hapşırınca şoför arkasını döndü.',
					},
				],
			},
			{
				text: {
					en: 'with a smile',
					es: 'con una sonrisa',
					ru: 'с улыбкой',
					fr: 'avec un sourire',
					de: 'mit einem Lächeln',
					it: 'con un sorriso',
					tr: 'gülümseyerek',
				},
				examples: [
					{
						en: 'She greeted us with a smile.',
						es: 'Nos recibió con una sonrisa.',
						ru: 'Она встретила нас с улыбкой.',
						fr: 'Elle nous a accueillis avec un sourire.',
						de: 'Sie begrüßte uns mit einem Lächeln.',
						it: 'Ci ha accolto con un sorriso.',
						tr: 'Bizi gülümseyerek karşıladı.',
					},
					{
						en: 'He said goodbye with a smile.',
						es: 'Se despidió con una sonrisa.',
						ru: 'Он с улыбкой попрощался.',
						fr: 'Il a dit au revoir avec un sourire.',
						de: 'Er verabschiedete sich mit einem Lächeln.',
						it: 'Ci ha salutato con un sorriso.',
						tr: 'Gülümseyerek veda etti.',
					},
				],
			},
		],
	},
	{
		text: {
			en: '“You left your wallet on the back seat.”',
			es: '«Te dejaste la cartera en el asiento de atrás».',
			ru: '«Вы оставили кошелёк на заднем сиденье».',
			fr: '« Vous avez oublié votre portefeuille sur la banquette arrière. »',
			de: '„Sie haben Ihren Geldbeutel auf dem Rücksitz liegen lassen.“',
			it: '«Ha dimenticato il portafoglio sul sedile posteriore».',
			tr: '“Cüzdanınızı arka koltukta unuttunuz.”',
		},
		phrases: [
			{
				text: {
					en: 'You left your wallet',
					es: 'Te dejaste la cartera',
					ru: 'Вы оставили кошелёк',
					fr: 'Vous avez oublié votre portefeuille',
					de: 'Sie haben Ihren Geldbeutel liegen lassen',
					it: 'Ha dimenticato il portafoglio',
					tr: 'Cüzdanınızı unuttunuz',
				},
				examples: [
					{
						en: 'You left your wallet at home.',
						es: 'Te dejaste la cartera en casa.',
						ru: 'Вы оставили кошелёк дома.',
						fr: 'Vous avez oublié votre portefeuille chez vous.',
						de: 'Sie haben Ihren Geldbeutel zu Hause liegen lassen.',
						it: 'Ha dimenticato il portafoglio a casa.',
						tr: 'Cüzdanınızı evde unuttunuz.',
					},
					{
						en: 'You left your wallet on the counter.',
						es: 'Te dejaste la cartera en el mostrador.',
						ru: 'Вы оставили кошелёк на стойке.',
						fr: 'Vous avez oublié votre portefeuille sur le comptoir.',
						de: 'Sie haben Ihren Geldbeutel auf der Theke liegen lassen.',
						it: 'Ha dimenticato il portafoglio sul bancone.',
						tr: 'Cüzdanınızı tezgahta unuttunuz.',
					},
				],
			},
			{
				text: {
					en: 'on the back seat',
					es: 'en el asiento de atrás',
					ru: 'на заднем сиденье',
					fr: 'sur la banquette arrière',
					de: 'auf dem Rücksitz',
					it: 'sul sedile posteriore',
					tr: 'arka koltukta',
				},
				examples: [
					{
						en: 'My bag is on the back seat.',
						es: 'Mi bolso está en el asiento de atrás.',
						ru: 'Моя сумка на заднем сиденье.',
						fr: 'Mon sac est sur la banquette arrière.',
						de: 'Meine Tasche liegt auf dem Rücksitz.',
						it: 'La mia borsa è sul sedile posteriore.',
						tr: 'Çantam arka koltukta.',
					},
					{
						en: 'The dog fell asleep on the back seat.',
						es: 'El perro se durmió en el asiento de atrás.',
						ru: 'Собака уснула на заднем сиденье.',
						fr: 'Le chien s’est endormi sur la banquette arrière.',
						de: 'Der Hund ist auf dem Rücksitz eingeschlafen.',
						it: 'Il cane si è addormentato sul sedile posteriore.',
						tr: 'Köpek arka koltukta uyuyakaldı.',
					},
				],
			},
		],
	},
]
