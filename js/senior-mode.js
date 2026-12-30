/**
 * CyberGuard India - Senior Citizen Protection Mode
 * Voice-guided lessons, suspicious message simulator, trusted family contact
 * shortcut (with explicit consent), and audio playback in English & Kannada.
 */

(function () {
  "use strict";

  const FAMILY_STORAGE_KEY = "cyberSafetyFamilyContact";
  const hasSpeech = "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";

  function getLang() {
    return window.CyberI18n ? window.CyberI18n.getLang() : "en";
  }

  function speakText(text) {
    if (!hasSpeech || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new window.SpeechSynthesisUtterance(text);
      const lang = getLang();
      utterance.lang = lang === "kn" ? "kn-IN" : "en-IN";
      utterance.rate = 0.92; // Slightly slower, clearer pace for seniors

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

  function stopAudio() {
    if (hasSpeech) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        // Ignore
      }
    }
  }

  // 7 Separate Lessons for Senior Citizens
  const lessons = [
    {
      id: "bank-calls",
      en: {
        tag: "Lesson 1",
        title: "Fake Bank Calls",
        summary: "Scammers call pretending to be your bank manager or RBI officer. They say your ATM card or account will be blocked unless you confirm your details.",
        example: "Example: \"Sir, I am calling from SBI head office. Your debit card is expiring today. Tell me your 16-digit card number.\"",
        rule: "What to do: Hang up immediately. Real banks never ask for card numbers, CVV, or PINs on phone calls.",
        listenBtn: "🔊 Listen to Lesson"
      },
      kn: {
        tag: "ಪಾಠ 1",
        title: "ನಕಲಿ ಬ್ಯಾಂಕ್ ಕರೆಗಳು",
        summary: "ವಂಚಕರು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಮ್ಯಾನೇಜರ್ ಅಥವಾ RBI ಅಧಿಕಾರಿ ಎಂದು ನಟಿಸಿ ಕರೆ ಮಾಡುತ್ತಾರೆ. ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಖಚಿತಪಡಿಸದಿದ್ದರೆ ATM ಕಾರ್ಡ್ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ ಎಂದು ಹೆದರಿಸುತ್ತಾರೆ.",
        example: "ಉದಾಹರಣೆ: \"ಸರ್, ನಾನು SBI ಕಚೇರಿಯಿಂದ ಕರೆ ಮಾಡುತ್ತಿದ್ದೇನೆ. ನಿಮ್ಮ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಇಂದೇ ಮುಗಿಯುತ್ತಿದೆ, 16-ಅಂಕಿಯ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ ಹೇಳಿ.\"",
        rule: "ಏನು ಮಾಡಬೇಕು: ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ. ನಿಜವಾದ ಬ್ಯಾಂಕ್‌ಗಳು ಫೋನ್ ಕರೆಯಲ್ಲಿ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ, CVV ಅಥವಾ PIN ಕೇಳುವುದಿಲ್ಲ.",
        listenBtn: "🔊 ಪಾಠವನ್ನು ಕೇಳಿ"
      }
    },
    {
      id: "otp-fraud",
      tagColor: "tag-danger",
      en: {
        tag: "Lesson 2",
        title: "OTP Fraud",
        summary: "An OTP (One-Time Password) is a secret lock key sent to your phone. If you read it to a stranger, they can take money out of your bank account.",
        example: "Example: \"We sent a 6-digit code by mistake. Please tell us the OTP so we can cancel the wrong order.\"",
        rule: "What to do: NEVER share any OTP with anyone on a call or message—even if they sound polite or urgent.",
        listenBtn: "🔊 Listen to Lesson"
      },
      kn: {
        tag: "ಪಾಠ 2",
        title: "OTP ವಂಚನೆ",
        summary: "OTP (ಒನ್-ಟೈಮ್ ಪಾಸ್‌ವರ್ಡ್) ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಬರುವ ರಹಸ್ಯ ಕೀಲಿಕೈ ಆಗಿದೆ. ನೀವು ಅದನ್ನು ಅಪರಿಚಿತರಿಗೆ ಹೇಳಿದರೆ, ಅವರು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯಿಂದ ಹಣ ತೆಗೆಯಬಹುದು.",
        example: "ಉದಾಹರಣೆ: \"ತಪ್ಪಾಗಿ 6-ಅಂಕಿಯ ಕೋಡ್ ಬಂದಿದೆ. ತಪ್ಪು ಆರ್ಡರ್ ರದ್ದು ಮಾಡಲು ದಯವಿಟ್ಟು OTP ಹೇಳಿ.\"",
        rule: "ಏನು ಮಾಡಬೇಕು: ಕರೆ ಅಥವಾ ಸಂದೇಶದಲ್ಲಿ ಯಾರಿಗೂ OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
        listenBtn: "🔊 ಪಾಠವನ್ನು ಕೇಳಿ"
      }
    },
    {
      id: "upi-fraud",
      en: {
        tag: "Lesson 3",
        title: "UPI Payment Fraud",
        summary: "On Google Pay, PhonePe, or Paytm, your UPI PIN is ONLY used to send money out of your bank—never to receive money.",
        example: "Example: \"Scan this QR code and enter your UPI PIN to receive ₹5,000 pension bonus.\"",
        rule: "What to do: Never scan a QR code or enter your UPI PIN when someone promises to send you money.",
        listenBtn: "🔊 Listen to Lesson"
      },
      kn: {
        tag: "ಪಾಠ 3",
        title: "UPI ಪಾವತಿ ವಂಚನೆ",
        summary: "Google Pay, PhonePe ಅಥವಾ Paytm ನಲ್ಲಿ, ಹಣವನ್ನು ಹೊರಗೆ ಕಳುಹಿಸಲು ಮಾತ್ರ UPI PIN ಬಳಸಲಾಗುತ್ತದೆ—ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಬೇಕಾಗಿಲ್ಲ.",
        example: "ಉದಾಹರಣೆ: \"₹5,000 ಪಿಂಚಣಿ ಬೋನಸ್ ಪಡೆಯಲು ಈ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ನಿಮ್ಮ UPI PIN ಹಾಕಿ.\"",
        rule: "ಏನು ಮಾಡಬೇಕು: ಯಾರಾದರೂ ಹಣ ಕಳುಹಿಸುತ್ತೇನೆ ಎಂದು ಹೇಳಿದಾಗ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ ಅಥವಾ UPI PIN ಹಾಕಬೇಡಿ.",
        listenBtn: "🔊 ಪಾಠವನ್ನು ಕೇಳಿ"
      }
    },
    {
      id: "fake-kyc",
      en: {
        tag: "Lesson 4",
        title: "Fake KYC Updates",
        summary: "Fraudsters send SMS or WhatsApp links saying your bank KYC or SIM card will stop working today unless you click a link.",
        example: "Example: \"Your bank KYC expired. Click http://kyc-update-now[.]in to avoid account freeze.\"",
        rule: "What to do: Never click unknown KYC links. Visit your bank branch directly if KYC is needed.",
        listenBtn: "🔊 Listen to Lesson"
      },
      kn: {
        tag: "ಪಾಠ 4",
        title: "ನಕಲಿ KYC ಅಪ್‌ಡೇಟ್‌ಗಳು",
        summary: "ನೀವು ಲಿಂಕ್ ಒತ್ತದಿದ್ದರೆ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ KYC ಅಥವಾ ಸಿಮ್ ಕಾರ್ಡ್ ಇಂದೇ ನಿಲ್ಲುತ್ತದೆ ಎಂದು ವಂಚಕರು SMS ಅಥವಾ WhatsApp ಸಂದೇಶ ಕಳುಹಿಸುತ್ತಾರೆ.",
        example: "ಉದಾಹರಣೆ: \"ನಿಮ್ಮ ಬ್ಯಾಂಕ್ KYC ಮುಗಿದಿದೆ. ಖಾತೆ ಬ್ಲಾಕ್ ಆಗದಿರಲು http://kyc-update-now[.]in ಕ್ಲಿಕ್ ಮಾಡಿ.\"",
        rule: "ಏನು ಮಾಡಬೇಕು: ಅಪರಿಚಿತ KYC ಲಿಂಕ್‌ಗಳನ್ನು ಒತ್ತಬೇಡಿ. KYC ಅಗತ್ಯವಿದ್ದರೆ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.",
        listenBtn: "🔊 ಪಾಠವನ್ನು ಕೇಳಿ"
      }
    },
    {
      id: "digital-arrest",
      en: {
        tag: "Lesson 5",
        title: "Digital Arrest Scams",
        summary: "Scammers wear fake police uniforms on WhatsApp or Skype video calls and lie that you are under 'digital arrest' for a parcel or Aadhaar crime.",
        example: "Example: \"Stay on this video call and transfer ₹50,000 to prove you are innocent.\"",
        rule: "What to do: Remember there is NO 'digital arrest' in Indian law. Cut the call and tell your family.",
        listenBtn: "🔊 Listen to Lesson"
      },
      kn: {
        tag: "ಪಾಠ 5",
        title: "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ವಂಚನೆಗಳು",
        summary: "ವಂಚಕರು WhatsApp ಅಥವಾ Skype ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ನಕಲಿ ಪೊಲೀಸ್ ಸಮವಸ್ತ್ರ ಧರಿಸಿ, ನೀವು 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಆಗಿದ್ದೀರಿ ಎಂದು ಸುಳ್ಳು ಹೇಳುತ್ತಾರೆ.",
        example: "ಉದಾಹರಣೆ: \"ಈ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿಯೇ ಇರಿ ಮತ್ತು ನಿರಪರಾಧಿ ಎಂದು ಸಾಬೀತುಪಡಿಸಲು ₹50,000 ಕಳುಹಿಸಿ.\"",
        rule: "ಏನು ಮಾಡಬೇಕು: ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಎಂಬುದೇ ಇಲ್ಲ. ಕರೆ ಕಡಿತಗೊಳಿಸಿ ಕುಟುಂಬದವರಿಗೆ ತಿಳಿಸಿ.",
        listenBtn: "🔊 ಪಾಠವನ್ನು ಕೇಳಿ"
      }
    },
    {
      id: "electricity-bill",
      en: {
        tag: "Lesson 6",
        title: "Fake Electricity Bill Messages",
        summary: "A common SMS warns that your home electricity will be disconnected tonight at 9:30 PM because your last bill was not updated.",
        example: "Example: \"Dear Consumer, your power will be cut tonight. Call 98XXXX1234 immediately.\"",
        rule: "What to do: Do not call the mobile number in the SMS. Check your official electricity board app or bill paper.",
        listenBtn: "🔊 Listen to Lesson"
      },
      kn: {
        tag: "ಪಾಠ 6",
        title: "ನಕಲಿ ವಿದ್ಯುತ್ ಬಿಲ್ ಸಂದೇಶಗಳು",
        summary: "ಹಿಂದಿನ ಬಿಲ್ ಅಪ್‌ಡೇಟ್ ಆಗದ ಕಾರಣ ಇಂದು ರಾತ್ರಿ 9:30 ಕ್ಕೆ ನಿಮ್ಮ ಮನೆಯ ವಿದ್ಯುತ್ ಕಡಿತಗೊಳ್ಳುತ್ತದೆ ಎಂದು ನಕಲಿ SMS ಎಚ್ಚರಿಸುತ್ತದೆ.",
        example: "ಉದಾಹರಣೆ: \"ಪ್ರಿಯ ಗ್ರಾಹಕರೇ, ಇಂದು ರಾತ್ರಿ ನಿಮ್ಮ ವಿದ್ಯುತ್ ಕಡಿತಗೊಳ್ಳಲಿದೆ. ತಕ್ಷಣ 98XXXX1234 ಗೆ ಕರೆ ಮಾಡಿ.\"",
        rule: "ಏನು ಮಾಡಬೇಕು: SMS ನಲ್ಲಿರುವ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬೇಡಿ. ನಿಮ್ಮ ಅಧಿಕೃತ ವಿದ್ಯುತ್ ಮಂಡಳಿ ಆ್ಯಪ್ ಅಥವಾ ಬಿಲ್ ಪರಿಶೀಲಿಸಿ.",
        listenBtn: "🔊 ಪಾಠವನ್ನು ಕೇಳಿ"
      }
    },
    {
      id: "lottery-prize",
      en: {
        tag: "Lesson 7",
        title: "Lottery & Prize Scams",
        summary: "Messages claiming you won ₹25 Lakhs in a lucky draw or KBC lottery, and asking you to pay a small 'tax' or 'processing fee' first.",
        example: "Example: \"Congratulations! You won ₹10 Lakhs. Pay ₹2,500 GST fee via UPI to claim your prize.\"",
        rule: "What to do: You cannot win a lottery you never entered. Never pay money to receive a prize.",
        listenBtn: "🔊 Listen to Lesson"
      },
      kn: {
        tag: "ಪಾಠ 7",
        title: "ಲಾಟರಿ ಮತ್ತು ಬಹುಮಾನ ವಂಚನೆಗಳು",
        summary: "ನೀವು ₹25 ಲಕ್ಷ ಲಾಟರಿ ಅಥವಾ KBC ಬಹುಮಾನ ಗೆದ್ದಿದ್ದೀರಿ ಎಂದು ಹೇಳಿ, ಮೊದಲು ಸಣ್ಣ 'ತೆರಿಗೆ' ಅಥವಾ 'ಪ್ರಕ್ರಿಯೆ ಶುಲ್ಕ' ಕಟ್ಟಲು ಕೇಳುವ ಸಂದೇಶಗಳು.",
        example: "ಉದಾಹರಣೆ: \"ಅಭಿನಂದನೆಗಳು! ನೀವು ₹10 ಲಕ್ಷ ಗೆದ್ದಿದ್ದೀರಿ. ಬಹುಮಾನ ಪಡೆಯಲು UPI ಮೂಲಕ ₹2,500 GST ಶುಲ್ಕ ಕಟ್ಟಿ.\"",
        rule: "ಏನು ಮಾಡಬೇಕು: ನೀವು ಭಾಗವಹಿಸದ ಲಾಟರಿಯನ್ನು ಗೆಲ್ಲಲು ಸಾಧ್ಯವಿಲ್ಲ. ಬಹುಮಾನ ಪಡೆಯಲು ಎಂದಿಗೂ ಹಣ ಕಟ್ಟಬೇಡಿ.",
        listenBtn: "🔊 ಪಾಠವನ್ನು ಕೇಳಿ"
      }
    }
  ];

  // Suspicious Message Learning Simulator Scenarios
  const simScenarios = [
    {
      isScam: true,
      en: {
        label: "Message 1 of 5 (SMS)",
        text: "\"BESCOM Alert: Your electricity power will be disconnected tonight at 9:30 PM due to unpaid bill. Call officer immediately on 98110-XXXXX.\"",
        correctMsg: "✓ Correct! This is a SCAM.",
        incorrectMsg: "✕ Careful! This is actually a SCAM.",
        explanation: "Electricity boards never ask you to call a random personal mobile number to avoid disconnection at night. Always check your official bill or app."
      },
      kn: {
        label: "ಸಂದೇಶ 1 / 5 (SMS)",
        text: "\"BESCOM ಎಚ್ಚರಿಕೆ: ಬಾಕಿ ಬಿಲ್ ಕಾರಣದಿಂದ ಇಂದು ರಾತ್ರಿ 9:30 ಕ್ಕೆ ನಿಮ್ಮ ವಿದ್ಯುತ್ ಕಡಿತಗೊಳ್ಳಲಿದೆ. ತಕ್ಷಣ ಅಧಿಕಾರಿಗೆ 98110-XXXXX ನಲ್ಲಿ ಕರೆ ಮಾಡಿ.\"",
        correctMsg: "✓ ಸರಿ! ಇದು ಒಂದು ವಂಚನೆ (SCAM).",
        incorrectMsg: "✕ ಎಚ್ಚರಿಕೆ! ಇದು ನಿಜವಾಗಿಯೂ ಒಂದು ವಂಚನೆ.",
        explanation: "ವಿದ್ಯುತ್ ಮಂಡಳಿಗಳು ರಾತ್ರಿ ಸಂಪರ್ಕ ಕಡಿತ ತಪ್ಪಿಸಲು ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಲು ಹೇಳುವುದಿಲ್ಲ. ಯಾವಾಗಲೂ ಅಧಿಕೃತ ಬಿಲ್ ಪರಿಶೀಲಿಸಿ."
      }
    },
    {
      isScam: false,
      en: {
        label: "Message 2 of 5 (Bank SMS)",
        text: "\"SBI: Rs. 500.00 debited from A/c **4321 on 30-Dec-26 at Pharmacy. Avl Bal: Rs. 14,200.00. If not done by you, call 1800-11-2211.\"",
        correctMsg: "✓ Correct! This is a SAFE informational alert.",
        incorrectMsg: "✕ Actually, this is a SAFE alert.",
        explanation: "This is a normal bank transaction alert after you paid at a pharmacy. Notice it has NO suspicious links and does NOT ask you to share an OTP or PIN."
      },
      kn: {
        label: "ಸಂದೇಶ 2 / 5 (ಬ್ಯಾಂಕ್ SMS)",
        text: "\"SBI: 30-Dec-26 ರಂದು ಫಾರ್ಮಸಿಯಲ್ಲಿ ನಿಮ್ಮ ಖಾತೆ **4321 ನಿಂದ ರೂ. 500.00 ಕಡಿತವಾಗಿದೆ. ಉಳಿದ ಬ್ಯಾಲೆನ್ಸ್: ರೂ. 14,200.00. ನೀವು ಮಾಡದಿದ್ದರೆ 1800-11-2211 ಗೆ ಕರೆ ಮಾಡಿ.\"",
        correctMsg: "✓ ಸರಿ! ಇದು ಸುರಕ್ಷಿತ ಮಾಹಿತಿ ಸಂದೇಶವಾಗಿದೆ.",
        incorrectMsg: "✕ ವಾಸ್ತವವಾಗಿ, ಇದು ಸುರಕ್ಷಿತ ಸಂದೇಶವಾಗಿದೆ.",
        explanation: "ನೀವು ಫಾರ್ಮಸಿಯಲ್ಲಿ ಪಾವತಿಸಿದ ನಂತರ ಬರುವ ಸಾಮಾನ್ಯ ಬ್ಯಾಂಕ್ ಸಂದೇಶವಿದು. ಇದರಲ್ಲಿ ಯಾವುದೇ ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ಇಲ್ಲ ಮತ್ತು OTP ಕೇಳುವುದಿಲ್ಲ."
      }
    },
    {
      isScam: true,
      en: {
        label: "Message 3 of 5 (WhatsApp)",
        text: "\"Congratulations! Your mobile number won ₹25,00,000 in KBC Lucky Draw! Send ₹3,000 processing fee to this UPI ID to receive your prize today.\"",
        correctMsg: "✓ Correct! This is a SCAM.",
        incorrectMsg: "✕ Careful! This is a SCAM.",
        explanation: "Nobody gives away ₹25 Lakhs on WhatsApp. Asking for an advance 'processing fee' to release a prize is always a lottery scam."
      },
      kn: {
        label: "ಸಂದೇಶ 3 / 5 (WhatsApp)",
        text: "\"ಅಭಿನಂದನೆಗಳು! ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ KBC ಲಕ್ಕಿ ಡ್ರಾದಲ್ಲಿ ₹25,00,000 ಗೆದ್ದಿದೆ! ಇಂದೇ ಬಹುಮಾನ ಪಡೆಯಲು ಈ UPI ID ಗೆ ₹3,000 ಶುಲ್ಕ ಕಳುಹಿಸಿ.\"",
        correctMsg: "✓ ಸರಿ! ಇದು ಒಂದು ವಂಚನೆ (SCAM).",
        incorrectMsg: "✕ ಎಚ್ಚರಿಕೆ! ಇದು ಒಂದು ವಂಚನೆ.",
        explanation: "WhatsApp ನಲ್ಲಿ ಯಾರೂ ₹25 ಲಕ್ಷ ಬಹುಮಾನ ನೀಡುವುದಿಲ್ಲ. ಬಹುಮಾನ ಪಡೆಯಲು ಮುಂಗಡ ಶುಲ್ಕ ಕೇಳುವುದು ಯಾವಾಗಲೂ ಲಾಟರಿ ವಂಚನೆಯಾಗಿರುತ್ತದೆ."
      }
    },
    {
      isScam: true,
      en: {
        label: "Message 4 of 5 (SMS)",
        text: "\"Dear Customer, your Bank KYC is suspended. Update PAN card immediately at http://bank-kyc-help[.]in or your account will be closed.\"",
        correctMsg: "✓ Correct! This is a SCAM (Phishing).",
        incorrectMsg: "✕ Careful! This is a SCAM (Phishing).",
        explanation: "Look at the fake website address 'bank-kyc-help[.]in' and the urgent threat. Never click KYC links in SMS—visit your bank branch instead."
      },
      kn: {
        label: "ಸಂದೇಶ 4 / 5 (SMS)",
        text: "\"ಪ್ರಿಯ ಗ್ರಾಹಕರೇ, ನಿಮ್ಮ ಬ್ಯಾಂಕ್ KYC ಸ್ಥಗಿತಗೊಂಡಿದೆ. ತಕ್ಷಣ http://bank-kyc-help[.]in ನಲ್ಲಿ PAN ಅಪ್‌ಡೇಟ್ ಮಾಡಿ ಇಲ್ಲದಿದ್ದರೆ ಖಾತೆ ಮುಚ್ಚಲಾಗುತ್ತದೆ.\"",
        correctMsg: "✓ ಸರಿ! ಇದು ಫಿಶಿಂಗ್ ವಂಚನೆ (SCAM).",
        incorrectMsg: "✕ ಎಚ್ಚರಿಕೆ! ಇದು ಫಿಶಿಂಗ್ ವಂಚನೆ.",
        explanation: "'bank-kyc-help[.]in' ಎಂಬ ನಕಲಿ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸವನ್ನು ಗಮನಿಸಿ. SMS ನಲ್ಲಿರುವ KYC ಲಿಂಕ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ—ನೇರವಾಗಿ ಬ್ಯಾಂಕ್‌ಗೆ ಭೇಟಿ ನೀಡಿ."
      }
    },
    {
      isScam: true,
      en: {
        label: "Message 5 of 5 (Phone / Video Call)",
        text: "\"This is Cyber Police. A parcel with illegal items was found in your Aadhaar name. Stay on video call ('Digital Arrest') and transfer ₹40,000 for verification.\"",
        correctMsg: "✓ Correct! This is a SCAM.",
        incorrectMsg: "✕ Careful! This is a SCAM.",
        explanation: "There is no 'Digital Arrest' in India. Police never ask citizens to transfer money over video calls to prove innocence. Hang up immediately."
      },
      kn: {
        label: "ಸಂದೇಶ 5 / 5 (ಫೋನ್ / ವೀಡಿಯೊ ಕರೆ)",
        text: "\"ಇದು ಸೈಬರ್ ಪೊಲೀಸ್. ನಿಮ್ಮ ಆಧಾರ್ ಹೆಸರಿನಲ್ಲಿ ಅಕ್ರಮ ಪಾರ್ಸೆಲ್ ಸಿಕ್ಕಿದೆ. ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿರಿ ('ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್') ಮತ್ತು ಪರಿಶೀಲನೆಗೆ ₹40,000 ವರ್ಗಾಯಿಸಿ.\"",
        correctMsg: "✓ ಸರಿ! ಇದು ಒಂದು ವಂಚನೆ (SCAM).",
        incorrectMsg: "✕ ಎಚ್ಚರಿಕೆ! ಇದು ಒಂದು ವಂಚನೆ.",
        explanation: "ಭಾರತದಲ್ಲಿ 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಎಂಬುದೇ ಇಲ್ಲ. ಪೊಲೀಸರು ಎಂದಿಗೂ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಹಣ ವರ್ಗಾಯಿಸಲು ಕೇಳುವುದಿಲ್ಲ. ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ."
      }
    }
  ];

  let simIndex = 0;
  let simAnswered = false;
  let simUserSaidScam = null;

  function renderLessons() {
    const grid = document.getElementById("seniorLessonsGrid");
    if (!grid) return;
    const lang = getLang();

    grid.innerHTML = lessons
      .map(function (lesson, idx) {
        const l = lesson[lang];
        const speechText = l.title + ". " + l.summary + " " + l.rule;
        return `
          <article class="senior-lesson-card">
            <span class="tag tag-blue">${l.tag}</span>
            <h3>${l.title}</h3>
            <p style="margin: 0; color: #1e293b;">${l.summary}</p>
            <div class="senior-lesson-example">${l.example}</div>
            <p style="margin: 0; font-weight: 700; color: #065f46;">${l.rule}</p>
            <div class="senior-lesson-footer">
              <button type="button" class="btn-listen" data-lesson-idx="${idx}">${l.listenBtn}</button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-lesson-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-lesson-idx"));
        const lessonObj = lessons[idx];
        const l = lessonObj[getLang()];
        try {
          const key = "cyberSafetyImpactStats";
          const st = JSON.parse(localStorage.getItem(key) || "{}");
          st.seniorLessonsListened = Array.isArray(st.seniorLessonsListened) ? st.seniorLessonsListened : [];
          if (st.seniorLessonsListened.indexOf(lessonObj.id) === -1) {
            st.seniorLessonsListened.push(lessonObj.id);
          }
          localStorage.setItem(key, JSON.stringify(st));
        } catch (e) {}
        speakText(l.title + ". " + l.summary + " " + l.rule);
      });
    });
  }

  function renderSimulator() {
    const labelEl = document.getElementById("simMsgLabel");
    const textEl = document.getElementById("simMsgText");
    const feedbackEl = document.getElementById("simFeedback");
    const nextBtn = document.getElementById("simNextBtn");
    const safeBtn = document.getElementById("simSafeBtn");
    const scamBtn = document.getElementById("simScamBtn");

    if (!labelEl || !textEl || !feedbackEl) return;

    const lang = getLang();
    const item = simScenarios[simIndex];
    const s = item[lang];

    labelEl.textContent = s.label;
    textEl.textContent = s.text;

    if (!simAnswered) {
      feedbackEl.className = "simulator-feedback";
      feedbackEl.innerHTML = "";
      if (nextBtn) nextBtn.style.display = "none";
      if (safeBtn) safeBtn.disabled = false;
      if (scamBtn) scamBtn.disabled = false;
    } else {
      const isCorrect = simUserSaidScam === item.isScam;
      feedbackEl.className = "simulator-feedback show " + (isCorrect ? "correct" : "incorrect");
      feedbackEl.innerHTML = `
        <strong style="font-size: 1.08rem;">${isCorrect ? s.correctMsg : s.incorrectMsg}</strong>
        <p style="margin: 0.45rem 0 0.75rem;">${s.explanation}</p>
        <button type="button" id="simListenExpBtn" class="btn-listen">${window.CyberI18n ? window.CyberI18n.t("senior_sim_listen_exp") : "🔊 Listen to Explanation"}</button>
      `;
      const expBtn = document.getElementById("simListenExpBtn");
      if (expBtn) {
        expBtn.addEventListener("click", function () {
          speakText((isCorrect ? s.correctMsg : s.incorrectMsg) + " " + s.explanation);
        });
      }
      if (nextBtn) nextBtn.style.display = "inline-flex";
      if (safeBtn) safeBtn.disabled = true;
      if (scamBtn) scamBtn.disabled = true;
    }
  }

  function handleSimChoice(userSaidScam) {
    if (simAnswered) return;
    simAnswered = true;
    simUserSaidScam = userSaidScam;
    renderSimulator();

    const lang = getLang();
    const item = simScenarios[simIndex];
    const s = item[lang];
    const isCorrect = userSaidScam === item.isScam;
    speakText((isCorrect ? s.correctMsg : s.incorrectMsg) + " " + s.explanation);
  }

  function renderFamilyContact() {
    const formWrap = document.getElementById("familyFormWrap");
    const savedWrap = document.getElementById("familySavedWrap");
    const callBtn = document.getElementById("familyCallBtn");
    const errorEl = document.getElementById("familyError");

    if (!formWrap || !savedWrap || !callBtn) return;

    let saved = null;
    try {
      const raw = localStorage.getItem(FAMILY_STORAGE_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch (e) {
      saved = null;
    }

    if (saved && saved.name && saved.phone) {
      formWrap.style.display = "none";
      savedWrap.style.display = "block";
      const cleanPhone = saved.phone.replace(/[^\d+]/g, "");
      callBtn.setAttribute("href", "tel:" + cleanPhone);
      callBtn.textContent = "📞 " + saved.name + " (" + saved.phone + ")";
    } else {
      formWrap.style.display = "block";
      savedWrap.style.display = "none";
    }

    if (errorEl) errorEl.textContent = "";
  }

  document.addEventListener("DOMContentLoaded", function () {
    // Welcome & Golden Rules Audio
    const welcomeAudioBtn = document.getElementById("seniorWelcomeAudioBtn");
    const stopAudioBtn = document.getElementById("seniorStopAudioBtn");
    const rulesAudioBtn = document.getElementById("seniorRulesAudioBtn");

    if (welcomeAudioBtn) {
      welcomeAudioBtn.addEventListener("click", function () {
        const msg = getLang() === "kn"
          ? "ಹಿರಿಯ ನಾಗರಿಕರ ಸುರಕ್ಷತಾ ಮೋಡ್‌ಗೆ ಸ್ವಾಗತ. ನೀವು ಇಲ್ಲಿ 7 ಸರಳ ಸುರಕ್ಷತಾ ಪಾಠಗಳನ್ನು ಕೇಳಬಹುದು, ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳನ್ನು ಪರೀಕ್ಷಿಸಬಹುದು ಮತ್ತು ತುರ್ತು ಸಹಾಯಕ್ಕಾಗಿ 1930 ಗೆ ಕರೆ ಮಾಡಬಹುದು."
          : "Welcome to Senior Citizen Protection Mode. Here you can listen to 7 simple safety lessons, practise spotting fake messages, save a trusted family contact, or call 1930 for emergency fraud help.";
        speakText(msg);
      });
    }

    if (stopAudioBtn) {
      stopAudioBtn.addEventListener("click", stopAudio);
    }

    if (rulesAudioBtn) {
      rulesAudioBtn.addEventListener("click", function () {
        const msg = getLang() === "kn"
          ? "ಸುರಕ್ಷಿತವಾಗಿರಲು 3 ಸುವರ್ಣ ನಿಯಮಗಳು: ಒಂದು, ನಿಮ್ಮ OTP ಅಥವಾ UPI PIN ಅನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ. ಎರಡು, ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ. ಮೂರು, ತುರ್ತು ಹಣ ಕೇಳುವ ಕರೆ ಬಂದರೆ ಮೊದಲು ಕುಟುಂಬದವರಿಗೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿ."
          : "3 Golden Rules to stay safe: One, never share your OTP or UPI PIN with anyone. Two, you never need to enter a PIN or scan a QR code to receive money. Three, if someone calls with an urgent threat, hang up and check with your family.";
        speakText(msg);
      });
    }

    // Victim Step-by-Step Audio
    document.querySelectorAll("[data-victim-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const step = btn.getAttribute("data-victim-step");
        const title = window.CyberI18n ? window.CyberI18n.t("senior_v" + step + "_h3") : "";
        const desc = window.CyberI18n ? window.CyberI18n.t("senior_v" + step + "_p") : "";
        speakText(title + ". " + desc);
      });
    });

    // Simulator Controls
    const safeBtn = document.getElementById("simSafeBtn");
    const scamBtn = document.getElementById("simScamBtn");
    const nextBtn = document.getElementById("simNextBtn");
    const listenMsgBtn = document.getElementById("simListenMsgBtn");

    if (safeBtn) safeBtn.addEventListener("click", function () { handleSimChoice(false); });
    if (scamBtn) scamBtn.addEventListener("click", function () { handleSimChoice(true); });
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        stopAudio();
        simIndex = (simIndex + 1) % simScenarios.length;
        simAnswered = false;
        simUserSaidScam = null;
        renderSimulator();
      });
    }
    if (listenMsgBtn) {
      listenMsgBtn.addEventListener("click", function () {
        const s = simScenarios[simIndex][getLang()];
        speakText(s.text);
      });
    }

    // Trusted Family Contact Form (requires explicit consent)
    const familyForm = document.getElementById("familyContactForm");
    const removeFamilyBtn = document.getElementById("familyRemoveBtn");
    const errorEl = document.getElementById("familyError");

    if (familyForm) {
      familyForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const nameInput = document.getElementById("familyNameInput");
        const phoneInput = document.getElementById("familyPhoneInput");
        const consentBox = document.getElementById("familyConsentBox");

        const name = nameInput ? nameInput.value.trim() : "";
        const phone = phoneInput ? phoneInput.value.trim() : "";
        const consented = consentBox ? consentBox.checked : false;
        const lang = getLang();

        if (!name || !phone || phone.replace(/\D/g, "").length < 7) {
          if (errorEl) {
            errorEl.textContent = lang === "kn"
              ? "ದಯವಿಟ್ಟು ಸರಿಯಾದ ಹೆಸರು ಮತ್ತು ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ."
              : "Please enter a valid name and phone number.";
          }
          return;
        }

        if (!consented) {
          if (errorEl) {
            errorEl.textContent = lang === "kn"
              ? "ಸಂಪರ್ಕವನ್ನು ಉಳಿಸಲು ದಯವಿಟ್ಟು ಸಮ್ಮತಿ ಪೆಟ್ಟಿಗೆಯನ್ನು (Consent) ಟಿಕ್ ಮಾಡಿ."
              : "Please tick the consent checkbox before saving this contact.";
          }
          return;
        }

        try {
          localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify({ name: name, phone: phone }));
        } catch (err) {
          // Ignore storage error
        }
        renderFamilyContact();
      });
    }

    if (removeFamilyBtn) {
      removeFamilyBtn.addEventListener("click", function () {
        try {
          localStorage.removeItem(FAMILY_STORAGE_KEY);
        } catch (err) {
          // Ignore
        }
        renderFamilyContact();
      });
    }

    renderLessons();
    renderSimulator();
    renderFamilyContact();
  });

  document.addEventListener("cyberSafety:langChange", function () {
    stopAudio();
    renderLessons();
    renderSimulator();
    renderFamilyContact();
  });
})();
