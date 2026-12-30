import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'

export function littleRedRidingHoodBookData(s3FolderName: string) {
	const coverFileName = 'littleRedRidingHood.webp'

	return {
		author: 'Brüder Grimm',
		name: 'Rotkäppchen',
		about: {
			ru: `Классическая сказка про Красную Шапочку.
Много диалогов помогающих изучать разговорные конструкции. Используется относительно простой и повторяющийся словарный запас. Сюжет хорошо известен, поэтому текст легче понимать даже с незнакомыми словами.
Рекомендуемый уровень A2-B1`,
			en: `The classic tale of Little Red Riding Hood.
Plenty of dialogue helps you learn everyday speech patterns. The vocabulary is fairly simple and often repeated. The familiar plot makes the text easier to follow even when you come across new words.
Recommended level A2–B1`,
			de: `Das klassische Märchen vom Rotkäppchen.
Die vielen Dialoge vermitteln typische Wendungen der Alltagssprache. Der Wortschatz ist recht einfach und wiederholt sich oft. Dank der vertrauten Handlung lässt sich der Text auch mit unbekannten Wörtern gut verstehen.
Empfohlenes Niveau A2–B1`,
			fr: `Le conte classique du Petit Chaperon rouge.
Les nombreux dialogues permettent d’apprendre des tournures courantes à l’oral. Le vocabulaire est assez simple et revient souvent. L’histoire bien connue facilite la compréhension, même quand certains mots sont nouveaux.
Niveau recommandé A2–B1`,
			es: `El cuento clásico de Caperucita Roja.
Sus numerosos diálogos ayudan a aprender estructuras del habla cotidiana. El vocabulario es bastante sencillo y se repite a menudo. Como la historia es muy conocida, resulta fácil seguirla incluso si aparecen palabras nuevas.
Nivel recomendado A2–B1`,
			it: `La fiaba classica di Cappuccetto Rosso.
I tanti dialoghi aiutano a imparare le costruzioni tipiche del parlato. Il lessico è piuttosto semplice e si ripete spesso. La trama familiare facilita la comprensione anche quando si incontrano parole nuove.
Livello consigliato A2–B1`,
			tr: `Klasik Kırmızı Başlıklı Kız masalı.
Bol diyalog, günlük konuşma kalıplarını öğrenmeyi kolaylaştırır. Sözcükler nispeten basittir ve sık sık tekrarlanır. Öykü tanıdık olduğu için bilmediğiniz sözcüklerle karşılaşsanız bile metni rahatça anlayabilirsiniz.
Önerilen seviye A2–B1`,
		},
		languageCode: languages.de.code,
		coverFileName: coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const littleRedRidingHoodChapters = [chapter_1]
