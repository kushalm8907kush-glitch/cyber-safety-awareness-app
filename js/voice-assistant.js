/**
 * CyberGuard India - Bilingual Interactive Voice Assistant (English & Kannada)
 * - Explicit English / ಕನ್ನಡ selector inside the Voice Assistant popup (synced with CyberI18n)
 * - SpeechRecognition / webkitSpeechRecognition configured for en-IN or kn-IN
 * - SpeechSynthesis with asynchronous voiceschanged detection
 * - Strict Kannada voice guard: NEVER falls back to an English voice to read Kannada text
 * - Clear status messages when Kannada TTS/STT or microphone permission is unavailable
 */

(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.CyberVoiceAssistant = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const vaStrings = {
    en: {
      fabLabel: "Voice Assistant",
      fabAria: "Open Cyber Safety Voice Assistant",
      title: "CyberGuard Voice Assistant",
      subtitle: "English & ಕನ್ನಡ Voice Support",
      disclaimer: "Educational help only — not an official reporting service. Never share OTPs, PINs, or bank details here. For fraud emergencies, dial 1930.",
      chipsLabel: "Suggested Questions (Tap or Speak):",
      youAsked: "You Asked",
      assistantReply: "Assistant Response",
      welcomeMsg: "Hello! Tap 'Start Listening' (microphone permission required) or tap a suggested question below. I can help seniors and children stay safe online!",
      startMic: "Start Listening",
      stopMic: "Stop Listening",
      speakKn: "🔊 Speak Kannada",
      repeatSpeak: "🔊 Repeat Answer",
      stopSpeak: "⏹ Stop Audio",
      inputPlaceholder: "Type your question here...",
      sendBtn: "Ask",
      statusReady: "Ready (English en-IN). Tap Start Listening or type below.",
      statusListening: "Listening (en-IN)... Please speak clearly.",
      statusUnsupported: "Speech recognition is not supported in this browser. Please type your question below.",
      statusDenied: "Microphone permission was denied. Please use the text box below to ask your question.",
      statusNoSpeech: "No speech was detected. Please try again or type your question below.",
      statusError: "Could not recognize speech. Please try again or type your question below.",
      statusNoTts: "Text-to-speech is not supported in this browser. Please read the response above.",
      statusKnLoading: "Generating Kannada audio...",
      statusKnPlaying: "Playing Kannada audio (kn-IN)...",
      statusKnCloudError: "Could not generate Kannada audio right now. Please read the Kannada response above.",
      statusKnSetupMissing: "Browser has no Kannada voice and server GOOGLE_CLOUD_TTS_API_KEY is not configured. Please read the Kannada response above.",
      chips: [
        { id: "scam_check", label: "Is this message a scam?" },
        { id: "otp", label: "What is an OTP?" },
        { id: "upi", label: "Someone is asking for my UPI PIN. What should I do?" },
        { id: "report", label: "How do I report cybercrime?" },
        { id: "threat", label: "What should I do if someone threatens me online?" }
      ]
    },
    kn: {
      fabLabel: "ಧ್ವನಿ ಸಹಾಯಕ",
      fabAria: "ಸೈಬರ್ ಸುರಕ್ಷತಾ ಧ್ವನಿ ಸಹಾಯಕವನ್ನು ತೆರೆಯಿರಿ",
      title: "ಸೈಬರ್‌ಗಾರ್ಡ್ ಧ್ವನಿ ಸಹಾಯಕ",
      subtitle: "ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಧ್ವನಿ ಬೆಂಬಲ",
      disclaimer: "ಇದು ಶೈಕ್ಷಣಿಕ ಸಹಾಯಕ್ಕಾಗಿ ಮಾತ್ರ — ಅಧಿಕೃತ ದೂರು ಸೇವೆಯಲ್ಲ. ಇಲ್ಲಿ OTP, PIN ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ತುರ್ತು ಸಹಾಯಕ್ಕೆ 1930 ಗೆ ಕರೆ ಮಾಡಿ.",
      chipsLabel: "ಸೂಚಿಸಿದ ಪ್ರಶ್ನೆಗಳು (ಒತ್ತಿ ಅಥವಾ ಮಾತನಾಡಿ):",
      youAsked: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ",
      assistantReply: "ಸಹಾಯಕರ ಉತ್ತರ",
      welcomeMsg: "ನಮಸ್ಕಾರ! 'ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ' ಒತ್ತಿರಿ ಅಥವಾ ಕೆಳಗಿನ ಸೂಚಿಸಿದ ಪ್ರಶ್ನೆಯನ್ನು ಆರಿಸಿ. ಹಿರಿಯರು ಮತ್ತು ಮಕ್ಕಳು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರಲು ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ!",
      startMic: "ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ",
      stopMic: "ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ",
      speakKn: "🔊 ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ",
      repeatSpeak: "🔊 ಮತ್ತೆ ಕೇಳಿ",
      stopSpeak: "⏹ ಆಡಿಯೋ ನಿಲ್ಲಿಸಿ",
      inputPlaceholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...",
      sendBtn: "ಕೇಳಿ",
      statusReady: "ಸಿದ್ಧವಾಗಿದೆ (ಕನ್ನಡ kn-IN). ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ ಒತ್ತಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
      statusListening: "ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ (kn-IN)... ದಯವಿಟ್ಟು ಕನ್ನಡದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ.",
      statusUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
      statusKnVoiceMissing: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಇಲ್ಲ — ಸರ್ವರ್ ಕನ್ನಡ ಧ್ವನಿ ಪ್ರಯತ್ನಿಸಲಾಗುತ್ತಿದೆ...",
      statusKnLoading: "ಕನ್ನಡ ಆಡಿಯೋ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...",
      statusKnPlaying: "ಕನ್ನಡ ಆಡಿಯೋ ಪ್ಲೇ ಆಗುತ್ತಿದೆ (kn-IN)...",
      statusKnCloudError: "ಕನ್ನಡ ಆಡಿಯೋ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೇಲಿನ ಕನ್ನಡ ಉತ್ತರವನ್ನು ಓದಿ.",
      statusKnSetupMissing: "ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಇಲ್ಲ ಮತ್ತು ಸರ್ವರ್ GOOGLE_CLOUD_TTS_API_KEY ಸೆಟ್ ಆಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೇಲಿನ ಕನ್ನಡ ಉತ್ತರವನ್ನು ಓದಿ.",
      statusKnSttNote: "ಸೂಚನೆ: ಕನ್ನಡ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ (kn-IN) ನಿಮ್ಮ ಬ್ರೌಸರ್ ಬೆಂಬಲವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ನೀವು ಕೆಳಗೆ ಕನ್ನಡದಲ್ಲಿ ಟೈಪ್ ಮಾಡಬಹುದು.",
      statusDenied: "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಕೆಳಗಿನ ಪಠ್ಯ ಪೆಟ್ಟಿಗೆಯನ್ನು ಬಳಸಿ.",
      statusNoSpeech: "ಯಾವುದೇ ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
      statusError: "ಧ್ವನಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
      statusNoTts: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಓದುವಿಕೆ (TTS) ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೇಲಿನ ಕನ್ನಡ ಉತ್ತರವನ್ನು ಓದಿ.",
      chips: [
        { id: "scam_check", label: "ಈ ಸಂದೇಶ ವಂಚನೆಯೇ?" },
        { id: "otp", label: "OTP ಎಂದರೇನು?" },
        { id: "upi", label: "ಯಾರೋ ನನ್ನ UPI PIN ಕೇಳುತ್ತಿದ್ದಾರೆ. ಏನು ಮಾಡಬೇಕು?" },
        { id: "report", label: "ಸೈಬರ್ ಅಪರಾಧ ದೂರು ನೀಡುವುದು ಹೇಗೆ?" },
        { id: "threat", label: "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಯಾರಾದರೂ ಬೆದರಿಕೆ ಹಾಕಿದರೆ ಏನು ಮಾಡಬೇಕು?" }
      ]
    }
  };

  function resolvePagePath(pageFile) {
    if (typeof window === "undefined") return pageFile;
    const inPagesDir = window.location.pathname.indexOf("/pages/") !== -1;
    return inPagesDir ? pageFile : "pages/" + pageFile;
  }

  const knowledgeBase = [
    {
      id: "scam_check",
      linkPage: "scam-detector.html",
      enLinkText: "Open AI Scam Detector →",
      knLinkText: "AI ವಂಚನೆ ಪತ್ತೆಕಾರಕ ತೆರೆಯಿರಿ →",
      keywords: ["is this message a scam", "scam", "suspicious message", "check message", "fake message", "ಈ ಸಂದೇಶ ವಂಚನೆಯೇ", "ವಂಚನೆ", "ಸಂದೇಶ"],
      en: "To check if a message is a scam, look for urgent threats ('account blocked today'), shortened links, or requests for OTP, UPI PIN, or fees. You can paste the full message into our AI Scam Detector for an instant risk check!",
      kn: "ಒಂದು ಸಂದೇಶ ವಂಚನೆಯೇ ಎಂದು ತಿಳಿಯಲು, ತುರ್ತು ಬೆದರಿಕೆ ('ಖಾತೆ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ'), ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳು ಅಥವಾ OTP, UPI PIN ಬೇಡಿಕೆ ಇದೆಯೇ ನೋಡಿ. ತಕ್ಷಣದ ಪರಿಶೀಲನೆಗಾಗಿ ನಮ್ಮ AI ವಂಚನೆ ಪತ್ತೆಕಾರಕದಲ್ಲಿ ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ!"
    },
    {
      id: "otp",
      linkPage: "safety-tips.html",
      enLinkText: "Read OTP & Safety Tips →",
      knLinkText: "OTP ಮತ್ತು ಸುರಕ್ಷತಾ ಸಲಹೆ ಓದಿ →",
      keywords: ["otp", "what is an otp", "one time password", "cvv", "ಓಟಿಪಿ", "ಒಟಿಪಿ", "OTP ಎಂದರೇನು"],
      en: "An OTP (One-Time Password) is a secret 4 or 6-digit lock code sent to your phone to approve a bank payment or login. NEVER share an OTP with anyone—even if they claim to be bank staff, police, or a delivery agent.",
      kn: "OTP (ಒನ್-ಟೈಮ್ ಪಾಸ್‌ವರ್ಡ್) ಎಂದರೆ ಬ್ಯಾಂಕ್ ಪಾವತಿ ಅಥವಾ ಲಾಗಿನ್ ದೃಢೀಕರಿಸಲು ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಬರುವ 4 ಅಥವಾ 6 ಅಂಕಿಯ ರಹಸ್ಯ ಕೋಡ್. ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿ ಅಥವಾ ಪೊಲೀಸ್ ಎಂದು ಹೇಳಿಕೊಂಡರೂ ಯಾರಿಗೂ OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
    },
    {
      id: "upi",
      linkPage: "payment-safety.html",
      enLinkText: "Open Payment Safety Module →",
      knLinkText: "ಪಾವತಿ ಸುರಕ್ಷತೆ ವಿಭಾಗ ತೆರೆಯಿರಿ →",
      keywords: ["upi", "upi pin", "qr", "collect", "gpay", "phonepe", "paytm", "ಯುಪಿಐ", "ಪಿನ್", "UPI PIN"],
      en: "Stop immediately and do NOT share or enter your UPI PIN! Your UPI PIN is ONLY needed to send money out of your bank—never to receive money, refunds, or prizes. Hang up and block the caller.",
      kn: "ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ ಮತ್ತು ನಿಮ್ಮ UPI PIN ಹಂಚಿಕೊಳ್ಳಬೇಡಿ ಅಥವಾ ಹಾಕಬೇಡಿ! ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ UPI PIN ಅಗತ್ಯವಿರುತ್ತದೆ—ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಬೇಕಾಗಿಲ್ಲ. ಕರೆ ಕಡಿತಗೊಳಿಸಿ ಮತ್ತು ಬ್ಲಾಕ್ ಮಾಡಿ."
    },
    {
      id: "report",
      linkPage: "report.html",
      enLinkText: "Open Cybercrime Reporting Guide →",
      knLinkText: "ಸೈಬರ್ ದೂರು ಮಾರ್ಗದರ್ಶಿ ತೆರೆಯಿರಿ →",
      keywords: ["report", "1930", "cybercrime", "complaint", "helpline", "lost money", "ದೂರು", "ಸಹಾಯವಾಣಿ"],
      en: "Act right away! Dial 1930 (National Cyber Financial Fraud Helpline) within the first hour to help freeze the money trail, call your bank to block cards/UPI, and file a formal report at https://cybercrime.gov.in/.",
      kn: "ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ! ಮೊದಲ ಒಂದು ಗಂಟೆಯೊಳಗೆ 1930 (ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಸಹಾಯವಾಣಿ) ಗೆ ಕರೆ ಮಾಡಿ, ಕಾರ್ಡ್/UPI ಬ್ಲಾಕ್ ಮಾಡಲು ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ ಮತ್ತು https://cybercrime.gov.in/ ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ."
    },
    {
      id: "threat",
      linkPage: "senior-mode.html",
      enLinkText: "Open Senior Mode / Kids Zone →",
      knLinkText: "ಹಿರಿಯರ ಮೋಡ್ / ಮಕ್ಕಳ ವಲಯ ತೆರೆಯಿರಿ →",
      keywords: ["threat", "threaten", "bully", "cyberbully", "blackmail", "digital arrest", "scared", "ಬೆದರಿಕೆ", "ಬುಲ್ಲಿಯಿಂಗ್", "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್"],
      en: "Do not panic and do not pay any money! If someone threatens or bullies you online (or claims 'digital arrest'), do not reply. Save screenshots, tell a trusted family member, parent, or teacher immediately, and report on 1930 or cybercrime.gov.in.",
      kn: "ಗಾಬರಿಯಾಗಬೇಡಿ ಮತ್ತು ಯಾವುದೇ ಹಣ ಕಳುಹಿಸಬೇಡಿ! ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಯಾರಾದರೂ ಬೆದರಿಕೆ ಹಾಕಿದರೆ ('ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಅಥವಾ ಕಿರುಕುಳ), ಉತ್ತರಿಸಬೇಡಿ. ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಉಳಿಸಿ, ತಕ್ಷಣ ಕುಟುಂಬದವರಿಗೆ ಅಥವಾ ಪೋಷಕರಿಗೆ ತಿಳಿಸಿ ಮತ್ತು 1930 ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ."
    },
    {
      id: "kids",
      linkPage: "kids-zone.html",
      enLinkText: "Open Kids Safety Zone →",
      knLinkText: "ಮಕ್ಕಳ ಸುರಕ್ಷತಾ ವಲಯ ತೆರೆಯಿರಿ →",
      keywords: ["kid", "child", "game", "gaming", "stranger", "robux", "ಮಕ್ಕಳ", "ಗೇಮ್", "ಅಪರಿಚಿತ"],
      en: "Kids should never share their name, school, address, or passwords with strangers in online games or chats, and should ignore 'free coins/rewards' traps. Visit our Kids Safety Zone for fun games and badges!",
      kn: "ಮಕ್ಕಳು ಆನ್‌ಲೈನ್ ಗೇಮ್ ಅಥವಾ ಚಾಟ್‌ನಲ್ಲಿ ಅಪರಿಚಿತರಿಗೆ ಹೆಸರು, ಶಾಲೆ, ವಿಳಾಸ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಹೇಳಬಾರದು. ಆಟಗಳು ಮತ್ತು ಬ್ಯಾಡ್ಜ್‌ಗಳಿಗಾಗಿ ನಮ್ಮ ಮಕ್ಕಳ ಸುರಕ್ಷತಾ ವಲಯಕ್ಕೆ ಭೇಟಿ ನೀಡಿ!"
    }
  ];

  const fallbackReply = {
    en: "I can help with cyber safety questions! Try asking: 'Is this message a scam?', 'What is an OTP?', 'Someone is asking for my UPI PIN', 'How do I report cybercrime?', or 'What if someone threatens me online?'.",
    kn: "ಸೈಬರ್ ಸುರಕ್ಷತೆ ಪ್ರಶ್ನೆಗಳಿಗೆ ನಾನು ಸಹಾಯ ಮಾಡಬಲ್ಲೆ! 'ಈ ಸಂದೇಶ ವಂಚನೆಯೇ?', 'OTP ಎಂದರೇನು?', 'UPI PIN ಕೇಳುತ್ತಿದ್ದಾರೆ', 'ದೂರು ನೀಡುವುದು ಹೇಗೆ?', ಅಥವಾ 'ಬೆದರಿಕೆ ಹಾಕಿದರೆ ಏನು ಮಾಡಬೇಕು?' ಎಂದು ಕೇಳಿ ನೋಡಿ."
  };

  /**
   * Strict voice selection helper:
   * - For Kannada ('kn'): ONLY selects a Kannada voice (lang starts with 'kn' or name contains 'kannada').
   *   Returns null if no Kannada voice is available so we NEVER silently read Kannada with an English voice.
   * - For English ('en'): prefers 'en-IN', then any 'en' voice.
   */
  function selectVoiceForLang(voices, lang) {
    if (!Array.isArray(voices) || voices.length === 0) return null;

    if (lang === "kn") {
      return voices.find(function (v) {
        const vLang = (v.lang || "").toLowerCase();
        return vLang === "kn-in" || vLang.indexOf("kn") === 0;
      }) || voices.find(function (v) {
        return (v.name || "").toLowerCase().indexOf("kannada") !== -1;
      }) || null;
    }

    return voices.find(function (v) {
      return (v.lang || "").toLowerCase().indexOf("en-in") === 0;
    }) || voices.find(function (v) {
      return (v.lang || "").toLowerCase().indexOf("en") === 0;
    }) || null;
  }

  function matchAnswer(queryText, topicId, langOverride) {
    const lang = langOverride || ((typeof window !== "undefined" && window.CyberI18n) ? window.CyberI18n.getLang() : "en");

    if (topicId) {
      const exact = knowledgeBase.find(function (item) {
        return item.id === topicId;
      });
      if (exact) {
        return {
          text: exact[lang],
          linkPage: exact.linkPage,
          linkLabel: lang === "kn" ? exact.knLinkText : exact.enLinkText
        };
      }
    }

    if (typeof window !== "undefined" && window.CyberScamEngine && queryText && queryText.length > 35) {
      const scan = window.CyberScamEngine.analyzeMessage(queryText, lang);
      if (scan.riskLevel !== "LOW RISK") {
        return {
          text: scan.riskLevel + ": " + scan.explanation,
          linkPage: "scam-detector.html",
          linkLabel: lang === "kn" ? "AI ವಂಚನೆ ಪತ್ತೆಕಾರಕದಲ್ಲಿ ಪೂರ್ಣ ವರದಿ ನೋಡಿ →" : "View Full Check in AI Scam Detector →"
        };
      }
    }

    const q = (queryText || "").toLowerCase();
    for (let i = 0; i < knowledgeBase.length; i += 1) {
      const entry = knowledgeBase[i];
      for (let j = 0; j < entry.keywords.length; j += 1) {
        if (q.indexOf(entry.keywords[j].toLowerCase()) !== -1) {
          return {
            text: entry[lang],
            linkPage: entry.linkPage,
            linkLabel: lang === "kn" ? entry.knLinkText : entry.enLinkText
          };
        }
      }
    }

    return {
      text: fallbackReply[lang],
      linkPage: "scam-detector.html",
      linkLabel: lang === "kn" ? "AI ವಂಚನೆ ಪತ್ತೆಕಾರಕ ತೆರೆಯಿರಿ →" : "Open AI Scam Detector →"
    };
  }

  function initVoiceAssistant() {
    let localLang = (window.CyberI18n && window.CyberI18n.getLang()) || "en";

    function getLang() {
      return window.CyberI18n ? window.CyberI18n.getLang() : localLang;
    }

    function setAssistantLang(nextLang) {
      localLang = nextLang === "kn" ? "kn" : "en";
      if (window.CyberI18n && typeof window.CyberI18n.setLang === "function") {
        window.CyberI18n.setLang(localLang);
      } else {
        renderAssistantUI();
      }
    }

    const fab = document.createElement("button");
    fab.type = "button";
    fab.id = "vaFab";
    fab.className = "va-fab";
    fab.setAttribute("aria-expanded", "false");
    fab.setAttribute("aria-controls", "vaPanel");
    fab.innerHTML = `
      <span class="va-fab-dot" aria-hidden="true"></span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
        <line x1="12" y1="19" x2="12" y2="23"/>
        <line x1="8" y1="23" x2="16" y2="23"/>
      </svg>
      <span id="vaFabText"></span>
    `;

    const panel = document.createElement("section");
    panel.id = "vaPanel";
    panel.className = "va-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    panel.setAttribute("aria-labelledby", "vaTitle");
    panel.innerHTML = `
      <div class="va-header">
        <div class="va-header-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            <line x1="12" y1="19" x2="12" y2="23"/>
          </svg>
          <div>
            <h2 id="vaTitle"></h2>
            <div id="vaSubtitle" class="va-header-sub"></div>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 0.45rem;">
          <div class="lang-switcher" role="group" aria-label="Voice Assistant language selector">
            <button type="button" class="lang-btn va-lang-btn" data-va-lang="en" aria-pressed="true">English</button>
            <button type="button" class="lang-btn va-lang-btn" data-va-lang="kn" aria-pressed="false">ಕನ್ನಡ</button>
          </div>
          <button type="button" id="vaCloseBtn" class="va-close-btn" aria-label="Close Voice Assistant">&times;</button>
        </div>
      </div>

      <div id="vaDisclaimer" class="va-disclaimer"></div>

      <div class="va-body">
        <p id="vaChipsLabel" class="va-chips-label"></p>
        <div id="vaChips" class="va-chips"></div>

        <div id="vaStatus" class="va-status" aria-live="polite"></div>

        <div id="vaUserBox" class="va-message-box va-user-box" style="display: none;">
          <strong id="vaUserLabel"></strong>
          <p id="vaUserText"></p>
        </div>

        <div class="va-message-box">
          <strong id="vaReplyLabel"></strong>
          <p id="vaReplyText"></p>
          <a id="vaModuleLink" href="#" style="display: none; margin-top: 0.55rem; font-weight: 700; font-size: 0.85rem;"></a>
        </div>
      </div>

      <div class="va-footer">
        <div class="va-mic-controls">
          <button type="button" id="vaStartBtn" class="va-btn va-btn-start"></button>
          <button type="button" id="vaStopBtn" class="va-btn va-btn-stop" disabled></button>
        </div>
        <div class="va-mic-controls">
          <button type="button" id="vaSpeakKnBtn" class="va-btn va-btn-start" style="display: none;"></button>
          <button type="button" id="vaRepeatBtn" class="va-btn va-btn-speak" style="flex: 1;"></button>
          <button type="button" id="vaStopSpeakBtn" class="va-btn va-btn-speak"></button>
        </div>
        <form id="vaTextForm" class="va-input-row">
          <input type="text" id="vaTextInput" class="va-text-input" autocomplete="off" />
          <button type="submit" id="vaSendBtn" class="va-send-btn"></button>
        </form>
      </div>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    const vaFabText = document.getElementById("vaFabText");
    const vaTitle = document.getElementById("vaTitle");
    const vaSubtitle = document.getElementById("vaSubtitle");
    const vaDisclaimer = document.getElementById("vaDisclaimer");
    const vaChipsLabel = document.getElementById("vaChipsLabel");
    const vaChips = document.getElementById("vaChips");
    const vaStatus = document.getElementById("vaStatus");
    const vaUserBox = document.getElementById("vaUserBox");
    const vaUserLabel = document.getElementById("vaUserLabel");
    const vaUserText = document.getElementById("vaUserText");
    const vaReplyLabel = document.getElementById("vaReplyLabel");
    const vaReplyText = document.getElementById("vaReplyText");
    const vaModuleLink = document.getElementById("vaModuleLink");
    const vaStartBtn = document.getElementById("vaStartBtn");
    const vaStopBtn = document.getElementById("vaStopBtn");
    const vaRepeatBtn = document.getElementById("vaRepeatBtn");
    const vaSpeakKnBtn = document.getElementById("vaSpeakKnBtn");
    const vaStopSpeakBtn = document.getElementById("vaStopSpeakBtn");
    const vaTextForm = document.getElementById("vaTextForm");
    const vaTextInput = document.getElementById("vaTextInput");
    const vaSendBtn = document.getElementById("vaSendBtn");
    const vaCloseBtn = document.getElementById("vaCloseBtn");

    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    const hasSpeechSynthesis = "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";
    let cachedVoices = [];
    let activeAudio = null;
    let recognition = null;
    let isListening = false;
    let lastTopicId = null;
    let lastQuery = "";
    let hasAnswered = false;

    function refreshVoices() {
      if (!hasSpeechSynthesis) return [];
      try {
        cachedVoices = window.speechSynthesis.getVoices() || [];
      } catch (e) {
        cachedVoices = [];
      }
      return cachedVoices;
    }

    if (hasSpeechSynthesis) {
      refreshVoices();
      if (typeof window.speechSynthesis.addEventListener === "function") {
        window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
      } else {
        window.speechSynthesis.onvoiceschanged = refreshVoices;
      }
    }

    async function playCloudKannadaTts(text) {
      const s = vaStrings.kn;
      vaStatus.textContent = s.statusKnLoading;
      if (vaSpeakKnBtn) vaSpeakKnBtn.disabled = true;

      try {
        const resp = await fetch("/api/tts-kannada", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: text })
        });
        const data = await resp.json().catch(function () { return {}; });

        if (!resp.ok) {
          vaStatus.textContent = data && data.setupRequired ? s.statusKnSetupMissing : s.statusKnCloudError;
          return;
        }

        if (!data || !data.audioContent) {
          vaStatus.textContent = s.statusKnCloudError;
          return;
        }

        stopSpeaking();
        const mime = data.mimeType || "audio/mpeg";
        activeAudio = new Audio("data:" + mime + ";base64," + data.audioContent);
        vaStatus.textContent = s.statusKnPlaying;
        activeAudio.onended = function () {
          activeAudio = null;
          vaStatus.textContent = vaStrings[getLang()].statusReady;
        };
        activeAudio.onerror = function () {
          activeAudio = null;
          vaStatus.textContent = s.statusKnCloudError;
        };
        await activeAudio.play();
      } catch (err) {
        vaStatus.textContent = s.statusKnSetupMissing;
      } finally {
        if (vaSpeakKnBtn) vaSpeakKnBtn.disabled = false;
      }
    }

    function speakText(text, forceLang) {
      const lang = forceLang || getLang();
      const s = vaStrings[lang];
      if (!text) return;

      stopSpeaking();

      const voices = refreshVoices();
      const chosenVoice = hasSpeechSynthesis ? selectVoiceForLang(voices, lang) : null;

      // For Kannada: use genuine browser kn-IN voice if available; otherwise use server-side cloud TTS (never English voice)
      if (lang === "kn") {
        if (chosenVoice && hasSpeechSynthesis) {
          try {
            const utterance = new window.SpeechSynthesisUtterance(text);
            utterance.lang = "kn-IN";
            utterance.rate = 0.94;
            utterance.voice = chosenVoice;
            vaStatus.textContent = s.statusKnPlaying;
            utterance.onend = function () {
              vaStatus.textContent = vaStrings[getLang()].statusReady;
            };
            window.speechSynthesis.speak(utterance);
            return;
          } catch (e) {
            // Fall through to cloud TTS
          }
        }
        playCloudKannadaTts(text);
        return;
      }

      if (!hasSpeechSynthesis) {
        vaStatus.textContent = s.statusNoTts;
        return;
      }

      try {
        const utterance = new window.SpeechSynthesisUtterance(text);
        utterance.lang = "en-IN";
        utterance.rate = 0.94;
        if (chosenVoice) {
          utterance.voice = chosenVoice;
        }
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        vaStatus.textContent = s.statusNoTts;
      }
    }

    function stopSpeaking() {
      if (activeAudio) {
        try {
          activeAudio.pause();
          activeAudio.currentTime = 0;
        } catch (e) {}
        activeAudio = null;
      }
      if (hasSpeechSynthesis) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {
          // Ignore
        }
      }
    }

    function applyReplyToUI(result) {
      vaReplyText.textContent = result.text;
      if (result.linkPage && result.linkLabel) {
        vaModuleLink.href = resolvePagePath(result.linkPage);
        vaModuleLink.textContent = result.linkLabel;
        vaModuleLink.style.display = "inline-block";
      } else {
        vaModuleLink.style.display = "none";
      }
    }

    function handleQuestion(questionText, topicId, shouldSpeak) {
      const lang = getLang();
      const s = vaStrings[lang];
      lastQuery = questionText;
      lastTopicId = topicId || null;
      hasAnswered = true;

      vaUserBox.style.display = "block";
      vaUserText.textContent = questionText;

      const result = matchAnswer(questionText, topicId, lang);
      applyReplyToUI(result);
      vaStatus.classList.remove("listening");
      vaStatus.textContent = s.statusReady;

      if (shouldSpeak) {
        speakText(result.text);
      }
    }

    function renderAssistantUI() {
      const lang = getLang();
      const s = vaStrings[lang];

      vaFabText.textContent = s.fabLabel;
      fab.setAttribute("aria-label", s.fabAria);
      vaTitle.textContent = s.title;
      vaSubtitle.textContent = s.subtitle;
      vaDisclaimer.textContent = s.disclaimer;
      vaChipsLabel.textContent = s.chipsLabel;
      vaUserLabel.textContent = s.youAsked;
      vaReplyLabel.textContent = s.assistantReply;
      vaStartBtn.textContent = s.startMic;
      vaStopBtn.textContent = s.stopMic;
      if (vaSpeakKnBtn) {
        vaSpeakKnBtn.textContent = s.speakKn;
        vaSpeakKnBtn.style.display = lang === "kn" ? "inline-flex" : "none";
      }
      vaRepeatBtn.textContent = s.repeatSpeak;
      vaStopSpeakBtn.textContent = s.stopSpeak;
      vaTextInput.setAttribute("placeholder", s.inputPlaceholder);
      vaSendBtn.textContent = s.sendBtn;

      panel.querySelectorAll(".va-lang-btn").forEach(function (btn) {
        const isMatch = btn.getAttribute("data-va-lang") === lang;
        btn.classList.toggle("active", isMatch);
        btn.setAttribute("aria-pressed", String(isMatch));
      });

      if (!SpeechRecognitionAPI) {
        vaStartBtn.disabled = true;
        vaStopBtn.disabled = true;
        vaStatus.textContent = s.statusUnsupported;
      } else if (!isListening) {
        vaStartBtn.disabled = false;
        vaStopBtn.disabled = true;
        vaStatus.textContent = lang === "kn" ? s.statusKnSttNote : s.statusReady;
      }

      if (!hasAnswered) {
        vaReplyText.textContent = s.welcomeMsg;
        vaModuleLink.style.display = "none";
      } else {
        applyReplyToUI(matchAnswer(lastQuery, lastTopicId, lang));
      }

      vaChips.innerHTML = "";
      s.chips.forEach(function (chip) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "va-chip";
        btn.textContent = chip.label;
        btn.addEventListener("click", function () {
          handleQuestion(chip.label, chip.id, true);
        });
        vaChips.appendChild(btn);
      });
    }

    function startListening() {
      const lang = getLang();
      const s = vaStrings[lang];

      if (!SpeechRecognitionAPI) {
        vaStatus.textContent = s.statusUnsupported;
        vaTextInput.focus();
        return;
      }

      stopSpeaking();

      try {
        recognition = new SpeechRecognitionAPI();
        recognition.lang = lang === "kn" ? "kn-IN" : "en-IN";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = function () {
          isListening = true;
          vaStartBtn.disabled = true;
          vaStopBtn.disabled = false;
          vaStatus.classList.add("listening");
          vaStatus.textContent = s.statusListening;
        };

        recognition.onresult = function (event) {
          const transcript = event.results && event.results[0] && event.results[0][0]
            ? event.results[0][0].transcript
            : "";
          if (transcript) {
            handleQuestion(transcript, null, true);
          }
        };

        recognition.onerror = function (event) {
          isListening = false;
          vaStartBtn.disabled = false;
          vaStopBtn.disabled = true;
          vaStatus.classList.remove("listening");

          if (event.error === "not-allowed" || event.error === "service-not-allowed") {
            vaStatus.textContent = s.statusDenied;
            vaTextInput.focus();
          } else if (event.error === "language-not-supported") {
            vaStatus.textContent = s.statusKnSttNote || s.statusUnsupported;
            vaTextInput.focus();
          } else if (event.error === "no-speech") {
            vaStatus.textContent = s.statusNoSpeech;
          } else {
            vaStatus.textContent = s.statusError;
          }
        };

        recognition.onend = function () {
          isListening = false;
          if (SpeechRecognitionAPI) {
            vaStartBtn.disabled = false;
          }
          vaStopBtn.disabled = true;
          vaStatus.classList.remove("listening");
        };

        recognition.start();
      } catch (e) {
        isListening = false;
        vaStartBtn.disabled = false;
        vaStopBtn.disabled = true;
        vaStatus.textContent = s.statusUnsupported;
        vaTextInput.focus();
      }
    }

    function stopListening() {
      if (recognition && isListening) {
        try {
          recognition.stop();
        } catch (e) {
          // Ignore
        }
      }
      isListening = false;
      vaStartBtn.disabled = !SpeechRecognitionAPI;
      vaStopBtn.disabled = true;
      vaStatus.classList.remove("listening");
      vaStatus.textContent = vaStrings[getLang()].statusReady;
    }

    function togglePanel(forceOpen) {
      const nextOpen = typeof forceOpen === "boolean" ? forceOpen : !panel.classList.contains("open");
      panel.classList.toggle("open", nextOpen);
      fab.setAttribute("aria-expanded", String(nextOpen));
      if (!nextOpen) {
        stopListening();
        stopSpeaking();
      }
    }

    fab.addEventListener("click", function () {
      togglePanel();
    });

    vaCloseBtn.addEventListener("click", function () {
      togglePanel(false);
      fab.focus();
    });

    panel.querySelectorAll(".va-lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        stopSpeaking();
        if (isListening) stopListening();
        setAssistantLang(btn.getAttribute("data-va-lang"));
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && panel.classList.contains("open")) {
        togglePanel(false);
        fab.focus();
      }
    });

    vaStartBtn.addEventListener("click", startListening);
    vaStopBtn.addEventListener("click", stopListening);
    if (vaSpeakKnBtn) {
      vaSpeakKnBtn.addEventListener("click", function () {
        speakText(vaReplyText.textContent, "kn");
      });
    }
    vaRepeatBtn.addEventListener("click", function () {
      speakText(vaReplyText.textContent);
    });
    vaStopSpeakBtn.addEventListener("click", stopSpeaking);

    vaTextForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const val = vaTextInput.value.trim();
      if (!val) return;
      vaTextInput.value = "";
      handleQuestion(val, null, true);
    });

    document.addEventListener("cyberSafety:langChange", function () {
      stopSpeaking();
      if (isListening) {
        stopListening();
      }
      renderAssistantUI();
    });

    renderAssistantUI();
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", initVoiceAssistant);
  }

  return {
    selectVoiceForLang: selectVoiceForLang,
    matchAnswer: matchAnswer
  };
});
