# Статьи к сценариям диалогов

## Хранение

Тексты хранятся в `server/src/features/aiDialogueScenarioArticle/articles/<scenarioSlug>/<locale>-<learningLanguage>.txt`.
Каждый файл содержит одну статью. Первым в имени идёт язык объяснений, вторым — изучаемый язык.
Например, `ordering-at-a-cafe/ru-es.txt` содержит испанские фразы для заказа в кафе с русскими объяснениями.

В режимах `localdev` и `localtest` сервер читает файлы из `src`, который Docker монтирует с хоста.
В остальных режимах сервер читает файлы из сборки. Nest копирует их в `dist` при сборке.

## Страница и API

Адрес статьи имеет вид `/<locale>/dialogues/articles/<learningLanguage>/<scenarioSlug>`.
Например, испанская статья с русскими объяснениями открывается по `/ru/dialogues/articles/es/ordering-at-a-cafe`.

Страница вызывает публичный `GET /api/ai-dialogue-scenario/:scenarioSlug/articles/:learningLanguage` и передаёт
`locale` в заголовке `Accept-Language`. `GetAiDialogueScenarioArticleHandler` читает файл и возвращает `{ text }`.
Страница выводит текст одним абзацем. Для отсутствующего файла API возвращает 404, и приложение показывает страницу
«Page not found».
