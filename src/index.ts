export { MindVoiceClient, TRANSCRIPT_FORMATS } from "./client.gen.js";
export type { TranscriptFormat } from "./client.gen.js";
export { DEFAULT_BASE_URL, HTTPError } from "./transport.js";
export type { ClientOptions, FileResponse, RequestOptions } from "./transport.js";
export type { UploadRecordingInput } from "./upload.js";
export type { components, operations, paths } from "./schema.gen.js";

import type { components } from "./schema.gen.js";

/** Модели запросов и ответов из опубликованной спецификации. */
export type Models = components["schemas"];
