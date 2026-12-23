import assert from "node:assert/strict";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { test } from "node:test";

import { DEFAULT_BASE_URL, HTTPError, MindVoiceClient, TRANSCRIPT_FORMATS } from "@mindvoice-pro/sdk";

const apiKey = "ws-sk-test";
const require = createRequire(import.meta.url);

test("ESM и CommonJS используют один класс клиента и ошибок", () => {
  const common = require("@mindvoice-pro/sdk");
  assert.equal(common.MindVoiceClient, MindVoiceClient);
  assert.equal(common.HTTPError, HTTPError);
  assert.equal(DEFAULT_BASE_URL, "https://api.mindvoice.pro");
  assert.deepEqual(TRANSCRIPT_FORMATS, ["srt", "vtt", "txt", "txt_timestamps"]);
});

test("клиент предоставляет все публичные методы из карты Go SDK", async () => {
  const names = JSON.parse(await readFile(new URL("../scripts/operation-names.json", import.meta.url), "utf8"));
  for (const [name] of Object.values(names)) {
    assert.equal(typeof MindVoiceClient.prototype[name], "function", name);
  }
});

test("клиент проверяет ключ и адрес перед сетевыми запросами", () => {
  for (const key of ["", "о", "space key", "prefix\nvalue"]) {
    assert.throws(() => new MindVoiceClient(key), /API-ключ Workspace/u);
  }
  for (const baseUrl of ["/relative", "ftp://example.test", "https://user@example.test", "https://example.test/?", "https://example.test/#"]) {
    assert.throws(() => new MindVoiceClient(apiKey, { baseUrl }), /базовый адрес/u);
  }
});

test("маршрут, Bearer и фильтры передаются с сохранением значений и кодированием", async () => {
  const requests = [];
  const client = new MindVoiceClient(apiKey, {
    baseUrl: "https://example.test/proxy///",
    /** Записывает фактический запрос для проверки транспорта. */
    async fetch(url, init) {
      requests.push(new Request(url, init));
      return Response.json({ recordings: [], pagination: { total_count: 0 } });
    },
  });
  const signal = AbortSignal.timeout(3_000);
  const page = await client.listRecordings("space%/1", {
    signal,
    query: {
      offset: 0, status: ["queued", "done"], only_without_transcription: false, search: "a+b & в", channels: ["3+"],
      source: ["Scenario", "API"],
    },
  });
  assert.equal(page.pagination.total_count, 0);

  const [request] = requests;
  const url = new URL(request.url);
  assert.equal(url.pathname, "/proxy/v1/workspaces/space%25%2F1/recordings");
  assert.deepEqual([...url.searchParams], [
    ["offset", "0"], ["status", "queued"], ["status", "done"],
    ["only_without_transcription", "false"], ["search", "a+b & в"], ["channels", "3+"], ["source", "Scenario"], ["source", "API"],
  ]);
  assert.equal(request.headers.get("authorization"), `Bearer ${apiKey}`);
  assert.equal(request.redirect, "manual");
  await assert.rejects(client.getRecording("..", "rec-1"), /недопустимый параметр пути/u);
  assert.equal(requests.length, 1);
});

test("JSON-запрос сохраняет поля контракта и принимает ответ 202", async () => {
  const description = "## Звонок\n- Обсудили доставку";
  const body = { file: { url: "https://example.test/call.wav" }, description, metadata: { external_id: "a", nested: [null, false] } };
  const client = new MindVoiceClient(apiKey, {
    /** Проверяет JSON-запрос импорта и возвращает ответ о постановке в очередь. */
    async fetch(url, init) {
      const request = new Request(url, init);
      assert.equal(request.url, `${DEFAULT_BASE_URL}/v1/workspaces/ws-1/recordings/import`);
      assert.equal(request.method, "POST");
      assert.equal(request.headers.get("content-type"), "application/json");
      assert.deepEqual(await request.json(), body);
      return Response.json({ recording: { id: "rec-1", description } }, { status: 202 });
    },
  });

  assert.deepEqual((await client.importRecording("ws-1", body)).recording, { id: "rec-1", description });
});

test("HTTPError возвращает поля API и заголовки, а для других ответов сохраняет статус", async () => {
  const client = new MindVoiceClient(apiKey, {
    /** Возвращает типизированную ошибку и ответы без корректного JSON. */
    async fetch(url) {
      const path = new URL(url).pathname;
      if (path.endsWith("/download")) {
        return new Response(null, { status: 416, headers: { "Content-Range": "bytes */19", "X-Request-ID": "req-header" } });
      }
      if (path.endsWith("/overview")) return new Response("<html>Bad gateway</html>", { status: 502 });
      return Response.json({
        error: {
          code: "rate_limit",
          message: "Слишком много запросов",
          request_id: "req-1",
          violations: [{ field_path: "page_size", code: "limit", message: "Слишком много" }],
          details: { scope: "workspace" },
        },
      }, { status: 429, headers: { "Retry-After": "7" } });
    },
  });

  await assert.rejects(client.listWorkspaces(), {
    name: "HTTPError",
    statusCode: 429,
    code: "rate_limit",
    apiMessage: "Слишком много запросов",
    requestId: "req-1",
    retryAfter: "7",
    violations: [{ field_path: "page_size", code: "limit", message: "Слишком много" }],
    details: { scope: "workspace" },
  });
  await assert.rejects(client.downloadRecording("ws-1", "rec-1"), {
    name: "HTTPError", statusCode: 416, contentRange: "bytes */19", requestId: "req-header",
  });
  await assert.rejects(client.getWorkspaceOverview("ws-1"), { name: "HTTPError", statusCode: 502, code: undefined });
});

test("передает исходные метаданные PATCH и ошибку настроенного типа", async () => {
  const metadata = { amount: "-125.5", confirmed: false, note: "я".repeat(8193) };
  const details = { field: "amount", field_type: "currency" };
  const client = new MindVoiceClient(apiKey, {
    async fetch(_url, init) {
      assert.equal(init.method, "PATCH");
      assert.deepEqual(JSON.parse(init.body), { metadata, update_mask: "metadata" });
      return Response.json({ error: { code: "validation_error", message: "Проверьте тип", violations: [], details } }, { status: 422 });
    },
  });
  await assert.rejects(client.updateRecording("ws-1", "rec-1", { metadata, update_mask: "metadata" }), {
    name: "HTTPError", code: "validation_error", statusCode: 422, details,
  });
});

test("ограничивает чтение большого тела HTTP-ошибки", async () => {
  let cancelled = false;
  const body = new ReadableStream({
    /** Выдаёт фрагмент больше установленного лимита. */
    start(controller) {
      controller.enqueue(new Uint8Array(65_537));
    },
    /** Фиксирует остановку чтения. */
    cancel() {
      cancelled = true;
    },
  });
  const client = new MindVoiceClient(apiKey, {
    /** Возвращает длинный ответ прокси. */
    async fetch() {
      return new Response(body, { status: 502 });
    },
  });
  await assert.rejects(client.listWorkspaces(), { name: "HTTPError", statusCode: 502 });
  assert.equal(cancelled, true);
});

test("ошибки сети, отмену и повреждённый JSON можно различить", async () => {
  const networkError = new TypeError("fetch failed");
  const network = new MindVoiceClient(apiKey, {
    /** Имитирует сбой транспорта. */
    async fetch() {
      throw networkError;
    },
  });
  await assert.rejects(network.listWorkspaces(), (error) => error === networkError);

  const invalid = new MindVoiceClient(apiKey, {
    /** Возвращает повреждённый JSON с успешным статусом. */
    async fetch() {
      return new Response("{");
    },
  });
  await assert.rejects(invalid.listWorkspaces(), SyntaxError);

  const controller = new AbortController();
  controller.abort();
  await assert.rejects(new MindVoiceClient(apiKey).listWorkspaces({ signal: controller.signal }), { name: "AbortError" });
});

test("перенаправление остаётся HTTP-ошибкой, второй запрос не отправляется", { timeout: 5000 }, async () => {
  const called = [];
  const server = createServer((request, response) => {
    // Направляем запрос на другую точку того же сервера.
    called.push([request.url, request.headers.authorization]);
    if (request.url === "/v1/workspaces") response.writeHead(302, { location: "/unexpected" });
    response.end();
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");

  try {
    const client = new MindVoiceClient(apiKey, { baseUrl: `http://127.0.0.1:${server.address().port}` });
    await assert.rejects(client.listWorkspaces(), HTTPError);
    assert.deepEqual(called, [["/v1/workspaces", `Bearer ${apiKey}`]]);
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});
