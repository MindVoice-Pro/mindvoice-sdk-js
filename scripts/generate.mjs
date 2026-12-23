import { readFile, writeFile } from "node:fs/promises";
import openapiTS, { astToString } from "openapi-typescript";
import ts from "typescript";
import { parse } from "yaml";

const SPEC_URL = "https://developer.mindvoice.pro/openapi.yaml";
const METHODS = ["get", "post", "patch", "delete", "put", "head", "options", "trace"];
const HEADER = "// Сгенерировано из опубликованной OpenAPI-спецификации. Обновляйте через npm run generate.\n";

const operationsByRoute = JSON.parse(await readFile(new URL("./operation-names.json", import.meta.url), "utf8"));
const args = process.argv.slice(2);
if (args.length && (args.length !== 2 || args[0] !== "--spec")) throw new Error("Используйте --spec <путь к OpenAPI>.");
const localSpec = args[1];
let source;
if (localSpec) {
  source = await readFile(localSpec, "utf8");
} else {
  const response = await fetch(SPEC_URL, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`Спецификация MindVoice недоступна: HTTP ${response.status}`);
  source = await response.text();
}
const schema = parse(source);
if (!schema.openapi?.startsWith("3.1.") || !schema.paths) {
  throw new Error("Ожидалась спецификация OpenAPI 3.1 с маршрутами MindVoice");
}

// Обе формы DateBoundary — строки. Указываем тип в каждой ветке для генератора.
const dateBoundary = schema.components?.schemas?.DateBoundary;
for (const variant of dateBoundary?.anyOf ?? []) {
  if (!variant.type && ["date", "date-time"].includes(variant.format)) variant.type = "string";
}

// Переносим объявленные свойства в ветки oneOf, чтобы сохранить взаимоисключающие ответы.
const answer = schema.components?.schemas?.AnswerValue;
for (const variant of answer?.oneOf ?? []) {
  if (Object.keys(variant).length !== 1 || variant.required?.length !== 1) continue;
  const [field] = variant.required;
  if (!Object.hasOwn(answer.properties, field)) throw new Error(`В AnswerValue отсутствует поле ${field}`);
  variant.type = "object";
  variant.properties = Object.fromEntries(
    Object.entries(answer.properties).map(([name, fieldSchema]) => [name, name === field ? fieldSchema : false]),
  );
}

const client = generateClient(schema.paths, operationsByRoute);
const types = astToString(await openapiTS(schema, {
  defaultNonNullable: false,
  inject: "/** Произвольное JSON-значение для документированных точек расширения. */\n" +
    "type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };",
  /** Выносит рекурсивный тип из интерфейса, чтобы TypeScript мог разрешить его. */
  postTransform(_type, { path }) {
    if (path === "#/components/schemas/JsonValue") return ts.factory.createTypeReferenceNode("JsonValue");
  },
}));
await Promise.all([
  writeFile(new URL("../src/schema.gen.ts", import.meta.url), HEADER + types),
  writeFile(new URL("../src/client.gen.ts", import.meta.url), HEADER + client),
]);
console.log(`MindVoice: сгенерирован SDK из ${localSpec ?? SPEC_URL}`);

/** Назначает имена операциям и строит клиент по методам, параметрам и ответам OpenAPI. */
function generateClient(paths, names) {
  const remaining = new Set(Object.keys(names));
  const usedNames = new Set();
  const methods = [];
  let formats;
  for (const [path, pathItem] of Object.entries(paths)) {
    for (const verb of METHODS) {
      const operation = pathItem[verb];
      if (!operation) continue;

      const method = verb.toUpperCase();
      const route = `${method} ${path}`;
      remaining.delete(route);
      const [name, summary] = names[route] ?? [lowerFirst(operation.operationId ?? ""), operation.description ?? operation.summary];
      if (!/^[a-z][A-Za-z0-9]*$/u.test(name) || usedNames.has(name)) {
        throw new Error(`Проверьте публичное имя операции ${route}: ${name}`);
      }
      usedNames.add(name);

      // Используем те же имена для типов операций и методов клиента.
      operation.operationId = name;
      const params = new Map();
      for (const param of [...(pathItem.parameters ?? []), ...(operation.parameters ?? [])]) {
        if (!param.name || !["path", "query", "header"].includes(param.in) ||
            (param.in === "query" && ((param.style && param.style !== "form") || param.explode === false))) {
          throw new Error(`Неподдерживаемый параметр операции ${route}: ${JSON.stringify(param)}`);
        }
        params.set(`${param.in}:${param.name}`, param);
      }
      const parameters = [...params.values()];
      if (name === "exportTranscript") {
        formats = params.get("query:format")?.schema?.enum;
        if (parameters.filter(({ in: location }) => location === "query").length !== 1 ||
            !Array.isArray(formats) || !formats.length || formats.some((format) => typeof format !== "string")) {
          throw new Error("Проверьте параметр формата экспорта текста расшифровки");
        }
      }

      methods.push(renderMethod(method, path, name, summary, operation, parameters));
    }
  }
  if (remaining.size) throw new Error(`В OpenAPI отсутствуют маршруты: ${[...remaining].join(", ")}`);
  if (!formats) throw new Error("В OpenAPI отсутствует операция экспорта текста расшифровки");

  return `import type { operations } from "./schema.gen.js";
import { Transport } from "./transport.js";
import type { FileResponse, RequestOptions } from "./transport.js";
import { recordingMultipart } from "./upload.js";
import type { UploadRecordingInput } from "./upload.js";

type Operation = keyof operations;
type Query<K extends Operation> = NonNullable<operations[K]["parameters"]["query"]>;
type Header<K extends Operation> = NonNullable<operations[K]["parameters"]["header"]>;
type JsonBody<K extends Operation> = NonNullable<operations[K]["requestBody"]> extends
  { content: { "application/json": infer T } } ? T : never;
type SuccessStatus<K> = K extends number ? \`\${K}\` extends \`2\${string}\` ? K : never : never;
type JsonContent<R> = R extends { content: { "application/json": infer T } } ? T : never;
type JsonResult<K extends Operation> = JsonContent<operations[K]["responses"][SuccessStatus<keyof operations[K]["responses"]>]>;

/** Форматы экспорта текста расшифровки, опубликованные в API. */
export const TRANSCRIPT_FORMATS = Object.freeze(${JSON.stringify(formats)} as const);
export type TranscriptFormat = typeof TRANSCRIPT_FORMATS[number];

/** Клиент публичного API MindVoice с авторизацией по ключу Workspace. */
export class MindVoiceClient extends Transport {
${methods.join("\n\n")}
}
`;
}

/** Формирует сигнатуру и вызов транспорта по описанию одной операции. */
function renderMethod(method, path, name, summary, operation, parameters) {
  const route = `${method} ${path}`;
  const key = JSON.stringify(name);
  const pathKeys = [...path.matchAll(/\{([^}]+)\}/gu)].map((match) => match[1]);
  const signature = [];
  const bindings = [];
  for (const field of pathKeys) {
    if (!parameters.some((param) => param.in === "path" && param.name === field)) {
      throw new Error(`Не описан параметр пути ${field} операции ${route}`);
    }
    const argument = field.replace(/_([a-z])/gu, (_, char) => char.toUpperCase());
    signature.push(`${argument}: operations[${key}]["parameters"]["path"][${JSON.stringify(field)}]`);
    bindings.push(`${field}: ${argument}`);
  }

  // Обработчики загрузки и экспорта используют поток и отдельные параметры формата.
  const content = Object.keys(operation.requestBody?.content ?? {});
  let payload = "";
  if (content.length) {
    if (content.length !== 1) throw new Error(`Проверьте форматы тела операции ${route}`);
    if (content[0] === "application/json") {
      signature.push(operation.requestBody.required ? `input: JsonBody<${key}>` : `input: JsonBody<${key}> | undefined`);
      payload = operation.requestBody.required ? "{ json: input }" : "input === undefined ? undefined : { json: input }";
    } else if (content[0] === "multipart/form-data" && name === "uploadRecording" && operation.requestBody.required) {
      signature.push("input: UploadRecordingInput");
      payload = "recordingMultipart(input)";
    } else {
      throw new Error(`Неподдерживаемое тело операции ${route}: ${content[0]}`);
    }
  }

  const query = parameters.filter((param) => param.in === "query");
  const header = parameters.filter((param) => param.in === "header");
  const optionFields = [];
  const exportTranscript = name === "exportTranscript";
  if (exportTranscript) signature.push("format: TranscriptFormat");
  else if (query.length) optionFields.push(`query${query.some((param) => param.required) ? "" : "?"}: Query<${key}>`);
  if (header.length) optionFields.push(`headers${header.some((param) => param.required) ? "" : "?"}: Header<${key}>`);
  const optionsRequired = [...(exportTranscript ? [] : query), ...header].some((param) => param.required);
  const optionType = optionFields.length ? ` & { ${optionFields.join("; ")} }` : "";
  signature.push(`options${optionsRequired ? "" : "?"}: RequestOptions${optionType}`);

  const success = Object.entries(operation.responses ?? {}).filter(([status]) => /^2\d\d$/u.test(status));
  const media = success.flatMap(([, result]) => Object.keys(result.content ?? {}));
  if (!success.length || success.some(([, result]) => !Object.keys(result.content ?? {}).length)) {
    throw new Error(`Не описано содержимое успешного ответа операции ${route}`);
  }
  const file = media.every((type) => ["application/octet-stream", "application/x-subrip", "text/vtt", "text/plain"].includes(type));
  if (!file && !media.every((type) => type === "application/json")) {
    throw new Error(`Неподдерживаемый формат ответа операции ${route}: ${[...new Set(media)].join(", ")}`);
  }
  if (file && payload) throw new Error(`Проверьте тело запроса скачивания ${route}`);

  const resultType = file ? "FileResponse" : `JsonResult<${key}>`;
  const transport = file ? "file" : "json";
  const params = bindings.length ? `{ ${bindings.join(", ")} }` : "{}";
  const options = exportTranscript ? "{ ...options, query: { format } }" : "options";
  const callArgs = [JSON.stringify(method), JSON.stringify(path), params, options];
  if (payload) callArgs.push(payload);
  const call = `    return this.${transport}(${callArgs.join(", ")});`;
  const validation = exportTranscript
    ? `    if (!TRANSCRIPT_FORMATS.includes(format)) {
      throw new TypeError(\`mindvoice: укажите формат экспорта: \${TRANSCRIPT_FORMATS.join(", ")}\`);
    }\n`
    : "";
  const description = (summary ?? operation.operationId).replaceAll("*/", "* /").split(/\r?\n/u)[0];

  return `  /** ${description} */
  async ${name}(
    ${signature.join(",\n    ")},
  ): Promise<${resultType}> {
${validation}${call.length <= 140 ? call : `    return this.${transport}(\n      ${callArgs.join(",\n      ")},\n    );`}
  }`;
}

/** Приводит первую букву имени OpenAPI к стилю JavaScript. */
function lowerFirst(name) {
  return name.slice(0, 1).toLowerCase() + name.slice(1);
}
