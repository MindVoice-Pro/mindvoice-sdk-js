import { randomUUID } from "node:crypto";
import { Readable } from "node:stream";

import type { components } from "./schema.gen.js";
import type { MultipartPayload } from "./transport.js";

type UploadForm = components["schemas"]["UploadRecordingForm"];

export interface UploadRecordingInput {
  /** Данные аудио. Для локального файла подходит Blob из fs.openAsBlob(). */
  file: Blob | Readable;
  /** Исходное имя файла с расширением. */
  filename: string;
  /** MIME-тип аудио, например audio/mpeg. Для Blob можно использовать его type. */
  contentType?: string;
  /** Описание записи в обычном тексте или Markdown. */
  description?: UploadForm["description"];
  metadata?: UploadForm["metadata"];
  /** Время начала записи в формате RFC 3339 или объект Date. */
  recordedAt?: NonNullable<UploadForm["recorded_at"]> | Date;
  retentionDays?: UploadForm["retention_days"];
  checkDuplicates?: UploadForm["check_duplicates"];
}

/** Кодирует поля multipart и передаёт аудио потоком. */
export function recordingMultipart(input: UploadRecordingInput): MultipartPayload {
  const { file, filename, description, metadata, recordedAt, retentionDays, checkDuplicates } = input;
  if (!(file instanceof Blob || file instanceof Readable) || typeof filename !== "string" ||
      !filename.trim() || /[\u0000-\u001f\u007f]/u.test(filename)) {
    throw new TypeError("mindvoice: укажите файл и допустимое имя файла");
  }
  const contentType = input.contentType ?? (file instanceof Blob ? file.type : "");
  if (!/^[a-z0-9!#$%&'*+.^_`|~-]+\/[a-z0-9!#$%&'*+.^_`|~-]+$/iu.test(contentType)) {
    throw new TypeError("mindvoice: укажите допустимый MIME-тип файла");
  }

  // Описание передаётся текстом, а метаданные — как часть application/json.
  const boundary = `mindvoice-${randomUUID()}`;
  const parts = [];
  if (description !== undefined) parts.push(formField(boundary, "description", description));
  if (metadata !== undefined) parts.push(formField(boundary, "metadata", JSON.stringify(metadata), "application/json"));
  if (recordedAt !== undefined) {
    parts.push(formField(boundary, "recorded_at", recordedAt instanceof Date ? recordedAt.toISOString() : recordedAt));
  }
  if (retentionDays !== undefined) parts.push(formField(boundary, "retention_days", String(retentionDays)));
  if (checkDuplicates !== undefined) parts.push(formField(boundary, "check_duplicates", String(checkDuplicates)));

  const escapedName = filename.replace(/["\\]/gu, "\\$&");
  parts.push(`--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="${escapedName}"\r\n` +
    `Content-Type: ${contentType}\r\n\r\n`);
  const prefix = Buffer.from(parts.join(""));
  const suffix = Buffer.from(`\r\n--${boundary}--\r\n`);

  const headers: Record<string, string> = { "Content-Type": `multipart/form-data; boundary=${boundary}` };
  if (file instanceof Blob) headers["Content-Length"] = String(prefix.length + file.size + suffix.length);

  // Ограничиваем буфер в байтах и освобождаем источник при прерывании запроса.
  const source = file instanceof Blob ? Readable.fromWeb(file.stream()) : file;
  const stream = Readable.from(multipartChunks(prefix, source, suffix), { objectMode: false });
  return {
    body: Readable.toWeb(stream, { strategy: { highWaterMark: 64 * 1024, size: chunkSize } }),
    headers,
    /** Закрывает входной поток и кодировщик, если запрос завершился досрочно. */
    close() {
      source.destroy();
      stream.destroy();
    },
  };
}

/** Формирует служебную часть формы с необязательным типом содержимого. */
function formField(boundary: string, name: string, value: string, contentType?: string): string {
  const typeHeader = contentType ? `Content-Type: ${contentType}\r\n` : "";
  return `--${boundary}\r\nContent-Disposition: form-data; name="${name}"\r\n${typeHeader}\r\n${value}\r\n`;
}

/** Выдаёт обрамление и аудио последовательно по мере чтения запроса. */
async function* multipartChunks(prefix: Buffer, source: Readable, suffix: Buffer): AsyncGenerator<Uint8Array> {
  yield prefix;
  for await (const chunk of source) {
    if (!(chunk instanceof Uint8Array)) throw new TypeError("mindvoice: поток аудио должен содержать байты");
    yield chunk;
  }
  yield suffix;
}

/** Возвращает размер элемента очереди потока в байтах. */
function chunkSize(chunk: Uint8Array): number {
  return chunk.byteLength;
}
