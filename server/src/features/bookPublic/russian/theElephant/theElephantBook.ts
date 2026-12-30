import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
import { chapter_2 } from './chapter_2'
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'

export function theElephantBookData(s3FolderName: string) {
	const coverFileName = 'the_elephant.webp'

	return {
		author: 'Александр Куприн',
		name: 'Слон',
		about: {
			ru: `Шестилетняя Надя заболела. Ей не хочется ни играть, ни есть, ни даже разговаривать. Но однажды утром она просит привести к ней настоящего слона. Папа готов попробовать. Осталось решить одну задачу. Как поднять слона на второй этаж?

Учебный пересказ рассказа Александра Куприна. В шести главах вы узнаете, как по-русски рассказать о своём самочувствии, попросить об услуге и предложить гостю угощение.

Уровень A2.`,
			en: `Six-year-old Nadya is ill. She doesn’t want to play, eat or even talk. Then one morning she asks for a real elephant to come and visit. Dad is willing to try. There’s just one problem left to solve. How do you get an elephant upstairs?

A retelling of Alexander Kuprin’s story for learners. In six chapters you’ll learn how to say how you’re feeling, ask a favour and offer a guest something to eat in Russian.

Level A2.`,
			de: `Die sechsjährige Nadja ist krank. Sie mag weder spielen noch essen, nicht einmal reden. Doch eines Morgens wünscht sie sich Besuch von einem echten Elefanten. Papa will es versuchen. Nur ein Problem bleibt. Wie bekommt man einen Elefanten in den ersten Stock?

Eine Nacherzählung der Geschichte von Alexander Kuprin für Lernende. In sechs Kapiteln lernen Sie, wie Sie auf Russisch sagen, wie es Ihnen geht, um einen Gefallen bitten und einem Gast etwas zu essen anbieten.

Niveau A2.`,
			fr: `Nadia, six ans, est malade. Elle n’a envie ni de jouer, ni de manger, ni même de parler. Mais un matin, elle demande qu’on lui amène un vrai éléphant. Papa veut bien essayer. Reste un seul problème. Comment faire monter un éléphant au premier étage ?

Adaptation d’une nouvelle d’Alexandre Kouprine pour les apprenants. En six chapitres, vous apprendrez à dire en russe comment vous vous sentez, à demander un service et à proposer quelque chose à manger à un invité.

Niveau A2.`,
			es: `Nadia, de seis años, está enferma. No tiene ganas de jugar, de comer ni siquiera de hablar. Pero una mañana pide que le traigan un elefante de verdad. Papá está dispuesto a intentarlo. Solo queda un problema. ¿Cómo se sube un elefante al piso de arriba?

Adaptación de un cuento de Aleksandr Kuprín para estudiantes. En seis capítulos aprenderás a decir en ruso cómo te encuentras, a pedir un favor y a ofrecer algo de comer a un invitado.

Nivel A2.`,
			it: `Nadja ha sei anni ed è malata. Non ha voglia di giocare, di mangiare e nemmeno di parlare. Una mattina, però, chiede che le portino un elefante vero. Papà è disposto a provarci. Rimane un solo problema. Come si fa a portare un elefante al piano di sopra?

Adattamento di un racconto di Aleksandr Kuprin per chi studia la lingua. In sei capitoli imparerai a dire in russo come ti senti, a chiedere un favore e a offrire qualcosa da mangiare a un ospite.

Livello A2.`,
			tr: `Altı yaşındaki Nadya hastalanır. Canı ne oyun oynamak ne yemek yemek ne de konuşmak ister. Ama bir sabah yanına gerçek bir fil getirmelerini ister. Babası denemeye hazırdır. Geriye tek bir sorun kalır. Bir fil üst kata nasıl çıkarılır?

Aleksandr Kuprin’in öyküsünün dil öğrenenler için uyarlaması. Altı bölümde Rusça olarak nasıl hissettiğinizi anlatmayı, birinden ricada bulunmayı ve misafire ikramda bulunmayı öğreneceksiniz.

Seviye A2.`,
		},
		languageCode: languages.ru.code,
		coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const theElephantChapters = [chapter_1, chapter_2, chapter_3, chapter_4, chapter_5, chapter_6]
