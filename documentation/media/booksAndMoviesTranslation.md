# Перевод предложений из книг и фильмов

## Что делает функционал
Пользователь выделяет слово в предложении книги или субтитров и получает:
- перевод всего предложения;
- перевод фразы, в которую входит выделение;
- короткие примеры для этой фразы.

Цель — учить лексику в контексте конкретного предложения и материала.

## Как работает сервер

### REST API
Контроллер `server/src/routes/translate/translate.controller.ts`, префикс `/translate`. Все маршруты — `POST`
с телом-DTO из `routes/translate/inputs/`, ответ `200`, guard `OptionalSessionUserGuard` (анонимный доступ
разрешён, права решает `SentenceTranslationAccessService`). OpenAPI-описания — в `routes/translate/openAPI.decorators.ts`.

| Маршрут | Назначение |
|---|---|
| `POST /translate/get-sentence-translation` | сохранённый перевод предложения по `sentenceId` и `targetLanguageCode`; `null`, если его нет |
| `POST /translate/get-phrase-translations-by-sentence` | все готовые фразовые переводы предложения (для прогрева кеша) |
| `POST /translate/get-phrase-translation` | сохранённый фразовый перевод, покрывающий диапазон выделенного слова; `null`, если его нет |
| `POST /translate/translate-sentence` | перевод предложения: вернуть сохранённый или сгенерировать |
| `POST /translate/translate-phrases` | получить или создать разбор всего предложения по `sentenceId` и `targetLanguageCode` |
| `POST /translate/phrase-examples` | получить или создать примеры выбранной фразы по предложению, языку перевода и диапазону одного слова |
| `POST /translate/translate-phrase` | вернуть из общего разбора фразу, содержащую выделенное слово (для предыдущего клиента) |

Клиентские функции генерируются Orval в `face/shared/api/generated/translate/translate.ts`
(`translateControllerTranslateSentence`, `translateControllerGetPhraseTranslation` и т.д.).

### Общая схема обработки
Маршруты чтения обращаются к репозиториям напрямую из контроллера. Маршруты генерации передают работу в CQRS:
- `translate-sentence` → `TranslateSentenceCommand` / `TranslateSentenceHandler`;
- `translate-phrases`, `phrase-examples`, `translate-phrase` → `TranslatePhraseCommand` / `TranslatePhraseHandler`.

`TranslateSentenceHandler` сначала ищет сохранённый перевод и возвращает его без обращения к LLM; иначе создаёт
черновую запись, генерирует перевод и сохраняет результат.

### Разбор фраз

Фраза — минимальная конструкция, которая передаёт смысл в контексте. Вспомогательный глагол включается в форму глагола, в том числе внутри идиомы. Отдельно переводимые слова внутри разрыва получают собственные фразы.

1. После проверки доступа сервер берёт текст и исходный язык из книги или видео. Полный сохранённый разбор возвращается без генерации.
2. `Intl.Segmenter` нумерует слова с единицы. Модель получает всё предложение со списком слов без сведений о выборе читателя. Один запрос возвращает по одной строке `номера|перевод` на фразу. Например, для «She looked the word up» строка `2,5|посмотрела в словаре` задаёт два диапазона. В словарь попадает `looked up`.
3. Парсер проверяет, что каждый номер встречается ровно один раз, порядок внутри фразы верен, фраза содержит до восьми слов и перевод заполнен. Позиции вычисляются по исходному тексту. Промпт запрещает дублировать смысл соседей. Дополнительная проверка убирает известные повторы отдельно переведённых наречий в соседних и разорванных конструкциях.
4. Неполные старые разборы заменяются только при успешном сохранении полного набора в одной транзакции. При совпадении текста фразы, диапазонов и перевода сохраняются примеры. Одинаковые одновременные запросы в процессе API используют одну генерацию. При записи сервер блокирует строку предложения и повторно проверяет кеш.
5. Для выбранной фразы отдельный запрос модели получает контекст, части выражения и перевод. Ответ содержит две строки `пример|перевод`. Сохранённые примеры возвращаются без генерации. Ошибка примеров не отменяет разбор предложения.

Поле `phrase_ranges` (в API `phraseRanges`) содержит массив `[{"start":4,"end":10},{"start":20,"end":22}]`.
Позиции считаются в кодовых единицах UTF-16 от начала предложения, правая граница исключается.
У обычной фразы один диапазон. При поиске перевода и подсветке учитываются только слова внутри диапазонов.
При конфликте с прежним сплошным выделением приоритет у разорванной фразы. Слова в промежутках переводятся отдельно.

### Хранение примеров в БД
В `sentencePhraseTranslation.repository.ts` примеры хранятся как плоский массив строк:
- формат в БД: `[text1, translate1, text2, translate2, ...]`;
- при чтении массив декодируется обратно в `[{ text, translate }]`.

### Доступ и ограничения
- Доступ к чтению/созданию перевода проверяется через `SentenceTranslationAccessService`.
- В режиме `chargeBalance` (личная книга или видео владельца) перед генерацией проверяется баланс, после неё
  списываются токены ([billing.md](../topics/billing.md)). Публичные материалы переводятся бесплатно.

## Как работает клиент

### Слои
- `face/entities/translate/repository/TranslateApi.ts` — реализация `TranslateRepository` поверх сгенерированных Orval-функций; маппит ответы в клиентские модели.
- `face/entities/translate/TranslateService.ts` — сервис `translateService` с методами `translateSentence`, `getPhraseTranslationsBySentence`, `getPhraseTranslation`, `translatePhrases`, `phraseExamples` и `translatePhrase`.
- `face/entities/media/store/createBaseMediaStore.ts` — zustand-стор переводов текущего материала. Каждая страница создаёт свой экземпляр (`ChapterRoot/fn/setupDeps.ts`, `VideoPage/fn/setupDeps.ts`) и раздаёт его через `MediaStoreContext`.
- `face/entities/media/model/` — загрузка переводов:
  - `useMediaTranslations.ts` — точка входа для `ChapterPage` и `VideoPage`: кладёт в стор предложения и `languageCode`, подключает загрузку предложения и фразы, обрабатывает очереди повторов, очищает стор при уходе со страницы;
  - `useFetchSentence.ts` / `fetchSentence.ts` — перевод предложения;
  - `useFetchPhrase.ts` / `fetchPhrase.ts` — перевод фразы;
  - `prepareData.ts` — `mapPhrase` и утилиты `Intl.Segmenter` (`segmentSentence`, `offsetsFromWordIds`, `wordIdsFromOffsets`). Единственное место, где живёт сегментер; используется только на границе с сервером.

Клиент не вызывает `get-sentence-translation`: сохранённый перевод приходит вместе с предложениями материала (`SentenceModel.sentenceTranslation`), а `translate-sentence` сам возвращает сохранённый перевод, если он есть.

### Модель данных в сторе

Типы — в `face/entities/media/store/translationTypes.ts`. Фразы описываются через **индексы слов**, а не offsets:

```ts
SentencePhraseType = {
    randomGeneratedPhraseId: string  // стабильный клиентский id фразы
    sentencePhraseId: null | number  // id записи на сервере
    wordIds: number[]                // индексы слов из Intl.Segmenter (1-based)
    phrase: null | string
    translation: null | string
    examples: PhraseExample[]
    examplesLoading?: boolean
    examplesError?: boolean
    loading: boolean
    error: null | string
}
```

Каждое предложение хранится как запись:

```ts
DetailsSentenceEntry = {
    sentenceId: number
    sentenceText: string
    selectedPhraseId: string | null   // какая фраза сейчас подсвечена в этом предложении
    data: {
        translation: SentenceTranslation
        phrases: SentencePhraseType[]
    }
}
```

`setTranslationContext` создаёт записи для всех предложений материала сразу, подставляя уже сохранённый перевод.
У каждого предложения своя `selectedPhraseId`, поэтому переключение между предложениями не теряет выбор фразы.
Выделение пользователя хранится в том же сторе: `selectWord` пишет `selectedSentenceId` и `selectedWordId`.

### Смена предложения

Когда меняется `selectedSentenceId`, `useFetchSentenceTranslation`:
1. делает перевод предложения видимым (`visible: true`);
2. если перевод уже есть или загружается — выходит;
3. иначе `fetchSentence` вызывает `translateSentence`. Перевод всего предложения работает независимо от разбора фраз.

### Выбор слова

Первый клик вызывает `translatePhrases`. Пока идёт запрос, повторные клики в этом же предложении меняют выбор без лишней генерации. `finalizePhraseTranslation` устанавливает все фразы одновременно и выбирает ту, которая содержит последнее нажатое слово. Остальные клики в предложении используют готовый разбор.

`useFetchPhraseTranslation` автоматически запрашивает примеры только активной фразы, как только известны её границы. Один и тот же идентификатор используется при выборе любой части разорванной фразы. На вкладке «Фразы» можно выбрать другую конструкцию. Если загрузка примеров завершилась ошибкой, кнопка повтора запрашивает только примеры. Язык перевода определяется локалью интерфейса.

### Повтор при ошибке

`retrySentenceTranslation` и `retryPhraseTranslation` кладут элемент в `retryFetchSentenceTranslationQueue` / `retryFetchPhraseQueue`; `useMediaTranslations` разбирает очереди и повторяет `fetchSentence` / `fetchPhrase`.

### Почему wordIds, а не offsets на клиенте

- Матчинг «слово → фраза» становится тривиальным `includes`.
- Совпадает с моделью выделения: `selectedWordId` уже индексный.
- `Intl.Segmenter` инкапсулирован в одном модуле и вызывается только при сериализации в сервер и десериализации из него. Локаль для сегментера — `languageCode` материала из стора, чтобы конвертация туда-обратно была консистентной.

### Слова предложения

Предложение главы и часть предложения в субтитре рисует `Sentence` (`face/entities/sentencesAndSubtitles/ui/Sentence/`)
поверх общего кликабельного текста `ClickableText` (`documentation/topics/clickableText.md`). Связь со стором —
в `fn/useSentenceWordSelection.ts`:

- номер слова в сторе (`wordId`, с 1 во всём предложении) = `wordIdOffset` + порядок слова в тексте. В субтитрах
  предложение бывает разбито на части, `wordIdOffset` — сколько слов предложения стоит до этой части;
- клик вызывает `selectWord({ sentenceId, wordId })`;
- рамка при наведении — фраза из `entry.data.phrases`, покрывающая слово (то же правило, что в
  `useFetchPhraseTranslation`), или одно слово, если такой фразы ещё нет;
- заливка — слова выбранной фразы предложения (`selectedPhraseId`), а пока она не покрывает нажатое слово
  (перевод ещё грузится) — только нажатое слово. Слова фразы из соседних частей субтитра в этой части не рисуются.

### UI-компоненты фраз
Лежат в `face/entities/sentencesAndSubtitles/ui/phrase/`:
- `SentencePhrase` — рисует одну фразу (`phraseAnalysis: SentencePhraseType`).
- `SentencePhraseAnalyses` — список всех фраз выбранного предложения, отсортированных по `wordIds[0]` (порядок в предложении). Подключается через `MediaPhrasesContent` (`face/entities/detailsBlock/ui/mediaSpecific/`) и на странице главы, и на странице видео.
