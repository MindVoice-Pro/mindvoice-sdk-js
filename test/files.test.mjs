import assert from "node:assert/strict";
import { once } from "node:events";
import { openAsBlob } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PassThrough, Readable } from "node:stream";
import { test } from "node:test";

import { MindVoiceClient } from "@mindvoice-pro/sdk";

const apiKey = "ws-sk-test";

test("потоковая загрузка передаёт multipart, JSON-метаданные и явное false", { timeout: 6000 }, async () => {
  const description = "## Звонок\n- Обсудили доставку";
  const metadata = { external_id: "call-123", nested: { value: null }, amount: -125.5, confirmed: false,
    date: "2026-12-23T14:30:45+03:00", employee_id: "00017", text: "🧪".repeat(8193) };
  let releaseAudio;
  const firstChunkReceived = new Promise((resolve) => { releaseAudio = resolve; });
  let uploaded;
  const server = createServer(async (request, response) => {
    // Разрешаем второй фрагмент только после получения первого по сети.
    const chunks = [];
    for await (const chunk of request) {
      chunks.push(chunk);
      if (Buffer.concat(chunks).includes("audio-start")) releaseAudio();
    }
    uploaded = { data: Buffer.concat(chunks), headers: request.headers, path: request.url };
    response.setHeader("content-type", "application/json");
    response.end(JSON.stringify({ recording: { id: "rec-1" } }));
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");

  /** Производит аудио частями и ждёт начала передачи. */
  async function* audio() {
    yield Buffer.from("audio-start");
    await firstChunkReceived;
    yield Buffer.from([0, 255, 10, 42]);
  }

  try {
    const client = new MindVoiceClient(apiKey, { baseUrl: `http://127.0.0.1:${server.address().port}` });
    const result = await client.uploadRecording("ws-1", {
      file: Readable.from(audio()),
      filename: "звонок.mp3",
      contentType: "audio/mpeg",
      description,
      recordedAt: new Date("2026-09-30T10:00:00Z"),
      retentionDays: 7,
      checkDuplicates: false,
      metadata,
    }, { signal: AbortSignal.timeout(5000) });
    assert.equal(result.recording.id, "rec-1");
    assert.equal(uploaded.path, "/v1/workspaces/ws-1/recordings");
    assert.equal(uploaded.headers.authorization, `Bearer ${apiKey}`);
    assert.match(uploaded.data.toString("utf8"), /name="metadata"\r\nContent-Type: application\/json\r\n/u);

    const form = await new Response(uploaded.data, { headers: uploaded.headers }).formData();
    const file = form.get("file");
    assert.equal(file.name, "звонок.mp3");
    assert.equal(file.type, "audio/mpeg");
    assert.deepEqual(Buffer.from(await file.arrayBuffer()), Buffer.concat([Buffer.from("audio-start"), Buffer.from([0, 255, 10, 42])]));
    assert.deepEqual(JSON.parse(form.get("metadata")), metadata);
    assert.equal(form.get("description"), description);
    assert.equal(form.get("check_duplicates"), "false");
    assert.equal(form.get("recorded_at"), "2026-09-30T10:00:00.000Z");
    assert.equal(form.get("retention_days"), "7");
  } finally {
    releaseAudio();
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});

test("загрузка локального файла поддерживает Blob и корректную длину запроса", async () => {
  const dir = await mkdtemp(join(tmpdir(), "mindvoice-sdk-upload-"));
  try {
    const path = join(dir, "звонок.wav");
    await writeFile(path, "audio data");
    const client = new MindVoiceClient(apiKey, {
      /** Проверяет длину и MIME-тип локального файла. */
      async fetch(url, init) {
        const request = new Request(url, init);
        const data = Buffer.from(await request.arrayBuffer());
        assert.equal(Number(request.headers.get("content-length")), data.byteLength);
        // Backend читает кавычки в filename как quoted-pair.
        const boundary = request.headers.get("content-type").split("boundary=")[1];
        assert.deepEqual(data.toString("utf8").split("\r\n"), [
          `--${boundary}`,
          String.raw`Content-Disposition: form-data; name="file"; filename="звонок \"1\".wav"`,
          "Content-Type: audio/wav",
          "",
          "audio data",
          `--${boundary}--`,
          "",
        ]);
        return Response.json({ recording: { id: "rec-1" } });
      },
    });
    const file = await openAsBlob(path, { type: "audio/wav" });
    await client.uploadRecording("ws-1", { file, filename: 'звонок "1".wav' });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("ранний HTTP-ответ закрывает входной поток, а плохие заголовки отклоняются", async () => {
  const source = new PassThrough();
  const client = new MindVoiceClient(apiKey, {
    /** Имитирует отклонение файла до завершения передачи. */
    async fetch(_url, init) {
      const reader = init.body.getReader();
      await reader.read();
      reader.releaseLock();
      return new Response(null, { status: 413 });
    },
  });
  await assert.rejects(client.uploadRecording("ws-1", { file: source, filename: "audio.wav", contentType: "audio/wav" }), {
    name: "HTTPError", statusCode: 413,
  });
  assert.equal(source.destroyed, true);

  const file = new Blob(["test"]);
  await assert.rejects(client.uploadRecording("ws-1", { file, filename: "audio\n.wav", contentType: "audio/wav" }), /имя файла/u);
  await assert.rejects(client.uploadRecording("ws-1", { file, filename: "audio.wav", contentType: "audio/wav\n" }), /MIME-тип/u);
});

test("скачивание и экспорт возвращают открытые потоки и метаданные ответа", async () => {
  const client = new MindVoiceClient(apiKey, {
    /** Возвращает ответ с диапазоном или текстом расшифровки. */
    async fetch(url, init) {
      const request = new Request(url, init);
      const { pathname, searchParams } = new URL(request.url);
      if (pathname.endsWith("/download")) {
        assert.equal(pathname, "/v1/workspaces/ws-1/recordings/rec-1/download");
        assert.equal(request.headers.get("range"), "bytes=4-6");
        assert.equal(request.headers.get("if-range"), '"v1"');
        return new Response(new Uint8Array([4, 5, 6]), {
          status: 206,
          headers: { "Content-Range": "bytes 4-6/10", "Content-Length": "3" },
        });
      }
      assert.equal(pathname, "/v1/workspaces/ws-1/transcription-runs/trn-1/transcript/export");
      assert.equal(searchParams.get("format"), "srt");
      return new Response("субтитры", { headers: { "Content-Type": "application/x-subrip" } });
    },
  });

  const audio = await client.downloadRecording("ws-1", "rec-1", { headers: { Range: "bytes=4-6", "If-Range": '"v1"' } });
  assert.equal(audio.statusCode, 206);
  assert.equal(audio.contentLength, 3);
  assert.equal(audio.headers.get("content-range"), "bytes 4-6/10");
  assert.deepEqual(new Uint8Array(await new Response(audio.body).arrayBuffer()), new Uint8Array([4, 5, 6]));
  const transcript = await client.exportTranscript("ws-1", "trn-1", "srt");
  assert.equal(transcript.contentLength, null);
  assert.equal(await new Response(transcript.body).text(), "субтитры");
  await assert.rejects(client.exportTranscript("ws-1", "trn-1", "pdf"), /формат экспорта/u);
});

test("сигнал отмены действует после получения заголовков файла", { timeout: 5000 }, async () => {
  const server = createServer((_request, response) => {
    // Оставляем тело открытым после первого блока.
    response.writeHead(200, { "content-type": "audio/wav" });
    response.write("start");
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");

  try {
    const controller = new AbortController();
    const client = new MindVoiceClient(apiKey, { baseUrl: `http://127.0.0.1:${server.address().port}` });
    const result = await client.downloadRecording("ws-1", "rec-1", { signal: controller.signal });
    const reader = result.body.getReader();
    try {
      assert.equal(new TextDecoder().decode((await reader.read()).value), "start");
      controller.abort();
      await assert.rejects(reader.read(), { name: "AbortError" });
    } finally {
      reader.releaseLock();
    }
  } finally {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
});
