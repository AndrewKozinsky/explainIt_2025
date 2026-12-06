# Статьи к сценариям диалогов

## Хранение

Статьи в Markdown хранятся в `server/src/features/aiDialogueScenarioArticle/articles/<scenarioSlug>/<locale>-<learningLanguage>.md`.
Каждый файл содержит одну статью. Первым в имени идёт язык объяснений, вторым — изучаемый язык.
Например, `ordering-at-a-cafe/ru-en.md` содержит английские фразы для заказа в кафе с русскими объяснениями.

В режимах `localdev` и `localtest` сервер читает файлы из `src`, который Docker монтирует с хоста.
В остальных режимах сервер читает файлы из сборки. Nest копирует их в `dist` при сборке.

## Страница и API

Адрес статьи имеет вид `/<locale>/dialogues/articles/<learningLanguage>/<scenarioSlug>`.
Например, английская статья с русскими объяснениями открывается по `/ru/dialogues/articles/en/ordering-at-a-cafe`.

Страница вызывает публичный `GET /api/ai-dialogue-scenario/:scenarioSlug/articles/:learningLanguage` и передаёт
`locale` в заголовке `Accept-Language`. `GetAiDialogueScenarioArticleHandler` читает файл, получает локализованное
название публичного сценария и возвращает `{ scenarioName, articleData }`.
Страница выводит хлебные крошки со ссылкой на «Диалоги», название сценария и Markdown через `StyledMarkdown`. Если файл или
публичный сценарий отсутствует, API возвращает 404, и приложение показывает страницу «Page not found».
