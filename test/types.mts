import { MindVoiceClient, type FileResponse, type Models, type operations } from "@mindvoice-pro/sdk";

const client = new MindVoiceClient("ws-sk-test");
const workspaces: Promise<Models["WorkspaceList"]> = client.listWorkspaces();
const upload: Promise<Models["RecordingItemResponse"]> = client.uploadRecording("ws-1", {
  file: new Blob(["audio"], { type: "audio/wav" }),
  filename: "recording.wav",
  description: "Звонок по заявке клиента",
  checkDuplicates: false,
  metadata: { nested: [null, false, { text: "" }] },
});
const query: NonNullable<operations["listRecordings"]["parameters"]["query"]> = {
  recorded_from: "2026-09-30",
  status: ["completed"],
  only_without_transcription: false,
};
client.listRecordings("ws-1", { query });
const download: Promise<FileResponse> = client.downloadRecording("ws-1", "rec-1", { headers: { Range: "bytes=0-99" } });
client.getAnalysisCriterionTemplateVersion("ws-1", "template-id", 1);
const answer: Models["AnswerValue"] = { boolean_value: false };
const textAnswer: Models["AnswerValue"] = { text_value: "" };
const analysisQuestion: Models["AnalysisQuestionInput"] = { title: "Тема", type: "text", prompt: "Определи тему", enabled: false };
const imported: Promise<Models["RecordingItemResponse"]> = client.importRecording("ws-1", {
  file: { url: "https://example.test/recording.wav" },
  description: "Звонок по заявке клиента",
});
// @ts-expect-error В ответе допускается только одно значение критерия.
const invalidAnswer: Models["AnswerValue"] = { boolean_value: false, text_value: "" };
// @ts-expect-error Для экспорта доступны форматы из OpenAPI.
client.exportTranscript("ws-1", "trn-1", "pdf");
// @ts-expect-error Поля query используют исходные имена из HTTP-контракта.
client.listRecordings("ws-1", { query: { recordedFrom: "2026-09-30" } });
// @ts-expect-error Дата границы фильтра должна передаваться строкой.
client.listRecordings("ws-1", { query: { recorded_from: new Date() } });
// @ts-expect-error Для импорта нужен объект с данными об источнике.
client.importRecording("ws-1", {});
