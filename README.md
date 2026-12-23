# MindVoice SDK для Node.js

Клиент публичного API MindVoice для серверных приложений на JavaScript и TypeScript. SDK покрывает 43 операции по ключу Workspace, включая загрузку аудио, транскрибацию и анализ. По умолчанию клиент обращается к `https://api.mindvoice.pro`.

[Портал разработчиков MindVoice](https://developer.mindvoice.pro/) · [Справочник API](https://developer.mindvoice.pro/api-reference/)

## Установка

Требуется **Node.js 22.17 или новее**. Установите пакет в каталоге серверного приложения через npm или Yarn.

```bash
npm install @mindvoice-pro/sdk
```

```bash
yarn add @mindvoice-pro/sdk
```

Пакет `@mindvoice-pro/sdk` поддерживает ESM и CommonJS. Объявления SDK поставляются вместе с пакетом. Для проекта на TypeScript используйте `@types/node` соответствующей версии Node.js. В CommonJS используйте `const { MindVoiceClient } = require("@mindvoice-pro/sdk")`.

## API-ключ и первый запрос

В нужном рабочем пространстве откройте **Настройки → Workspace → API-ключи**, создайте ключ и передайте его серверному приложению через `MINDVOICE_API_KEY`. SDK добавляет заголовок `Authorization: Bearer …`. Ключ действует в пределах своего Workspace и выданных прав.

| Действие | Право ключа |
| --- | --- |
| Загрузить или импортировать аудио | `recordings:write` |
| Получить записи, состояние подготовки и исходное аудио | `recordings:read` |
| Запустить транскрибацию | `transcripts:write` |
| Получить сценарии и запуски транскрибации, прочитать и экспортировать текст | `transcripts:read` |
| Запустить анализ | `analysis:write` |
| Получить сценарии, запуски и результаты анализа | `analysis:read` |

[Получение API-ключа и выбор прав](https://developer.mindvoice.pro/docs/getting-started/authentication/)

Сохраните пример в `example.mjs` и запустите его командой `node example.mjs`.

```js
import { MindVoiceClient } from "@mindvoice-pro/sdk";

const apiKey = process.env.MINDVOICE_API_KEY;
if (!apiKey) throw new Error("Задайте MINDVOICE_API_KEY");

const client = new MindVoiceClient(apiKey);
const { workspaces } = await client.listWorkspaces({ signal: AbortSignal.timeout(15_000) });
for (const workspace of workspaces) {
  console.log(workspace.id, workspace.name);
}
```

Переиспользуйте клиент для запросов с одним ключом. Через параметры конструктора `{ baseUrl, fetch }` можно указать адрес доверенной среды и свой транспорт. Каждый метод принимает `signal` в параметрах запроса, включая чтение потока скачивания.

## Загрузка и импорт аудио

Для локального файла используйте `openAsBlob`, чтобы передать его потоком. Для уже открытого потока Node.js можно передать `Readable` с байтовыми фрагментами и явным `contentType`. SDK читает этот поток и закрывает его после запроса.

```js
import { openAsBlob } from "node:fs";
import { basename } from "node:path";

/** Загружает локальный MP3 и возвращает ID записи. */
async function uploadMP3(client, workspaceId, path) {
  const file = await openAsBlob(path, { type: "audio/mpeg" });
  const { recording } = await client.uploadRecording(workspaceId, {
    file,
    filename: basename(path),
    description: "Звонок по заявке клиента",
    metadata: { external_id: "call-123" },
  }, { signal: AbortSignal.timeout(120_000) });
  return recording.id;
}
```

В `uploadRecording` можно также передать `recordedAt` (`Date` или строку RFC 3339), `retentionDays` и `checkDuplicates`. Ключи верхнего уровня `metadata` должны соответствовать `[a-z0-9_]{1,64}`.

Типы meta полей задаются администратором Workspace и проверяются сервером при загрузке, импорте и PATCH. SDK передает исходные JSON-значения без преобразования. Для `text` и необъявленных полей строка верхнего уровня ограничена 8192 Unicode-символами; остальные JSON-значения допустимы. `integer` принимает целые числа, `number` и `currency` — конечные числа (в том числе отрицательные), `boolean` — только JSON `true` или `false`. `date` принимает строку ISO 8601 (часовой пояс необязателен), `url` — абсолютную ссылку HTTP(S). `employee_name` и `participant_name` принимают непустые строки, `employee_id` и `participant_id` — непустые строки или целые числа. Для всех типов, кроме `text`, `null` недопустим.

HTTP `422` (`validation_error`) содержит символьный код в `error.details.field`; для ошибки типа указан `field_type`, для превышения лимита текста — `max_length: 8192`. При PATCH передавайте полный итоговый объект метаданных: неизмененные старые значения допускаются даже после изменения типа или лимита, отсутствующие поля удаляются. SDK не ограничивает значения без знания настроек Workspace. [Типы значений и примеры ошибок](https://developer.mindvoice.pro/docs/guides/upload-and-results/#metadata-value-types).

Для файла по прямой ссылке используйте `importRecording`. MindVoice должен иметь возможность прочитать файл по этой ссылке.

```js
/** Ставит импорт по прямой ссылке в очередь и возвращает ID записи. */
async function importAudio(client, workspaceId, url) {
  const { recording } = await client.importRecording(workspaceId, {
    file: { url },
    description: "Звонок по заявке клиента",
  });
  return recording.id;
}
```

Необязательное `description` принимает обычный текст или Markdown до 1 048 576 байт в UTF-8. Сохранённое значение доступно в `recording.description`. Чтобы выбрать записи из сценариев хранилища, передайте `{ query: { source: ["Scenario"] } }` в `listRecordings`.

Сохраните `recording.id` и проверяйте `getRecording(workspaceId, recordingId)` с паузой между запросами. Статус `recording.processing.status === "completed"` означает, что подготовка аудио завершена. При `failed`, `download_failed` или `duplicate` проверьте карточку записи и состояние импорта.

[От файла до результата](https://developer.mindvoice.pro/docs/guides/upload-and-results/)

## Транскрибация и анализ

Для автоматических сценариев используйте `listTranscriptionRuns` или `listAnalysisRuns` с фильтром `{ query: { recording_id: recordingId } }`. Для ручного запуска выберите ID готовых сценариев через `listTranscriptionScenarios` и `listAnalysisScenarios` после подготовки аудио.

Методы SDK используют camelCase, а поля JSON и фильтры сохраняют имена из API. Следующий пример ожидает конкретные запуски и передаёт ID полученного текста расшифровки в анализ. Передайте общий `signal` со сроком ожидания. Сохранённые ID запусков позволяют возобновить проверку.

```js
import { setTimeout as delay } from "node:timers/promises";

/** Ожидает завершения запуска, проверяя статус каждые пять секунд. */
async function waitForRun(getRun, signal) {
  for (;;) {
    const { run } = await getRun();
    const { status } = run.execution;
    if (status === "completed") return;
    if (status === "failed" || status === "cancelled") {
      throw new Error(`Запуск ${run.id} завершился со статусом ${status}`);
    }
    await delay(5_000, undefined, { signal });
  }
}

/** Транскрибирует запись и возвращает результат анализа выбранной расшифровки. */
async function analyzeRecording(client, workspaceId, recordingId, transcriptionScenarioId, analysisScenarioId, signal) {
  const options = { signal };
  const { run: transcription } = await client.startTranscriptionRun(workspaceId, recordingId, {
    transcription_scenario_id: transcriptionScenarioId,
  }, options);
  await waitForRun(() => client.getTranscriptionRun(workspaceId, transcription.id, options), signal);
  const { transcript } = await client.getTranscript(workspaceId, transcription.id, options);

  const { run: analysis } = await client.startAnalysisRun(workspaceId, recordingId, {
    analysis_scenario_id: analysisScenarioId,
    transcript_id: transcript.id,
  }, options);
  await waitForRun(() => client.getAnalysisRun(workspaceId, analysis.id, options), signal);
  const { result } = await client.getRecordingAnalysisResult(workspaceId, recordingId, analysis.id, options);
  return result.result;
}
```

`transcript.content.segments` содержит сегменты текста. Результат анализа содержит `answers` и необязательное `summary`.

[Сценарии транскрибации и анализа](https://developer.mindvoice.pro/docs/guides/scenarios/)

## Скачивание файлов

`downloadRecording` возвращает исходное аудио. Для диапазона передайте `Range` и при необходимости `If-Range`. Частичный ответ содержит `statusCode === 206` и заголовок `Content-Range`. `exportTranscript` принимает `srt`, `vtt`, `txt` или `txt_timestamps`.

Оба метода возвращают открытый Web `ReadableStream` в `body`, HTTP-заголовки и `contentLength`, если сервер сообщил длину. Прочитайте `body` до конца или вызовите `body.cancel()`.

```js
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";

/** Сохраняет субтитры выбранного запуска на диск. */
async function saveSRT(client, workspaceId, runId, path) {
  const signal = AbortSignal.timeout(30_000);
  const { body } = await client.exportTranscript(workspaceId, runId, "srt", { signal });
  await pipeline(body, createWriteStream(path), { signal });
}

/** Возвращает первые 1 048 576 байт исходного аудио. */
async function downloadBeginning(client, workspaceId, recordingId) {
  return client.downloadRecording(workspaceId, recordingId, {
    headers: { Range: "bytes=0-1048575" },
    signal: AbortSignal.timeout(30_000),
  });
}
```

## Списки и пагинация

Передавайте фильтры в `query`. Массивы SDK передаёт повторением параметра. При обходе страниц сохраняйте фильтры и сортировку, увеличивайте `offset` на число полученных элементов и завершайте обход на пустой странице или при достижении `pagination.total_count`, если оно есть.

```js
/** Возвращает записи по одной, обрабатывая страницы последовательно. */
async function* recordings(client, workspaceId, signal) {
  let offset = 0;
  for (;;) {
    const page = await client.listRecordings(workspaceId, { signal, query: { page_size: 50, offset } });
    if (!page.recordings.length) return;
    yield* page.recordings;
    offset += page.recordings.length;
    const total = page.pagination.total_count;
    if (total != null && offset >= total) return;
  }
}
```

[Правила пагинации и параметры списков](https://developer.mindvoice.pro/docs/guides/pagination/)

## Ошибки и повторы

При неуспешном HTTP-ответе SDK выбрасывает `HTTPError`. Проверяйте `statusCode` и доменный `code`. `violations` содержит ошибки полей, `requestId` связывает обращение с запросом, а `retryAfter` сохраняет значение заголовка `Retry-After`. Сетевые ошибки и отмена передаются из Fetch API.

```js
import { HTTPError } from "@mindvoice-pro/sdk";

/** Проверяет доступ и выводит статус и идентификатор запроса при сбое API. */
async function checkAccess(client) {
  try {
    await client.listWorkspaces({ signal: AbortSignal.timeout(15_000) });
  } catch (error) {
    if (error instanceof HTTPError) {
      console.error(error.statusCode, error.code, error.requestId);
      return;
    }
    throw error;
  }
}
```

SDK возвращает перенаправления в виде HTTP-ошибок. Повторами запросов управляет приложение. После сетевого сбоя при загрузке или запуске сначала проверьте состояние операции. `retryTranscriptionRun` и `retryAnalysisRun` возвращают новый ID запуска.

[Обработка ошибок API](https://developer.mindvoice.pro/docs/guides/error-handling/)

## Разработка SDK

```bash
npm ci
npm run generate
npm run typecheck
npm test
```

`npm run generate` загружает опубликованный OpenAPI в память и обновляет `src/schema.gen.ts` и `src/client.gen.ts`. Для проверки будущей спецификации используйте `npm run generate -- --spec /path/to/openapi.yaml`. Карта `scripts/operation-names.json` закрепляет имена методов по аналогии с Go SDK. При изменении опубликованного API проверьте изменения типов и маршрутов после генерации. Сборка и тесты используют сгенерированные файлы из репозитория. [Опубликованная спецификация OpenAPI](https://developer.mindvoice.pro/openapi.yaml)

## Выпуск версии

Обновите версию в `package.json` и `package-lock.json`, затем опубликуйте GitHub Release с тегом `v<версия>`, например `v0.2.0`. GitHub Actions проверяет соответствие тега версии пакета, запускает тесты и публикует собранный архив в npm. Стабильный выпуск получает npm-тег `latest`, предварительный выпуск получает `next`.

Публикация использует npm Trusted Publishing для репозитория `MindVoice-Pro/mindvoice-sdk-js` и workflow `publish-npm.yml`. Для уже опубликованного GitHub Release можно запустить workflow вручную, указав его тег. [Workflow публикации](.github/workflows/publish-npm.yml) · [Настройки Trusted Publishing](https://docs.npmjs.com/trusted-publishers/)
