# Выбор стиля иллюстраций диалога

Пользователь выбирает стиль в окне запуска сценария; он сохраняется в `AiDialogue.illustration_style_id`
один раз при создании (PATCH его не принимает). Художественный стиль новых сцен и портретов NPC задаёт выбранный эталон из R2.
Сейчас в каталоге три стиля — «Реализм», «Цветной карандаш» и «Чёрно-белый».

## Источник каталога

`server/src/features/aiDialogue/illustrationStyles/catalog.ts` — единственный источник каталога.

Каждый стиль содержит:

- `id` — стабильная строка до 64 символов, например `realism`.
- `titleKey` — ключ next-intl, например `aiDialogue.illustrationStyles.realism`.

defaultStyleId задаёт первоначальный выбор; сейчас realism.
Порядок styles задаёт порядок переключателя. Фиксированного enum или отдельной
таблицы стилей нет. Добавление варианта — запись в этом файле, загрузка эталона и превью в R2
и перевод названия в `face/messages/{locale}.json` (раздел aiDialogue.illustrationStyles),
затем перезапуск сервера. Миграции, DTO и компоненты менять не нужно: клиент строит список из API
и переводит названия через `useTranslations()` и `t(style.titleKey)`.

Каталог проверяет уникальность и формат ID, наличие стиля по умолчанию и непустые ключи перевода.
Ошибка конфигурации — CustomError AI_DIALOGUE_INVALID_ILLUSTRATION_STYLE_CATALOG (500).

## R2

Эталоны и превью хранятся в `immersia-public` и выдаются через `files.immersia.site`.

```text
ai-dialogue-styles/<MODE>/style-N.webp
ai-dialogue-styles/<MODE>/style-N.preview.webp
```

`N` — позиция стиля в каталоге, начиная с 1. Первый файл читает генератор, второй показывает переключатель.
Для смены стиля генерации достаточно заменить `style-N.webp` под тем же ключом. Файл `style-N.preview.webp` обновляет карточку в переключателе.
После замены генератор и клиент могут получать предыдущие файлы до обновления кеша CDN. У превью также есть браузерный кеш.

## Публичный REST

```http
GET /api/ai-dialogue/illustration-styles
```

Не требует сессии; Cache-Control: no-store. Статический маршрут объявлен перед GET :id.

Ответ AiDialogueIllustrationStylesOutModel:

```json
{
  "defaultStyleId": "realism",
  "styles": [
    {
      "id": "realism",
      "titleKey": "aiDialogue.illustrationStyles.realism",
      "previewUrl": "https://files.immersia.site/ai-dialogue-styles/servermaster/style-1.preview.webp"
    }
  ]
}
```

API возвращает стили в порядке каталога и формирует `previewUrl` через `getPublicFileUrl`.

## Создание и хранение

POST /api/ai-dialogue принимает необязательное illustrationStyleId: строку либо null.
Отсутствие/null выбирает default каталога. Неизвестный id отклоняется с
AI_DIALOGUE_ILLUSTRATION_STYLE_NOT_FOUND (400). DTO проверяет тип, длину и формат.

`illustration_style_id` — обязательная строка без enum/FK, default в БД — realism.
AiDialogueOutModel возвращает illustrationStyleId в POST/GET/PATCH отдельного диалога; модель списка его не содержит.
PATCH принимает только cefrLevel; illustrationStyleId отклоняется ValidationPipe как неизвестное поле.

## Генератор

AiDialogueTurnRepository в транзакции хода читает illustration_style_id и профиль
пользователя, затем getAiDialogueImageStyleSnapshot фиксирует ID
и два назначения эталона (styleAvatarReferenceS3Key / styleSceneReferenceS3Key) с одинаковым
ключом `ai-dialogue-styles/<MODE>/style-N.webp`. Один снимок используется всеми новыми заданиями NPC и сцен этого хода.
Новый NPC без sceneUpdate также получает выбранный стиль; известный NPC переиспользует свой спрайт.

ImageGenerationJob.input хранит снимок вместе с моделью, качеством, форматом и размером.
Worker читает эталон по сохранённому ключу при обработке задания.
Неизвестный id в самом диалоге — ошибка конфигурации (500), без молчаливого выбора другого стиля.

Общий промпт объясняет, что у эталона нужно перенять технику, палитру и фактуру. Содержимое сцены и внешность
персонажей задают описание и референсы участников. Для первой сцены и последующих сцен порядок изображений —
пользователь, NPC, эталон стиля. Для спрайта передаётся только эталон стиля.
Для старого задания без эталона worker использует сохранённый `stylePrompt`, если он есть.

## Переключатель в окне запуска

AiDialogueApi.getIllustrationStyles → AiDialogueService → AiDialogueQueryFacade загружают
каталог через Orval (AbortSignal, cache: no-store). Ключ TanStack Query — ['ai-dialogue', 'illustration-styles'].
Запрос выполняется при открытии окна; ошибка допускает ручной повтор. Автообновления (таймеры,
refetch при фокусе/сети) нет; клиентская модель содержит только defaultStyleId и styles.

useStartDialogueIllustrationStyle восстанавливает lastAiDialogueIllustrationStyle из
localStorageManager. Отсутствующий в каталоге id заменяется defaultStyleId без перезаписи
сохранённого предпочтения. В клиенте нет фиксированного списка id; при отсутствии перевода показывается id.

`entities/aiDialogue/ui/IllustrationStyleSwitcher` — radiogroup из обычных radio с превью
и подписями, три колонки. Ошибка изображения оставляет серый слот, выбор по подписи остаётся.
Без доступного стиля (загрузка, ошибка первого запроса, пустой каталог) запуск недоступен.
Во время POST контролы отключены; после ошибки создания выбор сохраняется для повтора.
useStartDialogueOptions передаёт illustrationStyleId в POST создания.

mapToAiDialogueIllustrationStyles проверяет каталог (isValidIllustrationStylesCatalog, isValidIllustrationStyle):
повреждённые данные, дубли id и отсутствующий default не превращаются в неявный выбор.

## Команды

Из server: `npm run test:ai-dialogue-illustration-styles` — HTTP-тест маршрутов с настоящими Nest/ValidationPipe/Swagger
и подменёнными БД/R2. `npm run check:ai-dialogue-image-assets` (нужно полное окружение с REGION/MODE) — read-only
проверка, что все эталоны каталога доступны через CDN и декодируются тем же декодером, что worker,
а превью (`<id>.preview` в отчёте) доступны и декодируются без требований к габаритам.

Из face: `node --import tsx --test tests/aiDialogue*.test.ts`; браузерные проверки окна —
`tests/browser/aiDialogueScenarios.spec.ts` через `playwright.ai-dialogues.config.ts`.
