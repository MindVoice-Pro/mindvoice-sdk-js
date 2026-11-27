// Сгенерировано из опубликованной OpenAPI-спецификации. Обновляйте через npm run generate.
import type { operations } from "./schema.gen.js";
import { Transport } from "./transport.js";
import type { FileResponse, RequestOptions } from "./transport.js";
import { recordingMultipart } from "./upload.js";
import type { UploadRecordingInput } from "./upload.js";

type Operation = keyof operations;
type Query<K extends Operation> = NonNullable<operations[K]["parameters"]["query"]>;
type Header<K extends Operation> = NonNullable<operations[K]["parameters"]["header"]>;
type JsonBody<K extends Operation> = NonNullable<operations[K]["requestBody"]> extends
  { content: { "application/json": infer T } } ? T : never;
type SuccessStatus<K> = K extends number ? `${K}` extends `2${string}` ? K : never : never;
type JsonContent<R> = R extends { content: { "application/json": infer T } } ? T : never;
type JsonResult<K extends Operation> = JsonContent<operations[K]["responses"][SuccessStatus<keyof operations[K]["responses"]>]>;

/** Форматы экспорта текста расшифровки, опубликованные в API. */
export const TRANSCRIPT_FORMATS = Object.freeze(["srt","vtt","txt","txt_timestamps"] as const);
export type TranscriptFormat = typeof TRANSCRIPT_FORMATS[number];

/** Клиент публичного API MindVoice с авторизацией по ключу Workspace. */
export class MindVoiceClient extends Transport {
  /** Возвращает пространства, доступные ключу Workspace. */
  async listWorkspaces(
    options?: RequestOptions,
  ): Promise<JsonResult<"listWorkspaces">> {
    return this.json("GET", "/v1/workspaces", {}, options);
  }

  /** Возвращает общие сведения о пространстве. */
  async getWorkspaceOverview(
    workspaceId: operations["getWorkspaceOverview"]["parameters"]["path"]["workspace_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"getWorkspaceOverview">> {
    return this.json("GET", "/v1/workspaces/{workspace_id}/overview", { workspace_id: workspaceId }, options);
  }

  /** Возвращает страницу аудиозаписей. */
  async listRecordings(
    workspaceId: operations["listRecordings"]["parameters"]["path"]["workspace_id"],
    options?: RequestOptions & { query?: Query<"listRecordings"> },
  ): Promise<JsonResult<"listRecordings">> {
    return this.json("GET", "/v1/workspaces/{workspace_id}/recordings", { workspace_id: workspaceId }, options);
  }

  /** Загружает аудиофайл в пространство. */
  async uploadRecording(
    workspaceId: operations["uploadRecording"]["parameters"]["path"]["workspace_id"],
    input: UploadRecordingInput,
    options?: RequestOptions,
  ): Promise<JsonResult<"uploadRecording">> {
    return this.json("POST", "/v1/workspaces/{workspace_id}/recordings", { workspace_id: workspaceId }, options, recordingMultipart(input));
  }

  /** Ставит импорт аудиозаписи по внешней ссылке в очередь. */
  async importRecording(
    workspaceId: operations["importRecording"]["parameters"]["path"]["workspace_id"],
    input: JsonBody<"importRecording">,
    options?: RequestOptions,
  ): Promise<JsonResult<"importRecording">> {
    return this.json("POST", "/v1/workspaces/{workspace_id}/recordings/import", { workspace_id: workspaceId }, options, { json: input });
  }

  /** Ставит повторную попытку импорта аудиозаписи в очередь. */
  async retryRecordingImport(
    workspaceId: operations["retryRecordingImport"]["parameters"]["path"]["workspace_id"],
    recordingId: operations["retryRecordingImport"]["parameters"]["path"]["recording_id"],
    input: JsonBody<"retryRecordingImport">,
    options?: RequestOptions,
  ): Promise<JsonResult<"retryRecordingImport">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/recordings/{recording_id}/import/retry",
      { workspace_id: workspaceId, recording_id: recordingId },
      options,
      { json: input },
    );
  }

  /** Возвращает аудиозапись по идентификатору. */
  async getRecording(
    workspaceId: operations["getRecording"]["parameters"]["path"]["workspace_id"],
    recordingId: operations["getRecording"]["parameters"]["path"]["recording_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"getRecording">> {
    return this.json(
      "GET",
      "/v1/workspaces/{workspace_id}/recordings/{recording_id}",
      { workspace_id: workspaceId, recording_id: recordingId },
      options,
    );
  }

  /** Изменяет пользовательские поля аудиозаписи по маске. */
  async updateRecording(
    workspaceId: operations["updateRecording"]["parameters"]["path"]["workspace_id"],
    recordingId: operations["updateRecording"]["parameters"]["path"]["recording_id"],
    input: JsonBody<"updateRecording">,
    options?: RequestOptions,
  ): Promise<JsonResult<"updateRecording">> {
    return this.json(
      "PATCH",
      "/v1/workspaces/{workspace_id}/recordings/{recording_id}",
      { workspace_id: workspaceId, recording_id: recordingId },
      options,
      { json: input },
    );
  }

  /** Удаляет аудиозапись. */
  async deleteRecording(
    workspaceId: operations["deleteRecording"]["parameters"]["path"]["workspace_id"],
    recordingId: operations["deleteRecording"]["parameters"]["path"]["recording_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"deleteRecording">> {
    return this.json(
      "DELETE",
      "/v1/workspaces/{workspace_id}/recordings/{recording_id}",
      { workspace_id: workspaceId, recording_id: recordingId },
      options,
    );
  }

  /** Аннулирует аудиозапись. */
  async annulRecording(
    workspaceId: operations["annulRecording"]["parameters"]["path"]["workspace_id"],
    recordingId: operations["annulRecording"]["parameters"]["path"]["recording_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"annulRecording">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/recordings/{recording_id}/annul",
      { workspace_id: workspaceId, recording_id: recordingId },
      options,
    );
  }

  /** Возвращает поток исходного аудио. */
  async downloadRecording(
    workspaceId: operations["downloadRecording"]["parameters"]["path"]["workspace_id"],
    recordingId: operations["downloadRecording"]["parameters"]["path"]["recording_id"],
    options?: RequestOptions & { headers?: Header<"downloadRecording"> },
  ): Promise<FileResponse> {
    return this.file(
      "GET",
      "/v1/workspaces/{workspace_id}/recordings/{recording_id}/download",
      { workspace_id: workspaceId, recording_id: recordingId },
      options,
    );
  }

  /** Ставит повторный технический анализ аудиофайла в очередь. */
  async retryRecordingAudioAnalysis(
    workspaceId: operations["retryRecordingAudioAnalysis"]["parameters"]["path"]["workspace_id"],
    recordingId: operations["retryRecordingAudioAnalysis"]["parameters"]["path"]["recording_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"retryRecordingAudioAnalysis">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/recordings/{recording_id}/audio-analysis/retry",
      { workspace_id: workspaceId, recording_id: recordingId },
      options,
    );
  }

  /** Возвращает страницу сценариев транскрибации. */
  async listTranscriptionScenarios(
    workspaceId: operations["listTranscriptionScenarios"]["parameters"]["path"]["workspace_id"],
    options?: RequestOptions & { query?: Query<"listTranscriptionScenarios"> },
  ): Promise<JsonResult<"listTranscriptionScenarios">> {
    return this.json("GET", "/v1/workspaces/{workspace_id}/transcription-scenarios", { workspace_id: workspaceId }, options);
  }

  /** Возвращает сценарий транскрибации. */
  async getTranscriptionScenario(
    workspaceId: operations["getTranscriptionScenario"]["parameters"]["path"]["workspace_id"],
    scenarioId: operations["getTranscriptionScenario"]["parameters"]["path"]["scenario_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"getTranscriptionScenario">> {
    return this.json(
      "GET",
      "/v1/workspaces/{workspace_id}/transcription-scenarios/{scenario_id}",
      { workspace_id: workspaceId, scenario_id: scenarioId },
      options,
    );
  }

  /** Устанавливает состояние активности сценария транскрибации. */
  async setTranscriptionScenarioActive(
    workspaceId: operations["setTranscriptionScenarioActive"]["parameters"]["path"]["workspace_id"],
    scenarioId: operations["setTranscriptionScenarioActive"]["parameters"]["path"]["scenario_id"],
    input: JsonBody<"setTranscriptionScenarioActive">,
    options?: RequestOptions,
  ): Promise<JsonResult<"setTranscriptionScenarioActive">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/transcription-scenarios/{scenario_id}/activation",
      { workspace_id: workspaceId, scenario_id: scenarioId },
      options,
      { json: input },
    );
  }

  /** Возвращает страницу запусков сценария транскрибации. */
  async listTranscriptionScenarioExecutions(
    workspaceId: operations["listTranscriptionScenarioExecutions"]["parameters"]["path"]["workspace_id"],
    scenarioId: operations["listTranscriptionScenarioExecutions"]["parameters"]["path"]["scenario_id"],
    options?: RequestOptions & { query?: Query<"listTranscriptionScenarioExecutions"> },
  ): Promise<JsonResult<"listTranscriptionScenarioExecutions">> {
    return this.json(
      "GET",
      "/v1/workspaces/{workspace_id}/transcription-scenarios/{scenario_id}/executions",
      { workspace_id: workspaceId, scenario_id: scenarioId },
      options,
    );
  }

  /** Запускает обработку записей по сценарию транскрибации. */
  async startTranscriptionScenarioExecution(
    workspaceId: operations["startTranscriptionScenarioExecution"]["parameters"]["path"]["workspace_id"],
    scenarioId: operations["startTranscriptionScenarioExecution"]["parameters"]["path"]["scenario_id"],
    input: JsonBody<"startTranscriptionScenarioExecution">,
    options?: RequestOptions,
  ): Promise<JsonResult<"startTranscriptionScenarioExecution">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/transcription-scenarios/{scenario_id}/executions",
      { workspace_id: workspaceId, scenario_id: scenarioId },
      options,
      { json: input },
    );
  }

  /** Запускает транскрибацию аудиозаписи. */
  async startTranscriptionRun(
    workspaceId: operations["startTranscriptionRun"]["parameters"]["path"]["workspace_id"],
    recordingId: operations["startTranscriptionRun"]["parameters"]["path"]["recording_id"],
    input: JsonBody<"startTranscriptionRun">,
    options?: RequestOptions,
  ): Promise<JsonResult<"startTranscriptionRun">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/recordings/{recording_id}/transcription-runs",
      { workspace_id: workspaceId, recording_id: recordingId },
      options,
      { json: input },
    );
  }

  /** Возвращает страницу запусков транскрибации. */
  async listTranscriptionRuns(
    workspaceId: operations["listTranscriptionRuns"]["parameters"]["path"]["workspace_id"],
    options?: RequestOptions & { query?: Query<"listTranscriptionRuns"> },
  ): Promise<JsonResult<"listTranscriptionRuns">> {
    return this.json("GET", "/v1/workspaces/{workspace_id}/transcription-runs", { workspace_id: workspaceId }, options);
  }

  /** Возвращает запуск транскрибации по идентификатору. */
  async getTranscriptionRun(
    workspaceId: operations["getTranscriptionRun"]["parameters"]["path"]["workspace_id"],
    runId: operations["getTranscriptionRun"]["parameters"]["path"]["run_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"getTranscriptionRun">> {
    return this.json(
      "GET",
      "/v1/workspaces/{workspace_id}/transcription-runs/{run_id}",
      { workspace_id: workspaceId, run_id: runId },
      options,
    );
  }

  /** Возвращает текст расшифровки аудиозаписи. */
  async getRecordingTranscript(
    workspaceId: operations["getRecordingTranscript"]["parameters"]["path"]["workspace_id"],
    recordingId: operations["getRecordingTranscript"]["parameters"]["path"]["recording_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"getRecordingTranscript">> {
    return this.json(
      "GET",
      "/v1/workspaces/{workspace_id}/recordings/{recording_id}/transcript",
      { workspace_id: workspaceId, recording_id: recordingId },
      options,
    );
  }

  /** Возвращает текст расшифровки указанного запуска. */
  async getTranscript(
    workspaceId: operations["getTranscript"]["parameters"]["path"]["workspace_id"],
    runId: operations["getTranscript"]["parameters"]["path"]["run_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"getTranscript">> {
    return this.json(
      "GET",
      "/v1/workspaces/{workspace_id}/transcription-runs/{run_id}/transcript",
      { workspace_id: workspaceId, run_id: runId },
      options,
    );
  }

  /** Возвращает поток файла с текстом расшифровки. */
  async exportTranscript(
    workspaceId: operations["exportTranscript"]["parameters"]["path"]["workspace_id"],
    runId: operations["exportTranscript"]["parameters"]["path"]["run_id"],
    format: TranscriptFormat,
    options?: RequestOptions,
  ): Promise<FileResponse> {
    if (!TRANSCRIPT_FORMATS.includes(format)) {
      throw new TypeError(`mindvoice: укажите формат экспорта: ${TRANSCRIPT_FORMATS.join(", ")}`);
    }
    return this.file(
      "GET",
      "/v1/workspaces/{workspace_id}/transcription-runs/{run_id}/transcript/export",
      { workspace_id: workspaceId, run_id: runId },
      { ...options, query: { format } },
    );
  }

  /** Создаёт повторную попытку транскрибации. */
  async retryTranscriptionRun(
    workspaceId: operations["retryTranscriptionRun"]["parameters"]["path"]["workspace_id"],
    runId: operations["retryTranscriptionRun"]["parameters"]["path"]["run_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"retryTranscriptionRun">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/transcription-runs/{run_id}/retry",
      { workspace_id: workspaceId, run_id: runId },
      options,
    );
  }

  /** Отменяет запуск транскрибации. */
  async cancelTranscriptionRun(
    workspaceId: operations["cancelTranscriptionRun"]["parameters"]["path"]["workspace_id"],
    runId: operations["cancelTranscriptionRun"]["parameters"]["path"]["run_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"cancelTranscriptionRun">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/transcription-runs/{run_id}/cancel",
      { workspace_id: workspaceId, run_id: runId },
      options,
    );
  }

  /** Аннулирует запуск транскрибации. */
  async annulTranscriptionRun(
    workspaceId: operations["annulTranscriptionRun"]["parameters"]["path"]["workspace_id"],
    runId: operations["annulTranscriptionRun"]["parameters"]["path"]["run_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"annulTranscriptionRun">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/transcription-runs/{run_id}/annul",
      { workspace_id: workspaceId, run_id: runId },
      options,
    );
  }

  /** Ищет критерии анализа в пространстве. */
  async searchAnalysisCriteria(
    workspaceId: operations["searchAnalysisCriteria"]["parameters"]["path"]["workspace_id"],
    options?: RequestOptions & { query?: Query<"searchAnalysisCriteria"> },
  ): Promise<JsonResult<"searchAnalysisCriteria">> {
    return this.json("GET", "/v1/workspaces/{workspace_id}/analysis-criteria", { workspace_id: workspaceId }, options);
  }

  /** Возвращает страницу сценариев анализа. */
  async listAnalysisScenarios(
    workspaceId: operations["listAnalysisScenarios"]["parameters"]["path"]["workspace_id"],
    options?: RequestOptions & { query?: Query<"listAnalysisScenarios"> },
  ): Promise<JsonResult<"listAnalysisScenarios">> {
    return this.json("GET", "/v1/workspaces/{workspace_id}/analysis-scenarios", { workspace_id: workspaceId }, options);
  }

  /** Возвращает сценарий анализа. */
  async getAnalysisScenario(
    workspaceId: operations["getAnalysisScenario"]["parameters"]["path"]["workspace_id"],
    scenarioId: operations["getAnalysisScenario"]["parameters"]["path"]["scenario_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"getAnalysisScenario">> {
    return this.json(
      "GET",
      "/v1/workspaces/{workspace_id}/analysis-scenarios/{scenario_id}",
      { workspace_id: workspaceId, scenario_id: scenarioId },
      options,
    );
  }

  /** Устанавливает состояние активности сценария анализа. */
  async setAnalysisScenarioActive(
    workspaceId: operations["setAnalysisScenarioActive"]["parameters"]["path"]["workspace_id"],
    scenarioId: operations["setAnalysisScenarioActive"]["parameters"]["path"]["scenario_id"],
    input: JsonBody<"setAnalysisScenarioActive">,
    options?: RequestOptions,
  ): Promise<JsonResult<"setAnalysisScenarioActive">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/analysis-scenarios/{scenario_id}/activation",
      { workspace_id: workspaceId, scenario_id: scenarioId },
      options,
      { json: input },
    );
  }

  /** Возвращает страницу запусков сценария анализа. */
  async listAnalysisScenarioExecutions(
    workspaceId: operations["listAnalysisScenarioExecutions"]["parameters"]["path"]["workspace_id"],
    scenarioId: operations["listAnalysisScenarioExecutions"]["parameters"]["path"]["scenario_id"],
    options?: RequestOptions & { query?: Query<"listAnalysisScenarioExecutions"> },
  ): Promise<JsonResult<"listAnalysisScenarioExecutions">> {
    return this.json(
      "GET",
      "/v1/workspaces/{workspace_id}/analysis-scenarios/{scenario_id}/executions",
      { workspace_id: workspaceId, scenario_id: scenarioId },
      options,
    );
  }

  /** Запускает обработку записей по сценарию анализа. */
  async startAnalysisScenarioExecution(
    workspaceId: operations["startAnalysisScenarioExecution"]["parameters"]["path"]["workspace_id"],
    scenarioId: operations["startAnalysisScenarioExecution"]["parameters"]["path"]["scenario_id"],
    input: JsonBody<"startAnalysisScenarioExecution">,
    options?: RequestOptions,
  ): Promise<JsonResult<"startAnalysisScenarioExecution">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/analysis-scenarios/{scenario_id}/executions",
      { workspace_id: workspaceId, scenario_id: scenarioId },
      options,
      { json: input },
    );
  }

  /** Запускает анализ аудиозаписи. */
  async startAnalysisRun(
    workspaceId: operations["startAnalysisRun"]["parameters"]["path"]["workspace_id"],
    recordingId: operations["startAnalysisRun"]["parameters"]["path"]["recording_id"],
    input: JsonBody<"startAnalysisRun">,
    options?: RequestOptions,
  ): Promise<JsonResult<"startAnalysisRun">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/recordings/{recording_id}/analysis-runs",
      { workspace_id: workspaceId, recording_id: recordingId },
      options,
      { json: input },
    );
  }

  /** Возвращает страницу запусков анализа. */
  async listAnalysisRuns(
    workspaceId: operations["listAnalysisRuns"]["parameters"]["path"]["workspace_id"],
    options?: RequestOptions & { query?: Query<"listAnalysisRuns"> },
  ): Promise<JsonResult<"listAnalysisRuns">> {
    return this.json("GET", "/v1/workspaces/{workspace_id}/analysis-runs", { workspace_id: workspaceId }, options);
  }

  /** Возвращает подробности запуска анализа. */
  async getAnalysisRun(
    workspaceId: operations["getAnalysisRun"]["parameters"]["path"]["workspace_id"],
    runId: operations["getAnalysisRun"]["parameters"]["path"]["run_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"getAnalysisRun">> {
    return this.json("GET", "/v1/workspaces/{workspace_id}/analysis-runs/{run_id}", { workspace_id: workspaceId, run_id: runId }, options);
  }

  /** Возвращает результат анализа по идентификатору результата. */
  async getAnalysisResult(
    workspaceId: operations["getAnalysisResult"]["parameters"]["path"]["workspace_id"],
    resultId: operations["getAnalysisResult"]["parameters"]["path"]["result_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"getAnalysisResult">> {
    return this.json(
      "GET",
      "/v1/workspaces/{workspace_id}/analysis-results/{result_id}",
      { workspace_id: workspaceId, result_id: resultId },
      options,
    );
  }

  /** Создаёт повторную попытку анализа. */
  async retryAnalysisRun(
    workspaceId: operations["retryAnalysisRun"]["parameters"]["path"]["workspace_id"],
    runId: operations["retryAnalysisRun"]["parameters"]["path"]["run_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"retryAnalysisRun">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/analysis-runs/{run_id}/retry",
      { workspace_id: workspaceId, run_id: runId },
      options,
    );
  }

  /** Аннулирует запуск анализа. */
  async annulAnalysisRun(
    workspaceId: operations["annulAnalysisRun"]["parameters"]["path"]["workspace_id"],
    runId: operations["annulAnalysisRun"]["parameters"]["path"]["run_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"annulAnalysisRun">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/analysis-runs/{run_id}/annul",
      { workspace_id: workspaceId, run_id: runId },
      options,
    );
  }

  /** Отменяет запуск анализа. */
  async cancelAnalysisRun(
    workspaceId: operations["cancelAnalysisRun"]["parameters"]["path"]["workspace_id"],
    runId: operations["cancelAnalysisRun"]["parameters"]["path"]["run_id"],
    options?: RequestOptions,
  ): Promise<JsonResult<"cancelAnalysisRun">> {
    return this.json(
      "POST",
      "/v1/workspaces/{workspace_id}/analysis-runs/{run_id}/cancel",
      { workspace_id: workspaceId, run_id: runId },
      options,
    );
  }

  /** Возвращает результат указанного запуска для аудиозаписи. */
  async getRecordingAnalysisResult(
    workspaceId: operations["getRecordingAnalysisResult"]["parameters"]["path"]["workspace_id"],
    recordingId: operations["getRecordingAnalysisResult"]["parameters"]["path"]["recording_id"],
    analysisRunId: operations["getRecordingAnalysisResult"]["parameters"]["path"]["analysis_run_id"],
    options?: RequestOptions & { query?: Query<"getRecordingAnalysisResult"> },
  ): Promise<JsonResult<"getRecordingAnalysisResult">> {
    return this.json(
      "GET",
      "/v1/workspaces/{workspace_id}/recordings/{recording_id}/analysis-results/{analysis_run_id}",
      { workspace_id: workspaceId, recording_id: recordingId, analysis_run_id: analysisRunId },
      options,
    );
  }

  /** Возвращает страницу результатов анализа. */
  async listAnalysisResults(
    workspaceId: operations["listAnalysisResults"]["parameters"]["path"]["workspace_id"],
    options?: RequestOptions & { query?: Query<"listAnalysisResults"> },
  ): Promise<JsonResult<"listAnalysisResults">> {
    return this.json("GET", "/v1/workspaces/{workspace_id}/analysis-results", { workspace_id: workspaceId }, options);
  }

  /** Возвращает каталог шаблонов критериев анализа. */
  async listAnalysisCriterionTemplates(
    workspaceId: operations["listAnalysisCriterionTemplates"]["parameters"]["path"]["workspace_id"],
    options?: RequestOptions & { query?: Query<"listAnalysisCriterionTemplates"> },
  ): Promise<JsonResult<"listAnalysisCriterionTemplates">> {
    return this.json("GET", "/v1/workspaces/{workspace_id}/analysis-criterion-templates", { workspace_id: workspaceId }, options);
  }

  /** Возвращает указанную редакцию шаблона критерия анализа. */
  async getAnalysisCriterionTemplateVersion(
    workspaceId: operations["getAnalysisCriterionTemplateVersion"]["parameters"]["path"]["workspace_id"],
    templateId: operations["getAnalysisCriterionTemplateVersion"]["parameters"]["path"]["template_id"],
    version: operations["getAnalysisCriterionTemplateVersion"]["parameters"]["path"]["version"],
    options?: RequestOptions & { query?: Query<"getAnalysisCriterionTemplateVersion"> },
  ): Promise<JsonResult<"getAnalysisCriterionTemplateVersion">> {
    return this.json(
      "GET",
      "/v1/workspaces/{workspace_id}/analysis-criterion-templates/{template_id}/versions/{version}",
      { workspace_id: workspaceId, template_id: templateId, version: version },
      options,
    );
  }
}
