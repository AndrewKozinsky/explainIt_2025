import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
import { chapter_2 } from './chapter_2'
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'
import { chapter_8 } from './chapter_8'

export function mumuBookData(s3FolderName: string) {
	const coverFileName = 'mumu.webp'

	return {
		author: 'Иван Тургенев',
		name: 'Муму',
		about: {
			ru: `Барыня забирает Герасима из родной деревни в Москву и назначает его дворником. В большом доме много людей, но Герасим чувствует себя одиноким. Однажды вечером он замечает у берега реки маленького щенка, который никак не может выбраться из воды.

Сокращённый учебный пересказ рассказа Ивана Тургенева. В восьми главах вы встретите слова и выражения, которые помогут описать характер человека и рассказать о его чувствах и поступках.

Уровень B1.`,
			en: `A landowner takes Gerasim from his home village to Moscow and puts him in charge of the courtyard. The big house is full of people, yet Gerasim feels lonely. One evening he spots a tiny puppy struggling to get out of the water by the riverbank.

An abridged retelling of Ivan Turgenev’s story for learners. In eight chapters you’ll find words and phrases to describe someone’s character and talk about their feelings and actions.

Level B1.`,
			de: `Eine Gutsherrin holt Gerassim aus seinem Heimatdorf nach Moskau und stellt ihn als Hausmeister an. Im großen Haus leben viele Menschen, doch Gerassim fühlt sich einsam. Eines Abends entdeckt er am Flussufer einen kleinen Welpen, der vergeblich versucht, aus dem Wasser zu kommen.

Gekürzte Nacherzählung der Geschichte von Iwan Turgenjew für Lernende. In acht Kapiteln finden Sie Wörter und Wendungen, mit denen Sie den Charakter eines Menschen beschreiben und über seine Gefühle und sein Handeln sprechen können.

Niveau B1.`,
			fr: `Une propriétaire terrienne emmène Guérassime de son village natal à Moscou pour en faire son concierge. La grande maison est pleine de monde, mais Guérassime se sent seul. Un soir, il aperçoit près de la berge un tout petit chiot qui n’arrive pas à sortir de l’eau.

Adaptation abrégée d’une nouvelle d’Ivan Tourgueniev pour les apprenants. En huit chapitres, vous découvrirez des mots et des expressions pour décrire le caractère d’une personne et parler de ses sentiments et de ses actes.

Niveau B1.`,
			es: `Una terrateniente se lleva a Guerásim de su aldea natal a Moscú y lo pone a trabajar de portero. En la gran casa vive mucha gente, pero Guerásim se siente solo. Una tarde ve junto a la orilla del río a un cachorrito que intenta en vano salir del agua.

Versión abreviada de un cuento de Iván Turguénev para estudiantes. En ocho capítulos encontrarás palabras y expresiones para describir el carácter de alguien y hablar de lo que siente y hace.

Nivel B1.`,
			it: `Una proprietaria terriera porta Gerasim dal suo villaggio natale a Mosca e lo nomina custode. Nella grande casa c’è tanta gente, ma Gerasim si sente solo. Una sera scorge sulla riva del fiume un cucciolo che non riesce a uscire dall’acqua.

Versione ridotta di un racconto di Ivan Turgenev per chi studia la lingua. In otto capitoli troverai parole ed espressioni per descrivere il carattere di una persona e parlare dei suoi sentimenti e delle sue azioni.

Livello B1.`,
			tr: `Toprak sahibi bir hanım, Gerasim’i doğduğu köyden Moskova’ya getirip konağına kapıcı yapar. Koca konakta pek çok insan yaşar ama Gerasim kendini yalnız hisseder. Bir akşam nehir kıyısında bir türlü sudan çıkamayan küçücük bir köpek yavrusu görür.

İvan Turgenyev’in öyküsünün dil öğrenenler için kısaltılmış uyarlaması. Sekiz bölümde birinin karakterini betimlemenize, duygularını ve davranışlarını anlatmanıza yardımcı olacak sözcük ve ifadeler bulacaksınız.

Seviye B1.`,
		},
		languageCode: languages.ru.code,
		coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const mumuChapters = [chapter_1, chapter_2, chapter_3, chapter_4, chapter_5, chapter_6, chapter_7, chapter_8]
