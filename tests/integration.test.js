/**
 * Live HTTP + API Integration Test for CyberGuard India 2.0
 */
const http = require("http");
const fs = require("fs");
const path = require("path");
const assert = require("assert");
const apiHandler = require("../api/analyze-scam.js");

const root = path.resolve(__dirname, "..");

const server = http.createServer((req, res) => {
  if (req.url === "/api/analyze-scam") {
    let raw = "";
    req.on("data", (c) => { raw += c; });
    req.on("end", async () => {
      const mockRes = {
        statusCode: 200,
        headers: {},
        setHeader(k, v) { this.headers[k] = v; },
        status(code) { this.statusCode = code; return this; },
        json(obj) {
          res.writeHead(this.statusCode, { "Content-Type": "application/json; charset=utf-8" });
          res.end(JSON.stringify(obj));
        }
      };
      await apiHandler({ method: req.method, body: raw }, mockRes);
    });
    return;
  }

  const rel = req.url === "/" ? "index.html" : req.url.replace(/^\//, "");
  const filePath = path.join(root, rel);
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  res.writeHead(200);
  res.end(fs.readFileSync(filePath));
});

server.listen(0, "127.0.0.1", async () => {
  const port = server.address().port;
  const base = `http://127.0.0.1:${port}`;
  try {
    const pages = [
      "/", "/pages/scams.html", "/pages/payment-safety.html", "/pages/social-media.html",
      "/pages/safety-tips.html", "/pages/quiz.html", "/pages/report.html",
      "/pages/senior-mode.html", "/pages/kids-zone.html", "/pages/scam-detector.html",
      "/pages/fraud-simulator.html", "/pages/emergency-assistant.html",
      "/pages/family-circle.html", "/pages/impact-dashboard.html"
    ];
    for (const p of pages) {
      const r = await fetch(base + p);
      assert.strictEqual(r.status, 200, `Expected 200 for ${p}`);
    }
    console.log(`PASS: All ${pages.length} HTML routes returned HTTP 200`);

    const rPost = await fetch(base + "/api/analyze-scam", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "Your SBI KYC expired! Share OTP at http://sbi-help[.]in", lang: "kn" })
    });
    assert.strictEqual(rPost.status, 200);
    const j = await rPost.json();
    assert.strictEqual(j.riskLevel, "HIGH RISK");
    assert.strictEqual(j.analysisMethod, "rule-based");
    assert.ok(/[\u0C80-\u0CFF]/.test(j.explanation));
    console.log("PASS: Live HTTP POST /api/analyze-scam (Kannada HIGH RISK)");

    const rGenuine = await fetch(base + "/api/analyze-scam", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "Hi, reached home safely. Dinner is ready.", lang: "en" })
    });
    assert.strictEqual(rGenuine.status, 200);
    const jg = await rGenuine.json();
    assert.strictEqual(jg.riskLevel, "LOW RISK");
    console.log("PASS: Live HTTP POST /api/analyze-scam (English LOW RISK)");

    const rBad = await fetch(base + "/api/analyze-scam", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "   ", lang: "en" })
    });
    assert.strictEqual(rBad.status, 400);
    console.log("PASS: Live HTTP POST /api/analyze-scam rejects empty input with 400");
  } finally {
    server.close();
  }
});
