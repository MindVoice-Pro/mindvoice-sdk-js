import sdk = require("@mindvoice-pro/sdk");

const client = new sdk.MindVoiceClient("ws-sk-test");
const recording: Promise<sdk.Models["RecordingItemResponse"]> = client.getRecording("ws-1", "rec-1");
