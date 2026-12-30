/**
 * Unit Tests for CyberGuard India Bilingual Voice Assistant
 * Run with: node tests/voice-assistant.test.js
 */
const assert = require("assert");
const { selectVoiceForLang, matchAnswer } = require("../js/voice-assistant.js");

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log("PASS:", name);
}

const voicesWithKannada = [
  { name: "Google US English", lang: "en-US" },
  { name: "Microsoft Ravi - English (India)", lang: "en-IN" },
  { name: "Google ಕನ್ನಡ", lang: "kn-IN" }
];

const voicesWithoutKannada = [
  { name: "Google US English", lang: "en-US" },
  { name: "Microsoft Ravi - English (India)", lang: "en-IN" }
];

test("Selects kn-IN voice when Kannada voice is available", function () {
  const v = selectVoiceForLang(voicesWithKannada, "kn");
  assert.ok(v);
  assert.strictEqual(v.lang, "kn-IN");
});

test("Returns null (never English voice) when Kannada voice is unavailable", function () {
  const v = selectVoiceForLang(voicesWithoutKannada, "kn");
  assert.strictEqual(v, null);
});

test("Prefers en-IN voice for English mode", function () {
  const v = selectVoiceForLang(voicesWithKannada, "en");
  assert.ok(v);
  assert.strictEqual(v.lang, "en-IN");
});

test("Returns English answer for English OTP question", function () {
  const res = matchAnswer("What is an OTP?", null, "en");
  assert.ok(res.text.includes("One-Time Password"));
});

test("Returns Kannada Unicode answer for Kannada OTP question", function () {
  const res = matchAnswer("OTP ಎಂದರೇನು?", null, "kn");
  assert.ok(/[\u0C80-\u0CFF]/.test(res.text));
});

test("Returns Kannada answer for online threat question", function () {
  const res = matchAnswer("ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಯಾರಾದರೂ ಬೆದರಿಕೆ ಹಾಕಿದರೆ ಏನು ಮಾಡಬೇಕು?", "threat", "kn");
  assert.ok(/[\u0C80-\u0CFF]/.test(res.text));
  assert.ok(res.text.includes("1930"));
});

console.log(`\nAll ${passed} voice assistant tests passed!`);
