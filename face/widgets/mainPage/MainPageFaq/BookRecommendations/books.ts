import type { LanguageCode } from '@/shared/utils/languages'

type Recommendation = {
	id: string
	title: string
	author: string
	level: string
}

export const books = {
	en: [
		{ id: 'holes', title: 'Holes', author: 'Louis Sachar', level: 'A2–B1' },
		{ id: 'housemaid', title: 'The Housemaid', author: 'Freida McFadden', level: 'B1' },
		{ id: 'patient', title: 'The Silent Patient', author: 'Alex Michaelides', level: 'B2' },
		{ id: 'guests', title: 'The Guest List', author: 'Lucy Foley', level: 'B2' },
	],
	ru: [
		{ id: 'alice', title: 'Приключения Алисы', author: 'Кир Булычёв', level: 'B1' },
		{ id: 'suitcase', title: 'Чемодан', author: 'Сергей Довлатов', level: 'B2' },
		{ id: 'nightWatch', title: 'Ночной дозор', author: 'Сергей Лукьяненко', level: 'B2–C1' },
		{ id: 'yav', title: 'Явь', author: 'Ольга Каменская', level: 'B2' },
	],
	it: [
		{ id: 'milk', title: 'Bianca come il latte, rossa come il sangue', author: 'Alessandro D’Avenia', level: 'B1' },
		{ id: 'fear', title: 'Io non ho paura', author: 'Niccolò Ammaniti', level: 'B1–B2' },
		{ id: 'primes', title: 'La solitudine dei numeri primi', author: 'Paolo Giordano', level: 'B2' },
		{ id: 'fog', title: 'La ragazza nella nebbia', author: 'Donato Carrisi', level: 'B2' },
	],
	fr: [
		{ id: 'nicolas', title: 'Le Petit Nicolas', author: 'René Goscinny', level: 'A2–B1' },
		{ id: 'ghost', title: 'Et si c’était vrai…', author: 'Marc Levy', level: 'B1' },
		{ id: 'night', title: 'La Jeune Fille et la nuit', author: 'Guillaume Musso', level: 'B2' },
		{ id: 'delay', title: 'À retardement', author: 'Franck Thilliez', level: 'B2–C1' },
	],
	de: [
		{ id: 'emil', title: 'Emil und die Detektive', author: 'Erich Kästner', level: 'A2–B1' },
		{ id: 'tschick', title: 'Tschick', author: 'Wolfgang Herrndorf', level: 'B1–B2' },
		{ id: 'therapy', title: 'Die Therapie', author: 'Sebastian Fitzek', level: 'B2' },
		{ id: 'parcel', title: 'Das Paket', author: 'Sebastian Fitzek', level: 'B2' },
	],
	es: [
		{ id: 'marina', title: 'Marina', author: 'Carlos Ruiz Zafón', level: 'B1–B2' },
		{ id: 'chronicle', title: 'Crónica de una muerte anunciada', author: 'Gabriel García Márquez', level: 'B2' },
		{ id: 'queen', title: 'Reina Roja', author: 'Juan Gómez-Jurado', level: 'B2' },
		{ id: 'snow', title: 'La chica de nieve', author: 'Javier Castillo', level: 'B2' },
	],
	tr: [
		{ id: 'children', title: 'Şimdiki Çocuklar Harika', author: 'Aziz Nesin', level: 'A2–B1' },
		{ id: 'madonna', title: 'Kürk Mantolu Madonna', author: 'Sabahattin Ali', level: 'B2' },
		{ id: 'serenade', title: 'Serenad', author: 'Zülfü Livaneli', level: 'B2' },
		{ id: 'lie', title: 'Sakın Yalan Söyleme', author: 'Freida McFadden', level: 'B1–B2' },
	],
} as const satisfies Record<LanguageCode, readonly Recommendation[]>
