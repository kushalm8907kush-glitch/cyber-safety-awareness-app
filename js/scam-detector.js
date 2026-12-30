/**
 * CyberGuard India - AI Scam Detector Frontend Controller
 * Connects to /api/analyze-scam (AI when configured on server, transparent rule-based fallback)
 * and falls back cleanly to local CyberScamEngine when served statically without backend.
 */

(function () {
  "use strict";

  const hasSpeech = "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";

  const sampleMessages = [
    {
      id: "otp",
      enLabel: "OTP Scam",
      knLabel: "OTP ವಂಚನೆ",
      text: "Dear Customer, your courier parcel is held at warehouse. Please share the 6-digit OTP sent to your SMS immediately so we can deliver it today."
    },
    {
      id: "kyc",
      enLabel: "Fake KYC & Bank",
      knLabel: "ನಕಲಿ KYC ಮತ್ತು ಬ್ಯಾಂಕ್",
      text: "SBI Alert: Your YONO account and KYC expired today! Update PAN immediately at http://sbi-kyc-help[.]in or your account will be blocked within 2 hours."
    },
    {
      id: "digital_arrest",
      enLabel: "Digital Arrest",
      knLabel: "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್",
      text: "This is Mumbai Crime Branch Cyber Police. Your Aadhaar is linked to money laundering. Stay on Skype video call under digital arrest and transfer ₹50,000 for verification."
    },
    {
      id: "upi",
      enLabel: "UPI QR Scam",
      knLabel: "UPI QR ವಂಚನೆ",
      text: "I have sent ₹5,000 for your OLX item. Just scan this QR code and enter your UPI PIN to receive the payment into your bank account."
    },
    {
      id: "lottery",
      enLabel: "Lottery Scam",
      knLabel: "ಲಾಟರಿ ವಂಚನೆ",
      text: "Congratulations! Your mobile number won ₹25,00,000 in KBC Lucky Draw! Pay ₹2,500 GST processing fee via UPI to claim your prize today."
    },
    {
      id: "job",
      enLabel: "Job Offer Scam",
      knLabel: "ಉದ್ಯೋಗ ವಂಚನೆ",
      text: "Selected for Work From Home MNC Internship! Earn ₹30000 daily. Pay ₹999 registration fee via UPI before 5 PM to confirm your seat."
    },
    {
      id: "genuine",
      enLabel: "Genuine Bank SMS",
      knLabel: "ನಿಜವಾದ ಬ್ಯಾಂಕ್ SMS",
      text: "SBI: Rs. 450.00 debited from A/c **4321 on 30-Dec-26 at Medical Store. Avl Bal: Rs. 12,850.00. If not done by you, call 1800-11-2211."
    }
  ];

  function getLang() {
    return window.CyberI18n ? window.CyberI18n.getLang() : "en";
  }

  function t(key, fallback) {
    return window.CyberI18n ? window.CyberI18n.t(key) : fallback;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function speakText(text) {
    if (!hasSpeech || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new window.SpeechSynthesisUtterance(text);
      const lang = getLang();
      utterance.lang = lang === "kn" ? "kn-IN" : "en-IN";
      utterance.rate = 0.94;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      // Ignore
    }
  }

  let lastResult = null;
  let lastAnalyzedText = "";

  function renderSampleChips() {
    const container = document.getElementById("sampleChips");
    const textarea = document.getElementById("detectorInput");
    if (!container || !textarea) return;
    const lang = getLang();

    container.innerHTML = sampleMessages
      .map(function (s, idx) {
        return `<button type="button" class="sample-chip" data-sample-idx="${idx}">${lang === "kn" ? s.knLabel : s.enLabel}</button>`;
      })
      .join("");

    container.querySelectorAll("[data-sample-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-sample-idx"));
        textarea.value = sampleMessages[idx].text;
        textarea.focus();
      });
    });
  }

  function renderResult(result) {
    const panel = document.getElementById("detectorResults");
    if (!panel) return;
    lastResult = result;
    const lang = getLang();

    const riskClass = result.riskLevel === "HIGH RISK"
      ? "risk-high"
      : result.riskLevel === "MEDIUM RISK"
      ? "risk-medium"
      : "risk-low";

    const riskLabelKn = result.riskLevel === "HIGH RISK"
      ? "HIGH RISK (ಹೆಚ್ಚಿನ ಅಪಾಯ)"
      : result.riskLevel === "MEDIUM RISK"
      ? "MEDIUM RISK (ಮಧ್ಯಮ ಅಪಾಯ)"
      : "LOW RISK (ಕಡಿಮೆ ಅಪಾಯ)";

    const methodLabel = result.analysisMethod === "ai"
      ? (lang === "kn" ? "AI-ಚಾಲಿತ ವಿಶ್ಲೇಷಣೆ" : "AI-Powered Analysis")
      : (lang === "kn" ? "ಪಾರದರ್ಶಕ ನಿಯಮ-ಆಧಾರಿತ ಎಂಜಿನ್" : "Transparent Rule-Based Engine");

    const categoriesHtml = result.categories && result.categories.length > 0
      ? result.categories.map(function (c) {
          const lbl = typeof c === "string" ? c : (lang === "kn" ? c.kn : c.en);
          return `<span class="tag tag-danger" style="margin: 0 0.35rem 0.35rem 0;">${escapeHtml(lbl)}</span>`;
        }).join("")
      : `<span class="tag tag-safe" style="margin: 0;">${lang === "kn" ? "ಪ್ರಮುಖ ವಂಚನೆ ಮಾದರಿ ಕಂಡುಬಂದಿಲ್ಲ" : "No Major Scam Category Triggered"}</span>`;

    const phrasesHtml = result.suspiciousPhrases && result.suspiciousPhrases.length > 0
      ? `<div class="phrase-list">${result.suspiciousPhrases.map(function (p) {
          return `<span class="phrase-pill">${escapeHtml(p)}</span>`;
        }).join("")}</div>`
      : `<p style="margin: 0.25rem 0 0.75rem; color: var(--text-muted);">${escapeHtml(t("det_no_phrases", "No specific high-risk phrases flagged."))}</p>`;

    const explanationText = result.explanation || "";
    const actionsList = Array.isArray(result.recommendedActions) ? result.recommendedActions : [];

    panel.innerHTML = `
      <div class="risk-banner ${riskClass}">
        <span class="risk-badge">${lang === "kn" ? riskLabelKn : escapeHtml(result.riskLevel)}</span>
        <span class="method-pill">${escapeHtml(methodLabel)}</span>
      </div>

      <div class="detector-section-label">${escapeHtml(t("det_cat_label", "Possible Scam Categories"))}</div>
      <div>${categoriesHtml}</div>

      <div class="detector-section-label">${escapeHtml(t("det_phrases_label", "Suspicious Words or Phrases Detected"))}</div>
      ${phrasesHtml}

      <div class="detector-section-label">${escapeHtml(t("det_explain_label", "Why This May Be Dangerous"))}</div>
      <p style="margin: 0.25rem 0 0.9rem; color: var(--text-main);">${escapeHtml(explanationText)}</p>

      <div class="detector-section-label">${escapeHtml(t("det_actions_label", "Recommended Safety Actions"))}</div>
      <ul class="check-list">
        ${actionsList.map(function (act) { return `<li>${escapeHtml(act)}</li>`; }).join("")}
      </ul>

      <div style="margin-top: 1.15rem; display: flex; flex-wrap: wrap; gap: 0.65rem;">
        <button type="button" id="detListenBtn" class="btn-listen">${escapeHtml(t("det_listen_btn", "🔊 Listen to Explanation"))}</button>
        <a href="report.html" class="btn btn-outline-navy">${escapeHtml(t("nav_report", "Report Fraud"))} (1930)</a>
      </div>

      <p style="margin: 1rem 0 0; font-size: 0.84rem; color: var(--text-muted); border-top: 1px solid var(--border-color); padding-top: 0.75rem;">
        ${escapeHtml(t("det_aid_note", "Awareness Aid Notice: Automated checks cannot guarantee 100% accuracy. Never open suspicious URLs. For fraud emergencies in India, call 1930 or visit cybercrime.gov.in."))}
      </p>
    `;

    const listenBtn = document.getElementById("detListenBtn");
    if (listenBtn) {
      listenBtn.addEventListener("click", function () {
        speakText(result.riskLevel + ". " + explanationText + " " + actionsList.join(" "));
      });
    }
  }

  async function runAnalysis(message, lang) {
    const panel = document.getElementById("detectorResults");
    const errorEl = document.getElementById("detectorError");
    if (errorEl) errorEl.textContent = "";

    if (!window.CyberScamEngine) return;
    const validation = window.CyberScamEngine.validateMessage(message);
    if (!validation.valid) {
      if (errorEl) {
        errorEl.textContent = lang === "kn"
          ? "ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಲು ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶವನ್ನು ನಮೂದಿಸಿ."
          : "Please paste or enter a message to analyze.";
      }
      return;
    }

    lastAnalyzedText = validation.message;
    if (panel) {
      panel.innerHTML = `<p style="color: var(--blue-600); font-weight: 600;">${escapeHtml(t("det_loading", "Analyzing message patterns..."))}</p>`;
    }

    try {
      const response = await fetch("/api/analyze-scam", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: validation.message, lang: lang })
      });
      if (response.ok) {
        const data = await response.json();
        renderResult(data);
        return;
      }
    } catch (err) {
      // Static local server or offline mode: fall through to transparent local rule engine
    }

    const localResult = window.CyberScamEngine.analyzeMessage(validation.message, lang);
    renderResult(localResult);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("detectorForm");
    const textarea = document.getElementById("detectorInput");
    const clearBtn = document.getElementById("detectorClearBtn");
    const panel = document.getElementById("detectorResults");
    const errorEl = document.getElementById("detectorError");

    renderSampleChips();

    if (form && textarea) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        runAnalysis(textarea.value, getLang());
      });
    }

    if (clearBtn && textarea && panel) {
      clearBtn.addEventListener("click", function () {
        textarea.value = "";
        lastResult = null;
        lastAnalyzedText = "";
        if (errorEl) errorEl.textContent = "";
        if (hasSpeech) window.speechSynthesis.cancel();
        panel.innerHTML = `<p style="color: var(--text-muted); margin: 0;" data-i18n="det_empty_state">${escapeHtml(t("det_empty_state", "Paste a message or click a sample button on the left, then tap 'Analyze Message'."))}</p>`;
      });
    }

    document.addEventListener("cyberSafety:langChange", function () {
      renderSampleChips();
      if (lastAnalyzedText && lastResult) {
        runAnalysis(lastAnalyzedText, getLang());
      }
    });
  });
})();
