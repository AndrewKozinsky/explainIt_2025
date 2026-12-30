import { languages } from 'utils/languages'
import { chapter_1 } from './chapter_1'
import { chapter_2 } from './chapter_2'
import { chapter_3 } from './chapter_3'
import { chapter_4 } from './chapter_4'
import { chapter_5 } from './chapter_5'
import { chapter_6 } from './chapter_6'
import { chapter_7 } from './chapter_7'

export function aStudyInScarletPartTwoBookData(s3FolderName: string) {
	const coverFileName = 'a_study_in_scarlet_part_two.webp'

	return {
		author: 'Arthur Conan Doyle',
		name: 'A study in scarlet (part 2)',
		about: {
			ru: `Рассказ резко меняет направление и переносит читателя в Америку. История уже не ведётся от лица Ватсона и почти не связана с Холмсом напрямую. Здесь показаны события прошлого, которые объясняют причины преступления.

В центре сюжета — Джон Феррье, его приёмная дочь Люси и Джефферсон Хоуп. Они живут в закрытом религиозном сообществе с жёсткими правилами. Когда Люси вынуждают выйти замуж против своей воли, начинается конфликт. Хоуп пытается спасти её, и история превращается в драму с погоней, выбором и местью.

Главный интерес этой части — в том, как постепенно раскрывается мотивация преступника из первой части. Читатель видит не просто «кто виноват», а почему всё произошло.

Дойл использует более описательный и эмоциональный язык. В тексте много описаний природы, быта и напряжённых ситуаций. Диалогов меньше, но больше повествования и чувств. Это помогает расширить словарный запас (эмоции, природа, движение), привыкнуть к длинным предложениям и лучше понимать связный текст.

Книга показывает, как английский язык используется не только для логики и анализа, но и для передачи атмосферы и переживаний.

Уровень B1–B2.`,
			en: `The story abruptly changes course and takes us to America. Watson is no longer the narrator and Holmes barely figures directly. Events from the past reveal what led to the crime.

John Ferrier, his adopted daughter Lucy and Jefferson Hope live in a closed religious community with strict rules. Trouble begins when Lucy is forced to marry against her will. Hope tries to save her, and the story becomes a drama of pursuit, choices and revenge.

The fascination lies in gradually discovering what drove the killer in the first part. We learn who was responsible and why it all happened.

Doyle’s language grows more descriptive and emotional. Landscapes, daily routines and tense moments come to life. There’s less dialogue and more storytelling and feeling. You’ll build vocabulary for emotions, nature and movement, grow used to longer sentences and learn to follow a continuous narrative.

The book shows how English can convey atmosphere and personal experience as well as logic and analysis.

Level B1–B2.`,
			de: `Die Geschichte nimmt eine jähe Wendung und führt nach Amerika. Watson erzählt nicht mehr, Holmes spielt kaum noch eine unmittelbare Rolle. Ereignisse aus der Vergangenheit erklären, wie es zum Verbrechen kam.

John Ferrier, seine Adoptivtochter Lucy und Jefferson Hope leben in einer abgeschlossenen Religionsgemeinschaft mit strengen Regeln. Als Lucy gegen ihren Willen heiraten soll, bricht ein Konflikt aus. Hope versucht sie zu retten. Es beginnt ein Drama um Verfolgung, Entscheidungen und Rache.

Spannend ist, wie sich die Beweggründe des Täters aus dem ersten Teil allmählich erschließen. Man erfährt, wer schuldig ist und warum alles geschah.

Doyle schreibt anschaulicher und gefühlvoller. Er schildert Landschaften, Alltag und brenzlige Situationen. Die Dialoge treten zurück, die Erzählung und die Gefühle gewinnen Raum. So erweitern Sie Ihren Wortschatz zu Gefühlen, Natur und Bewegung, gewöhnen sich an längere Sätze und lernen, zusammenhängende Texte besser zu verstehen.

Das Buch zeigt, wie sich auf Englisch neben logischen und analytischen Gedanken auch Stimmungen und Erlebnisse vermitteln lassen.

Niveau B1–B2.`,
			fr: `Le récit change brusquement de cap et nous emmène en Amérique. Watson cède la parole et Holmes n’intervient presque plus directement. Des événements passés éclairent les causes du crime.

John Ferrier, sa fille adoptive Lucy et Jefferson Hope vivent dans une communauté religieuse fermée aux règles strictes. Le conflit éclate quand on veut marier Lucy contre son gré. Hope tente de la sauver et le récit tourne au drame, entre poursuite, choix difficiles et vengeance.

Tout l’intérêt tient à la découverte progressive des mobiles du meurtrier de la première partie. On comprend qui est coupable et pourquoi tout est arrivé.

La langue de Doyle devient plus descriptive et plus émotive. Il dépeint la nature, le quotidien et des situations tendues. Les dialogues laissent davantage de place au récit et aux sentiments. On enrichit son vocabulaire des émotions, de la nature et du mouvement, on s’habitue aux longues phrases et on suit mieux le fil d’un texte.

Le livre montre comment l’anglais exprime aussi bien une ambiance ou un vécu qu’un raisonnement ou une analyse.

Niveau B1–B2.`,
			es: `La narración da un giro brusco y nos lleva a América. Watson deja de ser el narrador y Holmes apenas interviene directamente. Los sucesos del pasado explican las causas del crimen.

John Ferrier, su hija adoptiva Lucy y Jefferson Hope viven en una comunidad religiosa cerrada con normas estrictas. El conflicto estalla cuando obligan a Lucy a casarse contra su voluntad. Hope intenta salvarla y la historia se convierte en un drama de persecución, decisiones y venganza.

El interés reside en descubrir poco a poco los motivos del criminal de la primera parte. Se entiende quién fue el culpable y por qué ocurrió todo.

Doyle usa un lenguaje más descriptivo y emotivo. Abundan las escenas de la naturaleza, la vida diaria y los momentos de tensión. Hay menos diálogos y más narración y sentimientos. Ampliarás tu vocabulario sobre emociones, naturaleza y movimiento, te acostumbrarás a las frases largas y seguirás mejor el hilo del texto.

El libro muestra cómo usar el inglés para transmitir ambientes y vivencias, además de razonar y analizar.

Nivel B1–B2.`,
			it: `Il racconto cambia bruscamente direzione e ci porta in America. Watson non è più il narratore e Holmes ha ben poco a che fare direttamente con la vicenda. Gli eventi del passato spiegano le cause del delitto.

John Ferrier, la figlia adottiva Lucy e Jefferson Hope vivono in una comunità religiosa chiusa dalle regole rigide. Il conflitto esplode quando Lucy è costretta a sposarsi contro la sua volontà. Hope cerca di salvarla e il racconto diventa un dramma di inseguimenti, scelte e vendetta.

L’interesse sta nello scoprire a poco a poco i moventi del colpevole della prima parte. Si capisce chi è stato e perché tutto è accaduto.

La lingua di Doyle si fa più descrittiva ed emotiva. Abbondano le descrizioni della natura, della vita quotidiana e di situazioni tese. I dialoghi cedono spazio alla narrazione e ai sentimenti. Si amplia il lessico delle emozioni, della natura e del movimento, ci si abitua a frasi lunghe e si segue meglio il filo del testo.

Il libro mostra come l’inglese sappia rendere atmosfere e stati d’animo oltre a esprimere ragionamenti e analisi.

Livello B1–B2.`,
			tr: `Anlatı birden yön değiştirerek okuru Amerika’ya götürür. Artık anlatıcı Watson değildir ve öykünün Holmes’la doğrudan bağı çok azdır. Geçmişte yaşananlar cinayetin nedenlerini açıklar.

John Ferrier, evlatlık kızı Lucy ve Jefferson Hope katı kuralları olan kapalı bir dinî toplulukta yaşarlar. Lucy istemediği bir evliliğe zorlanınca çatışma başlar. Hope onu kurtarmaya çalışır ve öykü kovalamaca, seçimler ve intikamla örülü bir drama dönüşür.

Bu kısmın en ilgi çekici yanı, ilk kısımdaki suçlunun gerekçelerinin giderek açığa çıkmasıdır. Okur hem suçlunun kim olduğunu hem de olayların neden yaşandığını anlar.

Doyle daha betimleyici ve duygulu bir dil kullanır. Doğa, gündelik hayat ve gerilimli anlar ayrıntılı biçimde anlatılır. Diyalog azalır, anlatı ve duygular öne çıkar. Duygular, doğa ve hareketle ilgili sözcük dağarcığınız genişler, uzun cümlelere alışır ve metnin bütününü daha iyi kavrarsınız.

Kitap, İngilizcenin mantık yürütme ve çözümlemenin yanı sıra atmosferi ve yaşanan duyguları aktarmak için nasıl kullanıldığını gösterir.

Seviye B1–B2.`,
		},
		languageCode: languages.en.code,
		coverFileName: coverFileName,
		coverFileS3Key: s3FolderName + coverFileName,
	}
}

export const aStudyInScarletPartTwoChapters = [
	chapter_1,
	chapter_2,
	chapter_3,
	chapter_4,
	chapter_5,
	chapter_6,
	chapter_7,
]
