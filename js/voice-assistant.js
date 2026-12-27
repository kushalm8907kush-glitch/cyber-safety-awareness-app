/**
 * CyberGuard India - Bilingual Interactive Voice Assistant (English & Kannada)
 * Uses Web Speech API (SpeechRecognition / webkitSpeechRecognition & SpeechSynthesis)
 * with full text-input fallback when speech recognition is unavailable or denied.
 */

(function () {
  "use strict";

  const vaStrings = {
    en: {
      fabLabel: "Voice Assistant",
      fabAria: "Open Cyber Safety Voice Assistant",
      title: "CyberGuard Voice Assistant",
      subtitle: "Ask in English or Kannada",
      disclaimer: "Educational information only — not an official cybercrime reporting service. For fraud emergencies in India, dial 1930 or visit cybercrime.gov.in.",
      chipsLabel: "Quick Topics (Tap or Speak):",
      youAsked: "You Asked",
      assistantReply: "Assistant Response",
      welcomeMsg: "Hello! Tap 'Start Listening' to ask about UPI fraud, OTP scams, phishing links, online shopping fraud, social media hacking, payment safety, or reporting cybercrime (1930).",
      startMic: "Start Listening",
      stopMic: "Stop Listening",
      stopSpeak: "Stop Audio",
      replaySpeak: "Speak Answer",
      inputPlaceholder: "Type your cyber safety question...",
      sendBtn: "Ask",
      statusReady: "Ready. Tap Start Listening or type below.",
      statusListening: "Listening... Speak your question clearly.",
      statusUnsupported: "Microphone speech recognition is not supported in this browser. Please type your question below.",
      statusDenied: "Microphone permission was denied. Please use the text box below to ask your question.",
      statusNoSpeech: "No speech was detected. Please try again or type your question below.",
      statusError: "Could not hear clearly. Please try again or type your question below.",
      chips: [
        { id: "upi", label: "UPI Fraud" },
        { id: "otp", label: "OTP Scams" },
        { id: "phishing", label: "Phishing Links" },
        { id: "shopping", label: "Shopping Fraud" },
        { id: "social", label: "Social Media Hacking" },
        { id: "payment", label: "Payment Safety" },
        { id: "report", label: "Report Fraud (1930)" }
      ]
    },
    kn: {
      fabLabel: "ಧ್ವನಿ ಸಹಾಯಕ",
      fabAria: "ಸೈಬರ್ ಸುರಕ್ಷತಾ ಧ್ವನಿ ಸಹಾಯಕವನ್ನು ತೆರೆಯಿರಿ",
      title: "ಸೈಬರ್‌ಗಾರ್ಡ್ ಧ್ವನಿ ಸಹಾಯಕ",
      subtitle: "ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕೇಳಿ",
      disclaimer: "ಇದು ಶೈಕ್ಷಣಿಕ ಮಾಹಿತಿಗಾಗಿ ಮಾತ್ರ — ಅಧಿಕೃತ ಸೈಬರ್ ಅಪರಾಧ ದೂರು ಸೇವೆಯಲ್ಲ. ಆರ್ಥಿಕ ವಂಚನೆಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿಗಾಗಿ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ cybercrime.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ.",
      chipsLabel: "ತ್ವರಿತ ವಿಷಯಗಳು (ಒತ್ತಿ ಅಥವಾ ಮಾತನಾಡಿ):",
      youAsked: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ",
      assistantReply: "ಸಹಾಯಕರ ಉತ್ತರ",
      welcomeMsg: "ನಮಸ್ಕಾರ! UPI ವಂಚನೆ, OTP ಮೋಸ, ಫಿಶಿಂಗ್ ಲಿಂಕ್‌ಗಳು, ಆನ್‌ಲೈನ್ ಶಾಪಿಂಗ್ ವಂಚನೆ, ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಹ್ಯಾಕಿಂಗ್, ಪಾವತಿ ಸುರಕ್ಷತೆ ಅಥವಾ 1930 ದೂರು ಬಗ್ಗೆ ಕೇಳಲು 'ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ' ಒತ್ತಿರಿ.",
      startMic: "ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ",
      stopMic: "ನಿಲ್ಲಿಸಿ",
      stopSpeak: "ಧ್ವನಿ ನಿಲ್ಲಿಸಿ",
      replaySpeak: "ಉತ್ತರ ಕೇಳಿ",
      inputPlaceholder: "ನಿಮ್ಮ ಸೈಬರ್ ಸುರಕ್ಷತಾ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ...",
      sendBtn: "ಕೇಳಿ",
      statusReady: "ಸಿದ್ಧವಾಗಿದೆ. ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ ಒತ್ತಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
      statusListening: "ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ... ದಯವಿಟ್ಟು ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ.",
      statusUnsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮೈಕ್ರೊಫೋನ್ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
      statusDenied: "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಕೆಳಗಿನ ಪಠ್ಯ ಪೆಟ್ಟಿಗೆಯನ್ನು ಬಳಸಿ.",
      statusNoSpeech: "ಯಾವುದೇ ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
      statusError: "ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
      chips: [
        { id: "upi", label: "UPI ವಂಚನೆ" },
        { id: "otp", label: "OTP ಮೋಸ" },
        { id: "phishing", label: "ಫಿಶಿಂಗ್ ಲಿಂಕ್" },
        { id: "shopping", label: "ಶಾಪಿಂಗ್ ವಂಚನೆ" },
        { id: "social", label: "ಸಾಮಾಜಿಕ ಜಾಲತಾಣ" },
        { id: "payment", label: "ಪಾವತಿ ಸುರಕ್ಷತೆ" },
        { id: "report", label: "ದೂರು ನೀಡಿ (1930)" }
      ]
    }
  };

  const knowledgeBase = [
    {
      id: "upi",
      keywords: ["upi", "qr", "collect", "pin", "gpay", "phonepe", "paytm", "ಯುಪಿಐ", "ಕ್ಯೂಆರ್", "ಪಿನ್", "ಪಾವತಿ ವಂಚನೆ"],
      en: "UPI Fraud Alert: Remember that a UPI PIN is ONLY used to send money, never to receive money. Never scan a QR code or approve an unknown 'Collect / Pay' request to receive a refund or prize. Always verify the receiver's name on screen before entering your PIN.",
      kn: "UPI ವಂಚನೆ ಎಚ್ಚರಿಕೆ: ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ UPI PIN ಬೇಕಾಗುತ್ತದೆ, ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ PIN ಅಥವಾ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಅಗತ್ಯವಿಲ್ಲ. ಮರುಪಾವತಿ ಅಥವಾ ಬಹುಮಾನದ ಹೆಸರಿನಲ್ಲಿ ಬರುವ ಅಪರಿಚಿತ 'Collect / Pay' ವಿನಂತಿಗಳನ್ನು ತಿರಸ್ಕರಿಸಿ. PIN ಹಾಕುವ ಮೊದಲು ಸ್ವೀಕರಿಸುವವರ ಹೆಸರನ್ನು ಪರಿಶೀಲಿಸಿ."
    },
    {
      id: "otp",
      keywords: ["otp", "one time", "cvv", "kyc", "anydesk", "teamviewer", "ಓಟಿಪಿ", "ಒಟಿಪಿ", "ಕೆವೈಸಿ"],
      en: "OTP Scam Protection: Never share your 4 or 6-digit OTP, ATM PIN, or card CVV with anyone—even if the caller claims to be from your bank, RBI, police, or a courier company. Also never install screen-sharing apps like AnyDesk or TeamViewer on a stranger's request.",
      kn: "OTP ವಂಚನೆ ರಕ್ಷಣೆ: ಬ್ಯಾಂಕ್, RBI, ಪೊಲೀಸ್ ಅಥವಾ ಕೊರಿಯರ್ ಸಿಬ್ಬಂದಿ ಎಂದು ಹೇಳಿಕೊಂಡರೂ ಯಾರಿಗೂ ನಿಮ್ಮ OTP, ATM PIN ಅಥವಾ CVV ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಅಪರಿಚಿತರ ಮಾತಿನಂತೆ AnyDesk ಅಥವಾ TeamViewer ನಂತಹ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್‌ಗಳನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ."
    },
    {
      id: "phishing",
      keywords: ["phish", "link", "url", "sms", "email", "message", "fake website", "ಫಿಶಿಂಗ್", "ಲಿಂಕ್", "ಸಂದೇಶ", "ಮೆಸೇಜ್"],
      en: "Phishing Links Warning: Scammers send urgent SMS or WhatsApp messages claiming your bank account, SIM, or electricity will be blocked today, with a shortened or look-alike link. Never click such links. Always check the official website URL directly.",
      kn: "ಫಿಶಿಂಗ್ ಲಿಂಕ್‌ಗಳ ಎಚ್ಚರಿಕೆ: ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ, ಸಿಮ್ ಅಥವಾ ವಿದ್ಯುತ್ ಇಂದೇ ಸ್ಥಗಿತಗೊಳ್ಳುತ್ತದೆ ಎಂದು ಹೆದರಿಸಿ ವಂಚಕರು ನಕಲಿ ಲಿಂಕ್‌ಗಳನ್ನು ಕಳುಹಿಸುತ್ತಾರೆ. ಅಂತಹ ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ. ಯಾವಾಗಲೂ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸವನ್ನು ಪರಿಶೀಲಿಸಿ."
    },
    {
      id: "shopping",
      keywords: ["shop", "shopping", "olx", "amazon", "flipkart", "order", "delivery", "parcel", "ಶಾಪಿಂಗ್", "ಖರೀದಿ", "ಪಾರ್ಸೆಲ್", "ಆರ್ಡರ್"],
      en: "Online Shopping Fraud Safety: Avoid unknown websites offering huge discounts (like 80% off) via social media ads. Check website reviews, look for HTTPS, avoid paying advance fees via personal UPI on classifieds like OLX, and never share an OTP unless the parcel is physically in your hand.",
      kn: "ಆನ್‌ಲೈನ್ ಶಾಪಿಂಗ್ ವಂಚನೆ ಸುರಕ್ಷತೆ: ಸಾಮಾಜಿಕ ಜಾಲತಾಣಗಳಲ್ಲಿ 80% ರಿಯಾಯಿತಿ ತೋರಿಸುವ ಅಪರಿಚಿತ ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ನಂಬಬೇಡಿ. OLX ನಂತಹ ಸೈಟ್‌ಗಳಲ್ಲಿ ಮುಂಗಡ ಹಣ ಕಳುಹಿಸಬೇಡಿ ಮತ್ತು ಪಾರ್ಸೆಲ್ ನಿಮ್ಮ ಕೈಗೆ ಬಂದಾಗ ಮಾತ್ರ ಡೆಲಿವರಿ OTP ನೀಡಿ."
    },
    {
      id: "social",
      keywords: ["social", "instagram", "facebook", "whatsapp", "hack", "profile", "impersonat", "ಸಾಮಾಜಿಕ", "ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್", "ಫೇಸ್‌ಬುಕ್", "ವಾಟ್ಸಾಪ್", "ಹ್ಯಾಕ್", "ಪ್ರೊಫೈಲ್"],
      en: "Social Media Account Safety: Turn on Two-Factor Authentication (2FA) on WhatsApp, Instagram, and Facebook. Keep your profile private, never click 'who viewed your profile' links, and if a friend's account messages asking for urgent money, call them on their saved phone number first.",
      kn: "ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಸುರಕ್ಷತೆ: WhatsApp, Instagram ಮತ್ತು Facebook ನಲ್ಲಿ Two-Factor Authentication (2FA) ಆನ್ ಮಾಡಿ. ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಅನ್ನು Private ಆಗಿಡಿ. ಸ್ನೇಹಿತರ ಖಾತೆಯಿಂದ ತುರ್ತು ಹಣ ಕೇಳುವ ಮೆಸೇಜ್ ಬಂದರೆ, ಮೊದಲು ಅವರ ಹಳೆಯ ಫೋನ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."
    },
    {
      id: "payment",
      keywords: ["payment", "bank", "net banking", "card", "wifi", "safe", "transaction", "ಬ್ಯಾಂಕ್", "ಪಾವತಿ", "ಕಾರ್ಡ್", "ಸುರಕ್ಷತೆ"],
      en: "Digital Payment Safety: Always use official banking apps on mobile data or trusted home Wi-Fi—never on public Wi-Fi. Set daily UPI and card transaction limits, enable SMS/email alerts, and never trust a payment screenshot without checking your actual bank balance.",
      kn: "ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತೆ: ಯಾವಾಗಲೂ ಮೊಬೈಲ್ ಡೇಟಾ ಅಥವಾ ಮನೆಯ Wi-Fi ನಲ್ಲಿ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ಬಳಸಿ—ಸಾರ್ವಜನಿಕ Wi-Fi ಬೇಡ. ದೈನಂದಿನ UPI/ಕಾರ್ಡ್ ಮಿತಿ ನಿಗದಿಪಡಿಸಿ, SMS ಎಚ್ಚರಿಕೆ ಆನ್ ಮಾಡಿ ಮತ್ತು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಬ್ಯಾಲೆನ್ಸ್ ನೋಡದೆ ಕೇವಲ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ನಂಬಬೇಡಿ."
    },
    {
      id: "report",
      keywords: ["report", "1930", "cybercrime", "police", "complaint", "helpline", "victim", "lost money", "ದೂರು", "ಪೊಲೀಸ್", "ಸಹಾಯವಾಣಿ", "ಹಣ ಹೋದರೆ"],
      en: "Reporting Cybercrime in India: Act within the 'Golden Hour' immediately. Dial 1930 (National Cyber Financial Fraud Helpline) to help freeze the fraudulent money trail, and file a formal complaint at https://cybercrime.gov.in/. Keep screenshots and your transaction ID (UTR) ready.",
      kn: "ಭಾರತದಲ್ಲಿ ಸೈಬರ್ ಅಪರಾಧ ದೂರು: ವಂಚನೆಯಾದ ತಕ್ಷಣ 'ಗೋಲ್ಡನ್ ಅವರ್' ಒಳಗೆ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ. ಹಣವನ್ನು ತಡೆಯಲು ತಕ್ಷಣ 1930 (ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಸಹಾಯವಾಣಿ) ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು https://cybercrime.gov.in/ ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ. ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಮತ್ತು UTR ವಹಿವಾಟು ಸಂಖ್ಯೆಯನ್ನು ಸಿದ್ಧವಾಗಿಡಿ."
    }
  ];

  const fallbackReply = {
    en: "I can help with educational tips on UPI fraud, OTP scams, phishing links, online shopping fraud, social media hacking, payment safety, and reporting cybercrime (1930 / cybercrime.gov.in). Try tapping one of the topic buttons above!",
    kn: "ನಾನು UPI ವಂಚನೆ, OTP ಮೋಸ, ಫಿಶಿಂಗ್ ಲಿಂಕ್‌ಗಳು, ಆನ್‌ಲೈನ್ ಶಾಪಿಂಗ್ ವಂಚನೆ, ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಹ್ಯಾಕಿಂಗ್, ಪಾವತಿ ಸುರಕ್ಷತೆ ಮತ್ತು ಸೈಬರ್ ದೂರು (1930 / cybercrime.gov.in) ಬಗ್ಗೆ ಶೈಕ್ಷಣಿಕ ಮಾಹಿತಿ ನೀಡಬಲ್ಲೆ. ದಯವಿಟ್ಟು ಮೇಲಿನ ವಿಷಯ ಬಟನ್‌ಗಳಲ್ಲಿ ಒಂದನ್ನು ಒತ್ತಿರಿ!"
  };

  function getLang() {
    return window.CyberI18n ? window.CyberI18n.getLang() : "en";
  }

  function matchAnswer(queryText, topicId) {
    const lang = getLang();
    if (topicId) {
      const exact = knowledgeBase.find(function (item) {
        return item.id === topicId;
      });
      if (exact) return exact[lang];
    }

    const q = (queryText || "").toLowerCase();
    for (let i = 0; i < knowledgeBase.length; i += 1) {
      const entry = knowledgeBase[i];
      for (let j = 0; j < entry.keywords.length; j += 1) {
        if (q.indexOf(entry.keywords[j].toLowerCase()) !== -1) {
          return entry[lang];
        }
      }
    }
    return fallbackReply[lang];
  }

  function initVoiceAssistant() {
    // Inject Floating Action Button & Popup Panel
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
        <button type="button" id="vaCloseBtn" class="va-close-btn" aria-label="Close Voice Assistant">&times;</button>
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
        </div>
      </div>

      <div class="va-footer">
        <div class="va-mic-controls">
          <button type="button" id="vaStartBtn" class="va-btn va-btn-start"></button>
          <button type="button" id="vaStopBtn" class="va-btn va-btn-stop" disabled></button>
          <button type="button" id="vaSpeakBtn" class="va-btn va-btn-speak"></button>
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
    const vaStartBtn = document.getElementById("vaStartBtn");
    const vaStopBtn = document.getElementById("vaStopBtn");
    const vaSpeakBtn = document.getElementById("vaSpeakBtn");
    const vaTextForm = document.getElementById("vaTextForm");
    const vaTextInput = document.getElementById("vaTextInput");
    const vaSendBtn = document.getElementById("vaSendBtn");
    const vaCloseBtn = document.getElementById("vaCloseBtn");

    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    const hasSpeechSynthesis = "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";
    let recognition = null;
    let isListening = false;
    let lastTopicId = null;
    let lastQuery = "";
    let hasAnswered = false;

    function speakText(text) {
      if (!hasSpeechSynthesis || !text) return;
      try {
        window.speechSynthesis.cancel();
        const utterance = new window.SpeechSynthesisUtterance(text);
        const lang = getLang();
        utterance.lang = lang === "kn" ? "kn-IN" : "en-IN";
        utterance.rate = 0.96;

        const voices = window.speechSynthesis.getVoices();
        if (voices && voices.length > 0) {
          const preferred = voices.find(function (v) {
            return lang === "kn" ? v.lang.toLowerCase().indexOf("kn") === 0 : v.lang.toLowerCase().indexOf("en-in") === 0;
          }) || voices.find(function (v) {
            return lang === "kn" ? v.lang.toLowerCase().indexOf("kn") !== -1 : v.lang.toLowerCase().indexOf("en") === 0;
          });
          if (preferred) {
            utterance.voice = preferred;
          }
        }
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        // Ignore synthesis errors gracefully
      }
    }

    function stopSpeaking() {
      if (hasSpeechSynthesis) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {
          // Ignore
        }
      }
    }

    function handleQuestion(questionText, topicId, shouldSpeak) {
      const s = vaStrings[getLang()];
      lastQuery = questionText;
      lastTopicId = topicId || null;
      hasAnswered = true;

      vaUserBox.style.display = "block";
      vaUserText.textContent = questionText;

      const reply = matchAnswer(questionText, topicId);
      vaReplyText.textContent = reply;
      vaStatus.classList.remove("listening");
      vaStatus.textContent = s.statusReady;

      if (shouldSpeak) {
        speakText(reply);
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
      vaSpeakBtn.textContent = s.replaySpeak;
      vaTextInput.setAttribute("placeholder", s.inputPlaceholder);
      vaSendBtn.textContent = s.sendBtn;

      if (!SpeechRecognitionAPI) {
        vaStartBtn.disabled = true;
        vaStopBtn.disabled = true;
        vaStatus.textContent = s.statusUnsupported;
      } else if (!isListening) {
        vaStartBtn.disabled = false;
        vaStopBtn.disabled = true;
        vaStatus.textContent = s.statusReady;
      }

      if (!hasAnswered) {
        vaReplyText.textContent = s.welcomeMsg;
      } else if (lastTopicId) {
        vaReplyText.textContent = matchAnswer(lastQuery, lastTopicId);
      } else {
        vaReplyText.textContent = matchAnswer(lastQuery, null);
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

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && panel.classList.contains("open")) {
        togglePanel(false);
        fab.focus();
      }
    });

    vaStartBtn.addEventListener("click", startListening);
    vaStopBtn.addEventListener("click", stopListening);
    vaSpeakBtn.addEventListener("click", function () {
      if (hasSpeechSynthesis && window.speechSynthesis.speaking) {
        stopSpeaking();
      } else {
        speakText(vaReplyText.textContent);
      }
    });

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

  document.addEventListener("DOMContentLoaded", initVoiceAssistant);
})();
