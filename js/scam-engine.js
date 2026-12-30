/**
 * CyberGuard India - Transparent Rule-Based Scam Detection Engine
 * Works in both Node.js (Vercel Serverless Function & Tests) and Browser (offline/static fallback).
 * Never claims 100% accuracy; designed as an educational awareness aid.
 */

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.CyberScamEngine = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const MAX_INPUT_LENGTH = 2000;

  function sanitizeInput(raw) {
    if (typeof raw !== "string") return "";
    // Remove null bytes and control chars except newlines/tabs, then trim
    return raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  }

  function validateMessage(raw) {
    const clean = sanitizeInput(raw);
    if (!clean) {
      return { valid: false, error: "empty", message: "" };
    }
    if (clean.length > MAX_INPUT_LENGTH) {
      return { valid: false, error: "too_long", message: clean.slice(0, MAX_INPUT_LENGTH) };
    }
    return { valid: true, error: null, message: clean };
  }

  const RULES = [
    {
      id: "digital_arrest",
      weight: 60,
      enLabel: "Digital Arrest Threat",
      knLabel: "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಬೆದರಿಕೆ",
      patterns: [
        /digital\s*arrest/i,
        /crime\s*branch/i,
        /cbi\s*(officer|department|case)?/i,
        /cyber\s*police/i,
        /money\s*laundering/i,
        /trai\s*(disconnect|notice|block)/i,
        /aadhaar.*(linked|crime|illegal|parcel)/i,
        /stay\s*on\s*(skype|video\s*call|whatsapp\s*video)/i,
        /ಡಿಜಿಟಲ್\s*ಅರೆಸ್ಟ್/i
      ],
      enReason: "Uses fear of 'digital arrest', police, CBI, or TRAI disconnection threats—Indian law enforcement never conducts digital arrests or demands money on video calls.",
      knReason: "'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್', ಪೊಲೀಸ್, CBI ಅಥವಾ TRAI ಸಂಪರ್ಕ ಕಡಿತದ ಭಯ ಹುಟ್ಟಿಸುತ್ತದೆ—ಭಾರತೀಯ ಪೊಲೀಸರು ಎಂದಿಗೂ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಹಣ ಕೇಳುವುದಿಲ್ಲ."
    },
    {
      id: "otp_scam",
      weight: 40,
      enLabel: "OTP Scam",
      knLabel: "OTP ವಂಚನೆ",
      patterns: [
        /share\s*(the|your)?\s*otp/i,
        /send\s*(the|your)?\s*otp/i,
        /tell\s*(me|us)?\s*(the)?\s*otp/i,
        /\b6[\s-]*digit\s*(code|otp|pin)\b/i,
        /verification\s*code.*(share|send|tell|reply)/i,
        /anydesk|teamviewer|quicksupport/i,
        /OTP\s*ಹಂಚಿಕೊಳ್ಳಿ/i
      ],
      enReason: "Asks you to share an OTP, verification code, or install a screen-sharing app—sharing OTPs lets scammers steal money or hijack accounts.",
      knReason: "OTP, ಪರಿಶೀಲನಾ ಕೋಡ್ ಹಂಚಿಕೊಳ್ಳಲು ಅಥವಾ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಹಾಕಲು ಕೇಳುತ್ತಿದೆ—OTP ಹಂಚಿಕೊಂಡರೆ ಹಣ ಕಳುವಾಗಬಹುದು."
    },
    {
      id: "upi_scam",
      weight: 40,
      enLabel: "UPI Payment Scam",
      knLabel: "UPI ಪಾವತಿ ವಂಚನೆ",
      patterns: [
        /scan.*qr.*(receive|accept|get|claim)/i,
        /enter.*upi\s*pin.*(receive|accept|get|claim|refund)/i,
        /upi\s*pin.*(receive|refund|cashback|prize)/i,
        /collect\s*request/i,
        /accept\s*payment.*pin/i,
        /UPI\s*PIN\s*ಹಾಕಿ/i
      ],
      enReason: "Claims you must scan a QR code or enter your UPI PIN to receive money or a refund—a UPI PIN is only ever used to send money out.",
      knReason: "ಹಣ ಪಡೆಯಲು QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಅಥವಾ UPI PIN ಹಾಕಲು ಹೇಳುತ್ತಿದೆ—ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ UPI PIN ಅಗತ್ಯವಿರುತ್ತದೆ."
    },
    {
      id: "fake_kyc",
      weight: 35,
      enLabel: "Fake KYC Update",
      knLabel: "ನಕಲಿ KYC ಅಪ್‌ಡೇಟ್",
      patterns: [
        /kyc\s*(expired|suspended|pending|update|blocked)/i,
        /update\s*(your\s*)?(pan|kyc|aadhaar)\s*(immediately|today|now)/i,
        /sim\s*(card\s*)?(will\s*be\s*)?(blocked|suspended|deactivated)/i,
        /re-?kyc/i,
        /KYC\s*ಅಪ್‌ಡೇಟ್/i
      ],
      enReason: "Creates false urgency about KYC expiry or SIM/account suspension to trick you into clicking a link or calling a scammer.",
      knReason: "KYC ಮುಗಿದಿದೆ ಅಥವಾ ಸಿಮ್/ಖಾತೆ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ ಎಂದು ಸುಳ್ಳು ಗಾಬರಿ ಹುಟ್ಟಿಸಿ ಲಿಂಕ್ ಒತ್ತಲು ಪ್ರೇರೇಪಿಸುತ್ತದೆ."
    },
    {
      id: "bank_impersonation",
      weight: 30,
      enLabel: "Bank Impersonation",
      knLabel: "ಬ್ಯಾಂಕ್ ಸೋಗು ವಂಚನೆ",
      patterns: [
        /(sbi|hdfc|icici|axis|pnb|canara|rbi|yono).*(blocked|suspended|freeze|deactivated|expire)/i,
        /account\s*(will\s*be\s*)?(blocked|suspended|closed|frozen)\s*(today|within|in\s*\d+\s*hours?)/i,
        /debit\s*card.*(blocked|expiring|cvv|pin)/i,
        /net\s*banking.*(suspended|blocked|verify)/i
      ],
      enReason: "Pretends to be a bank or RBI warning of immediate account or card suspension—real banks do not threaten instant closure via random links.",
      knReason: "ಬ್ಯಾಂಕ್ ಅಥವಾ RBI ಹೆಸರಿನಲ್ಲಿ ಖಾತೆ ಅಥವಾ ಕಾರ್ಡ್ ತಕ್ಷಣ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ ಎಂದು ಬೆದರಿಸುತ್ತದೆ—ನಿಜವಾದ ಬ್ಯಾಂಕ್‌ಗಳು ಹೀಗೆ ಲಿಂಕ್ ಕಳುಹಿಸುವುದಿಲ್ಲ."
    },
    {
      id: "lottery_scam",
      weight: 35,
      enLabel: "Lottery / Prize Scam",
      knLabel: "ಲಾಟರಿ / ಬಹುಮಾನ ವಂಚನೆ",
      patterns: [
        /(won|winner|congratulations).*(lakh|crore|₹|rs\.?|lottery|prize|lucky\s*draw|kbc|iphone)/i,
        /processing\s*fee.*(prize|lottery|claim|reward)/i,
        /gst\s*fee.*(claim|prize|upi)/i,
        /ಲಾಟರಿ|ಬಹುಮಾನ\s*ಗೆದ್ದಿದ್ದೀರಿ/i
      ],
      enReason: "Promises a lottery, lucky draw, or huge prize and asks for a fee or personal details—you cannot win a lottery you never entered.",
      knReason: "ಲಾಟರಿ ಅಥವಾ ದೊಡ್ಡ ಬಹುಮಾನದ ಆಮಿಷ ತೋರಿಸಿ ಶುಲ್ಕ ಅಥವಾ ವಿವರ ಕೇಳುತ್ತಿದೆ—ನೀವು ಭಾಗವಹಿಸದ ಲಾಟರಿ ಗೆಲ್ಲಲು ಸಾಧ್ಯವಿಲ್ಲ."
    },
    {
      id: "job_scam",
      weight: 30,
      enLabel: "Job / Internship Offer Scam",
      knLabel: "ನಕಲಿ ಉದ್ಯೋಗ / ಇಂಟರ್ನ್‌ಶಿಪ್ ವಂಚನೆ",
      patterns: [
        /(internship|job\s*offer|work\s*from\s*home|part[\s-]*time\s*job).*(registration\s*fee|security\s*deposit|pay\s*₹|pay\s*rs)/i,
        /guaranteed\s*(job|internship|income)/i,
        /earn\s*₹?\s*\d{4,6}\s*(daily|per\s*day|weekly)/i,
        /like\s*(youtube|instagram)\s*videos\s*and\s*earn/i
      ],
      enReason: "Offers easy high income, part-time tasks, or internships while demanding an upfront 'registration' or 'security' fee.",
      knReason: "ಸುಲಭವಾಗಿ ಹೆಚ್ಚಿನ ಆದಾಯ ಅಥವಾ ಇಂಟರ್ನ್‌ಶಿಪ್ ನೀಡುವುದಾಗಿ ಹೇಳಿ ಮುಂಗಡ ನೋಂದಣಿ ಶುಲ್ಕ ಕೇಳುತ್ತಿದೆ."
    },
    {
      id: "phishing",
      weight: 25,
      enLabel: "Phishing / Suspicious Link",
      knLabel: "ಫಿಶಿಂಗ್ / ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್",
      patterns: [
        /https?:\/\/[^\s]+/i,
        /bit\.ly\/|tinyurl\.com\/|t\.co\/|cutt\.ly\/|rb\.gy\//i,
        /\[\.\]/i,
        /click\s*(here|this\s*link|below)\s*(immediately|now|urgently)/i,
        /\.apk\b/i
      ],
      enReason: "Contains a shortened, obfuscated, or urgent link (or APK file) often used in phishing to steal logins or install malware.",
      knReason: "ಚಿಕ್ಕದಾದ, ಅಪರಿಚಿತ ಅಥವಾ ತುರ್ತು ಲಿಂಕ್ (ಅಥವಾ APK ಫೈಲ್) ಹೊಂದಿದೆ—ಇದನ್ನು ಫಿಶಿಂಗ್ ವಂಚನೆಗೆ ಬಳಸಲಾಗುತ್ತದೆ."
    }
  ];

  const URGENCY_PATTERN = /\b(urgent|immediately|today\s*only|within\s*\d+\s*hours?|act\s*now|last\s*warning|tonight|9:30\s*pm|disconnected)\b/gi;

  function analyzeMessage(rawMessage, lang) {
    const activeLang = lang === "kn" ? "kn" : "en";
    const validation = validateMessage(rawMessage);

    if (!validation.valid) {
      throw new Error(validation.error === "empty" ? "Message cannot be empty." : "Message is too long.");
    }

    const text = validation.message;
    const matchedCategories = [];
    const suspiciousPhrases = [];
    const reasonsEn = [];
    const reasonsKn = [];
    let score = 0;

    RULES.forEach(function (rule) {
      let ruleMatched = false;
      rule.patterns.forEach(function (regex) {
        const match = text.match(regex);
        if (match && match[0]) {
          ruleMatched = true;
          const phrase = match[0].trim();
          if (suspiciousPhrases.indexOf(phrase) === -1) {
            suspiciousPhrases.push(phrase);
          }
        }
      });

      if (ruleMatched) {
        score += rule.weight;
        matchedCategories.push({
          id: rule.id,
          en: rule.enLabel,
          kn: rule.knLabel
        });
        reasonsEn.push(rule.enReason);
        reasonsKn.push(rule.knReason);
      }
    });

    const urgencyMatches = text.match(URGENCY_PATTERN);
    if (urgencyMatches) {
      score += 15;
      urgencyMatches.forEach(function (u) {
        const cleanU = u.trim();
        if (suspiciousPhrases.indexOf(cleanU) === -1) {
          suspiciousPhrases.push(cleanU);
        }
      });
    }

    score = Math.min(100, score);

    let riskLevel = "LOW RISK";
    if (score >= 55) {
      riskLevel = "HIGH RISK";
    } else if (score >= 25) {
      riskLevel = "MEDIUM RISK";
    }

    let explanationEn = "";
    let explanationKn = "";

    if (matchedCategories.length === 0 && !urgencyMatches) {
      explanationEn = "No common scam keywords or urgent fraud patterns were detected in this text. However, always verify the sender independently before clicking links or sending money.";
      explanationKn = "ಈ ಸಂದೇಶದಲ್ಲಿ ಸಾಮಾನ್ಯ ವಂಚನೆಯ ಪದಗಳು ಅಥವಾ ತುರ್ತು ಬೆದರಿಕೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಆದರೂ, ಲಿಂಕ್ ಒತ್ತುವ ಮೊದಲು ಅಥವಾ ಹಣ ಕಳುಹಿಸುವ ಮೊದಲು ಕಳುಹಿಸಿದವರನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.";
    } else {
      explanationEn = reasonsEn.join(" ");
      explanationKn = reasonsKn.join(" ");
      if (!explanationEn) {
        explanationEn = "This message uses high urgency to pressure you into acting quickly. Pause and verify through an official source.";
        explanationKn = "ಈ ಸಂದೇಶವು ನಿಮ್ಮನ್ನು ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳುವಂತೆ ಒತ್ತಾಯಿಸಲು ತುರ್ತು ಪದಗಳನ್ನು ಬಳಸುತ್ತಿದೆ. ಅಧಿಕೃತ ಮೂಲದ ಮೂಲಕ ಪರಿಶೀಲಿಸಿ.";
      }
    }

    const actionsEn = riskLevel === "LOW RISK"
      ? [
          "Confirm the sender's identity using an official app or saved phone number.",
          "Never share your OTP, UPI PIN, ATM PIN, or CVV with anyone.",
          "Do not click unfamiliar links if you did not expect the message."
        ]
      : [
          "Do NOT click any links, scan QR codes, or call phone numbers written inside this message.",
          "Never share OTPs, UPI PINs, passwords, or bank details.",
          "Block and report the sender. If you already lost money, dial 1930 immediately and report at https://cybercrime.gov.in/."
        ];

    const actionsKn = riskLevel === "LOW RISK"
      ? [
          "ಅಧಿಕೃತ ಆ್ಯಪ್ ಅಥವಾ ಸೇವ್ ಮಾಡಿದ ಫೋನ್ ಸಂಖ್ಯೆಯ ಮೂಲಕ ಕಳುಹಿಸಿದವರನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
          "ನಿಮ್ಮ OTP, UPI PIN, ATM PIN ಅಥವಾ CVV ಅನ್ನು ಯಾರಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
          "ನೀವು ನಿರೀಕ್ಷಿಸದ ಸಂದೇಶದಲ್ಲಿನ ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ."
        ]
      : [
          "ಈ ಸಂದೇಶದಲ್ಲಿರುವ ಯಾವುದೇ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ, QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ ಅಥವಾ ಅದರಲ್ಲಿರುವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬೇಡಿ.",
          "OTP, UPI PIN, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
          "ಕಳುಹಿಸಿದವರನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ. ಹಣ ಕಳೆದುಹೋಗಿದ್ದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು https://cybercrime.gov.in/ ನಲ್ಲಿ ದೂರು ನೀಡಿ."
        ];

    return {
      analysisMethod: "rule-based",
      riskLevel: riskLevel,
      score: score,
      categories: matchedCategories,
      suspiciousPhrases: suspiciousPhrases,
      explanation: activeLang === "kn" ? explanationKn : explanationEn,
      explanationEn: explanationEn,
      explanationKn: explanationKn,
      recommendedActions: activeLang === "kn" ? actionsKn : actionsEn,
      recommendedActionsEn: actionsEn,
      recommendedActionsKn: actionsKn
    };
  }

  return {
    MAX_INPUT_LENGTH: MAX_INPUT_LENGTH,
    sanitizeInput: sanitizeInput,
    validateMessage: validateMessage,
    analyzeMessage: analyzeMessage
  };
});
