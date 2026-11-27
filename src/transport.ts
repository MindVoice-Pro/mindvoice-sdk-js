import type { components } from "./schema.gen.js";

export const DEFAULT_BASE_URL = "https://api.mindvoice.pro";
const MAX_ERROR_BYTES = 64 * 1024;

type ApiError = components["schemas"]["ApiError"];

export interface ClientOptions {
  /** Адрес доверенного API или прокси, при необходимости с префиксом пути. */
  baseUrl?: string;
  /** Транспорт на базе Fetch API. По умолчанию используется fetch из Node.js. */
  fetch?: typeof globalThis.fetch;
}

export interface RequestOptions {
  /** Сигнал отмены запроса, в том числе при чтении возвращённого потока. */
  signal?: AbortSignal;
}

export interface FileResponse {
  /** Открытый поток. Прочитайте его до конца или вызовите cancel(). */
  body: NonNullable<Response["body"]>;
  headers: Headers;
  statusCode: number;
  contentLength: number | null;
}

/** Ошибка HTTP с кодом MindVoice и доступными диагностическими полями. */
export class HTTPError extends Error {
  readonly statusCode: number;
  readonly code: string | undefined;
  readonly apiMessage: string | undefined;
  readonly violations: ApiError["violations"];
  readonly details: ApiError["details"];
  readonly requestId: string | undefined;
  readonly retryAfter: string | undefined;
  readonly contentRange: string | undefined;

  /** Заполняет сведения об ошибке из безопасных полей ответа и его заголовков. */
  constructor(response: Response, error?: Partial<ApiError>) {
    super(error?.code ? `mindvoice: HTTP ${response.status} (${error.code})` : `mindvoice: HTTP ${response.status}`);
    this.name = "HTTPError";
    this.statusCode = response.status;
    this.code = error?.code;
    this.apiMessage = error?.message;
    this.violations = error?.violations ?? [];
    this.details = error?.details;
    this.requestId = error?.request_id ?? response.headers.get("x-request-id") ?? undefined;
    this.retryAfter = response.headers.get("retry-after") ?? undefined;
    this.contentRange = response.headers.get("content-range") ?? undefined;
  }
}

type PathParams = Record<string, string | number>;
type TransportOptions = RequestOptions & {
  query?: Record<string, string | number | boolean | readonly (string | number | boolean)[] | null | undefined>;
  headers?: Record<string, string>;
};

export interface MultipartPayload {
  body: NonNullable<Response["body"]>;
  headers: Record<string, string>;
  /** Освобождает потоки после ответа, отмены или ошибки транспорта. */
  close(): void;
}

type Payload = { json: unknown } | MultipartPayload;

/** Выполняет запросы с общими правилами авторизации, отмены и обработки ответов. */
export class Transport {
  readonly #baseUrl: string;
  readonly #apiKey: string;
  readonly #fetch: typeof globalThis.fetch;

  /** Создаёт клиент для одного Workspace без сетевых запросов. */
  constructor(apiKey: string, options: ClientOptions = {}) {
    if (typeof apiKey !== "string" || !apiKey || /[^!-~]/u.test(apiKey)) {
      throw new TypeError("mindvoice: укажите допустимый API-ключ Workspace");
    }

    this.#baseUrl = normalizeBaseUrl(options.baseUrl ?? DEFAULT_BASE_URL);
    this.#apiKey = apiKey;
    const fetch = options.fetch ?? globalThis.fetch;
    if (typeof fetch !== "function") {
      throw new TypeError("mindvoice: укажите HTTP-транспорт fetch");
    }
    this.#fetch = fetch;
  }

  /** Читает JSON успешного ответа. */
  protected async json<T>(
    method: string,
    path: string,
    params: PathParams,
    options?: TransportOptions,
    payload?: Payload,
  ): Promise<T> {
    const multipart = payload && "close" in payload ? payload : undefined;
    try {
      const response = await this.#send(method, path, params, options, payload);
      const data: unknown = await response.json();
      if (data === null) {
        throw new TypeError("mindvoice: ожидался JSON-ответ API");
      }
      return data as T;
    } finally {
      multipart?.close();
    }
  }

  /** Передаёт вызывающему коду поток успешного файлового ответа. */
  protected async file(method: string, path: string, params: PathParams, options?: TransportOptions): Promise<FileResponse> {
    const response = await this.#send(method, path, params, options);
    if (!response.body) {
      throw new TypeError("mindvoice: API вернул файловый ответ без тела");
    }

    const length = response.headers.get("content-length");
    const size = length && /^[0-9]+$/u.test(length) ? Number(length) : NaN;
    return {
      body: response.body,
      headers: response.headers,
      statusCode: response.status,
      contentLength: Number.isSafeInteger(size) ? size : null,
    };
  }

  /** Формирует запрос к заданному адресу без автоматических перенаправлений и повторов. */
  async #send(method: string, path: string, params: PathParams, options?: TransportOptions, payload?: Payload): Promise<Response> {
    const url = new URL(this.#baseUrl + path.replace(/\{([^}]+)\}/gu, (_, key: string) => encodePathParam(params[key])));
    // Массивы передаются повторением параметра. Нули и false сохраняются.
    for (const [name, value] of Object.entries(options?.query ?? {})) {
      if (value == null) continue;
      for (const item of Array.isArray(value) ? value : [value]) {
        url.searchParams.append(name, String(item));
      }
    }

    const headers = new Headers(options?.headers);
    headers.set("Authorization", `Bearer ${this.#apiKey}`);
    const init: RequestInit = { method, headers, redirect: "manual", signal: options?.signal ?? null };
    if (payload && "json" in payload) {
      init.body = JSON.stringify(payload.json);
      headers.set("Content-Type", "application/json");
    } else if (payload) {
      for (const [name, value] of Object.entries(payload.headers)) {
        headers.set(name, value);
      }
      init.body = payload.body;
      init.duplex = "half";
    }

    const fetch = this.#fetch;
    const response = await fetch(url, init);
    if (!response.ok) {
      const error = await readHTTPError(response);
      options?.signal?.throwIfAborted();
      throw error;
    }
    return response;
  }
}

/** Проверяет адрес API и сохраняет необязательный путь доверенного прокси. */
function normalizeBaseUrl(value: string): string {
  if (typeof value !== "string" || !/^https?:\/\//iu.test(value) || /[?#]/u.test(value) || !URL.canParse(value)) {
    throw new TypeError("mindvoice: базовый адрес должен быть HTTP(S) URL без логина, query и фрагмента");
  }
  const url = new URL(value);
  if (!url.hostname || url.username || url.password || /^https?:\/\/[^/]*@/iu.test(value)) {
    throw new TypeError("mindvoice: базовый адрес должен быть HTTP(S) URL без логина, query и фрагмента");
  }
  return url.href.replace(/\/+$/u, "");
}

/** Кодирует идентификатор целиком, включая разделители URL. */
function encodePathParam(value: string | number | undefined): string {
  if (typeof value !== "string" && (typeof value !== "number" || !Number.isFinite(value))) {
    throw new TypeError("mindvoice: укажите параметр пути");
  }
  const segment = String(value);
  // URL устраняет сегменты «.» и «..» даже при процентном кодировании.
  if (!segment || segment === "." || segment === "..") {
    throw new TypeError("mindvoice: недопустимый параметр пути");
  }
  return encodeURIComponent(segment);
}

/** Читает ограниченное тело ошибки и сохраняет HTTP-статус при сбое расшифровки. */
async function readHTTPError(response: Response): Promise<HTTPError> {
  const reader = response.body?.getReader();
  if (!reader) return new HTTPError(response);

  try {
    const decoder = new TextDecoder();
    let size = 0;
    let text = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_ERROR_BYTES) return new HTTPError(response);
      text += decoder.decode(value, { stream: true });
    }

    // Ответ прокси или устаревшего сервера может содержать только часть полей.
    const parsed: unknown = JSON.parse(text + decoder.decode());
    const error = isObject(parsed) ? parsed.error : undefined;
    if (!isObject(error)) return new HTTPError(response);

    const apiError: Partial<ApiError> = {};
    if (typeof error.code === "string") apiError.code = error.code;
    if (typeof error.message === "string") apiError.message = error.message;
    if (typeof error.request_id === "string") apiError.request_id = error.request_id;
    if (isObject(error.details)) apiError.details = error.details as NonNullable<ApiError["details"]>;
    if (Array.isArray(error.violations)) apiError.violations = error.violations.filter(isViolation);
    return new HTTPError(response, apiError);
  } catch {
    return new HTTPError(response);
  } finally {
    // Освобождаем соединение и при превышении лимита, и при ошибке чтения.
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

/** Проверяет, что значение является объектом JSON. */
function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** Проверяет поля нарушения, полученные от API. */
function isViolation(value: unknown): value is ApiError["violations"][number] {
  return isObject(value) && typeof value.field_path === "string" &&
    typeof value.code === "string" && typeof value.message === "string";
}
