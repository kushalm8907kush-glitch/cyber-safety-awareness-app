/**
 * CyberGuard India - Vercel Serverless Function: /api/analyze-scam
 * Uses genuine AI API (Gemini or OpenAI) when server-side env keys are configured,
 * and transparently falls back to the rule-based engine when AI credentials are absent.
 * Never exposes API keys to the frontend and never mislabels rule-based results as AI.
 */

const { validateMessage, analyzeMessage, MAX_INPUT_LENGTH } = require("../js/scam-engine.js");

function buildAiPrompt(message, lang) {
  const targetLanguage = lang === "kn" ? "Kannada (ಕನ್ನಡ)" : "English";
  return [
    "You are an educational cybersecurity assistant for Indian citizens (including senior citizens and children).",
    "Analyze the following suspicious message for fraud patterns such as: OTP scams, Bank impersonation, Fake KYC updates, Lottery scams, Job offer scams, UPI payment scams, Phishing attempts, or Digital arrest threats.",
    "Never instruct the user to open suspicious URLs. Do not claim 100% accuracy.",
    `Respond ONLY with valid JSON (no markdown fences) with these exact keys:`,
    `- "riskLevel": one of "LOW RISK", "MEDIUM RISK", or "HIGH RISK"`,
    `- "categories": array of objects with "en" and "kn" labels (e.g. {"en":"OTP Scam","kn":"OTP ವಂಚನೆ"})`,
    `- "suspiciousPhrases": array of exact suspicious words/phrases/links found in the message`,
    `- "explanation": clear explanation in ${targetLanguage}`,
    `- "recommendedActions": array of 3 clear safety action strings in ${targetLanguage}`,
    "",
    "Message to analyze:",
    JSON.stringify(message)
  ].join("\n");
}

function normalizeAiJson(parsed, fallbackResult) {
  const allowedLevels = ["LOW RISK", "MEDIUM RISK", "HIGH RISK"];
  const riskLevel = allowedLevels.includes(parsed.riskLevel) ? parsed.riskLevel : fallbackResult.riskLevel;
  return {
    analysisMethod: "ai",
    riskLevel: riskLevel,
    score: riskLevel === "HIGH RISK" ? 85 : riskLevel === "MEDIUM RISK" ? 50 : 15,
    categories: Array.isArray(parsed.categories) ? parsed.categories.slice(0, 6) : fallbackResult.categories,
    suspiciousPhrases: Array.isArray(parsed.suspiciousPhrases)
      ? parsed.suspiciousPhrases.map(String).slice(0, 12)
      : fallbackResult.suspiciousPhrases,
    explanation: typeof parsed.explanation === "string" && parsed.explanation.trim()
      ? parsed.explanation.trim()
      : fallbackResult.explanation,
    recommendedActions: Array.isArray(parsed.recommendedActions) && parsed.recommendedActions.length > 0
      ? parsed.recommendedActions.map(String).slice(0, 5)
      : fallbackResult.recommendedActions
  };
}

async function callGemini(apiKey, message, lang, fallbackResult) {
  const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(apiKey);
  const resp = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: buildAiPrompt(message, lang) }] }],
      generationConfig: { temperature: 0.2, responseMimeType: "application/json" }
    })
  });
  if (!resp.ok) throw new Error("Gemini API error: " + resp.status);
  const data = await resp.json();
  const rawText = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0]
    ? data.candidates[0].content.parts[0].text
    : "";
  const parsed = JSON.parse(rawText);
  return normalizeAiJson(parsed, fallbackResult);
}

async function callOpenAI(apiKey, message, lang, fallbackResult) {
  const resp = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + apiKey
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: buildAiPrompt(message, lang) }]
    })
  });
  if (!resp.ok) throw new Error("OpenAI API error: " + resp.status);
  const data = await resp.json();
  const rawText = data && data.choices && data.choices[0] && data.choices[0].message
    ? data.choices[0].message.content
    : "";
  const parsed = JSON.parse(rawText);
  return normalizeAiJson(parsed, fallbackResult);
}

module.exports = async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (e) {
      return res.status(400).json({ error: "Invalid JSON payload." });
    }
  }

  const rawMessage = body && typeof body.message === "string" ? body.message : "";
  const lang = body && body.lang === "kn" ? "kn" : "en";

  const validation = validateMessage(rawMessage);
  if (!validation.valid) {
    const msg = validation.error === "too_long"
      ? `Message exceeds maximum length of ${MAX_INPUT_LENGTH} characters.`
      : "Please enter a non-empty message to analyze.";
    return res.status(400).json({ error: msg });
  }

  const ruleResult = analyzeMessage(validation.message, lang);

  const geminiKey = process.env.GEMINI_API_KEY;
  const openAiKey = process.env.OPENAI_API_KEY;

  if (geminiKey) {
    try {
      const aiResult = await callGemini(geminiKey, validation.message, lang, ruleResult);
      return res.status(200).json(aiResult);
    } catch (err) {
      // Transparently fall back to rule-based result if AI call fails
      return res.status(200).json(ruleResult);
    }
  }

  if (openAiKey) {
    try {
      const aiResult = await callOpenAI(openAiKey, validation.message, lang, ruleResult);
      return res.status(200).json(aiResult);
    } catch (err) {
      return res.status(200).json(ruleResult);
    }
  }

  // No AI key configured: return transparent rule-based analysis
  return res.status(200).json(ruleResult);
};
