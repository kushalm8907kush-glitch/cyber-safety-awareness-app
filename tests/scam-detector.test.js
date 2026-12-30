/**
 * Automated Test Suite for CyberGuard India Scam Detection Engine & API
 * Run with: node tests/scam-detector.test.js
 */

const assert = require("assert");
const { analyzeMessage, validateMessage, sanitizeInput } = require("../js/scam-engine.js");
const apiHandler = require("../api/analyze-scam.js");

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log("PASS:", name);
}

// 1. Genuine messages -> LOW RISK
test("Genuine bank debit SMS returns LOW RISK", function () {
  const res = analyzeMessage(
    "SBI: Rs. 450.00 debited from A/c **4321 on 30-Dec-26 at Medical Store. Avl Bal: Rs. 12,850.00.",
    "en"
  );
  assert.strictEqual(res.riskLevel, "LOW RISK");
  assert.strictEqual(res.analysisMethod, "rule-based");
});

test("Genuine family WhatsApp message returns LOW RISK", function () {
  const res = analyzeMessage("Hi, I reached home safely. Please have dinner on time.", "en");
  assert.strictEqual(res.riskLevel, "LOW RISK");
  assert.strictEqual(res.categories.length, 0);
});

// 2. All 8 scam categories
test("Detects OTP scam", function () {
  const res = analyzeMessage("Your parcel is stuck. Please share the 6-digit OTP sent to your phone immediately.", "en");
  assert.strictEqual(res.riskLevel, "HIGH RISK");
  assert.ok(res.categories.some((c) => c.id === "otp_scam"));
});

test("Detects Bank impersonation + Fake KYC + Phishing", function () {
  const res = analyzeMessage("SBI Alert: Your YONO account KYC expired! Update PAN immediately at http://sbi-kyc-help[.]in or account will be blocked within 2 hours.", "en");
  assert.strictEqual(res.riskLevel, "HIGH RISK");
  assert.ok(res.categories.some((c) => c.id === "bank_impersonation"));
  assert.ok(res.categories.some((c) => c.id === "fake_kyc"));
  assert.ok(res.categories.some((c) => c.id === "phishing"));
});

test("Detects Digital arrest threat", function () {
  const res = analyzeMessage("This is Mumbai Crime Branch. Your Aadhaar is linked to money laundering. Stay on Skype video call under digital arrest.", "en");
  assert.strictEqual(res.riskLevel, "HIGH RISK");
  assert.ok(res.categories.some((c) => c.id === "digital_arrest"));
});

test("Detects UPI payment scam", function () {
  const res = analyzeMessage("Scan this QR code and enter your UPI PIN to receive ₹5,000 refund.", "en");
  assert.ok(res.riskLevel === "MEDIUM RISK" || res.riskLevel === "HIGH RISK");
  assert.ok(res.categories.some((c) => c.id === "upi_scam"));
});

test("Detects Lottery scam", function () {
  const res = analyzeMessage("Congratulations! You won ₹25,00,000 in KBC lucky draw! Pay ₹2,500 processing fee to claim prize.", "en");
  assert.ok(res.riskLevel === "MEDIUM RISK" || res.riskLevel === "HIGH RISK");
  assert.ok(res.categories.some((c) => c.id === "lottery_scam"));
});

test("Detects Job offer scam", function () {
  const res = analyzeMessage("Work from home internship! Pay ₹999 registration fee to confirm seat.", "en");
  assert.ok(res.riskLevel === "MEDIUM RISK" || res.riskLevel === "HIGH RISK");
  assert.ok(res.categories.some((c) => c.id === "job_scam"));
});

// 3. Kannada output
test("Returns Kannada explanation when lang='kn'", function () {
  const res = analyzeMessage("Share your OTP immediately to avoid block.", "kn");
  assert.ok(/[\u0C80-\u0CFF]/.test(res.explanation), "Expected Kannada Unicode characters");
  assert.ok(res.recommendedActions.length > 0);
});

// 4. Input validation & sanitization
test("Sanitizes control characters and rejects empty input", function () {
  assert.strictEqual(sanitizeInput("hello\u0000world"), "helloworld");
  assert.strictEqual(validateMessage("   ").valid, false);
});

// 5. End-to-end API handler test
async function runApiTests() {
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

  const resGet = createMockRes();
  await apiHandler({ method: "GET" }, resGet);
  assert.strictEqual(resGet.statusCode, 405);
  console.log("PASS: API rejects GET with 405");
  passed += 1;

  const resEmpty = createMockRes();
  await apiHandler({ method: "POST", body: { message: "   ", lang: "en" } }, resEmpty);
  assert.strictEqual(resEmpty.statusCode, 400);
  console.log("PASS: API rejects empty message with 400");
  passed += 1;

  const resScam = createMockRes();
  await apiHandler({
    method: "POST",
    body: { message: "Your KYC expired. Share OTP immediately.", lang: "en" }
  }, resScam);
  assert.strictEqual(resScam.statusCode, 200);
  assert.strictEqual(resScam.body.analysisMethod, "rule-based");
  assert.strictEqual(resScam.body.riskLevel, "HIGH RISK");
  console.log("PASS: API returns transparent rule-based HIGH RISK analysis");
  passed += 1;

  console.log(`\nAll ${passed} tests passed!`);
}

runApiTests();
