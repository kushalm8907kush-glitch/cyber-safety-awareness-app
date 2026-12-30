/**
 * Unit Tests for /api/tts-kannada Serverless Endpoint
 * Run with: node tests/tts-kannada.test.js
 */
const assert = require("assert");
const ttsHandler = require("../api/tts-kannada.js");

function createMockRes() {
  return {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(k, v) { this.headers[k] = v; },
    status(code) { this.statusCode = code; return this; },
    json(obj) { this.body = obj; return this; }
  };
}

async function runTests() {
  let passed = 0;

  // 1. Reject GET
  const resGet = createMockRes();
  await ttsHandler({ method: "GET" }, resGet);
  assert.strictEqual(resGet.statusCode, 405);
  console.log("PASS: /api/tts-kannada rejects GET with 405");
  passed += 1;

  // 2. Reject empty text
  const resEmpty = createMockRes();
  await ttsHandler({ method: "POST", body: { text: "   " } }, resEmpty);
  assert.strictEqual(resEmpty.statusCode, 400);
  console.log("PASS: /api/tts-kannada rejects empty text with 400");
  passed += 1;

  // 3. Missing credentials -> 503 with setupRequired: true
  const prevKey = process.env.GOOGLE_CLOUD_TTS_API_KEY;
  delete process.env.GOOGLE_CLOUD_TTS_API_KEY;
  const resNoKey = createMockRes();
  await ttsHandler({ method: "POST", body: { text: "ನಮಸ್ಕಾರ" } }, resNoKey);
  assert.strictEqual(resNoKey.statusCode, 503);
  assert.strictEqual(resNoKey.body.setupRequired, true);
  console.log("PASS: /api/tts-kannada returns 503 setupRequired when API key is missing");
  passed += 1;

  // 4. Mocked Google Cloud TTS success -> 200 with MP3 base64 & kn-IN
  const originalFetch = global.fetch;
  process.env.GOOGLE_CLOUD_TTS_API_KEY = "test-key-not-real";
  let capturedBody = null;
  global.fetch = async (url, opts) => {
    capturedBody = JSON.parse(opts.body);
    return {
      ok: true,
      json: async () => ({ audioContent: "SUQzBAAAAAA=" })
    };
  };

  const resOk = createMockRes();
  await ttsHandler({ method: "POST", body: { text: "OTP ಯಾರಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ." } }, resOk);
  assert.strictEqual(resOk.statusCode, 200);
  assert.strictEqual(resOk.body.audioContent, "SUQzBAAAAAA=");
  assert.strictEqual(resOk.body.mimeType, "audio/mpeg");
  assert.strictEqual(resOk.body.languageCode, "kn-IN");
  assert.strictEqual(capturedBody.voice.languageCode, "kn-IN");
  console.log("PASS: /api/tts-kannada synthesizes kn-IN MP3 audio when configured");
  passed += 1;

  // 5. Upstream API error -> 502
  global.fetch = async () => ({ ok: false, status: 403 });
  const resErr = createMockRes();
  await ttsHandler({ method: "POST", body: { text: "ನಮಸ್ಕಾರ" } }, resErr);
  assert.strictEqual(resErr.statusCode, 502);
  console.log("PASS: /api/tts-kannada handles upstream cloud TTS errors with 502");
  passed += 1;

  global.fetch = originalFetch;
  if (prevKey !== undefined) process.env.GOOGLE_CLOUD_TTS_API_KEY = prevKey;
  else delete process.env.GOOGLE_CLOUD_TTS_API_KEY;

  console.log(`\nAll ${passed} Kannada TTS tests passed!`);
}

runTests();
