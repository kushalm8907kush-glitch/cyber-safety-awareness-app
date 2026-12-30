/**
 * CyberGuard India - Vercel Serverless Function: /api/tts-kannada
 * Server-side Kannada (kn-IN) Text-to-Speech fallback using Google Cloud Text-to-Speech.
 * Keeps GOOGLE_CLOUD_TTS_API_KEY strictly on the server.
 */

const MAX_TTS_LENGTH = 1500;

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

  const rawText = body && typeof body.text === "string" ? body.text.trim() : "";
  if (!rawText) {
    return res.status(400).json({ error: "Text is required for Kannada speech synthesis." });
  }

  const text = rawText.slice(0, MAX_TTS_LENGTH);
  const apiKey = process.env.GOOGLE_CLOUD_TTS_API_KEY;

  if (!apiKey) {
    return res.status(503).json({
      setupRequired: true,
      error: "Kannada cloud TTS is not configured on the server (missing GOOGLE_CLOUD_TTS_API_KEY)."
    });
  }

  const endpoint = "https://texttospeech.googleapis.com/v1/text:synthesize?key=" + encodeURIComponent(apiKey);

  try {
    const resp = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        input: { text: text },
        voice: {
          languageCode: "kn-IN",
          name: "kn-IN-Standard-A"
        },
        audioConfig: {
          audioEncoding: "MP3",
          speakingRate: 0.95
        }
      })
    });

    if (!resp.ok) {
      return res.status(502).json({
        error: "Cloud TTS provider returned status " + resp.status
      });
    }

    const data = await resp.json();
    if (!data || !data.audioContent) {
      return res.status(502).json({
        error: "Cloud TTS provider did not return audio content."
      });
    }

    return res.status(200).json({
      audioContent: data.audioContent,
      mimeType: "audio/mpeg",
      languageCode: "kn-IN"
    });
  } catch (err) {
    return res.status(502).json({
      error: "Failed to connect to Kannada cloud TTS service."
    });
  }
};
