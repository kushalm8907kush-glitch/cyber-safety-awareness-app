/**
 * CyberGuard India - Cyber Fraud Emergency Assistant
 * Step-by-step bilingual (English & Kannada) emergency guidance for 7 incident types,
 * official 1930 & cybercrime.gov.in links, evidence checklist, print & senior large-text support.
 */

(function () {
  "use strict";

  const hasSpeech = "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";

  const incidents = [
    {
      id: "upi",
      isFinancial: true,
      en: {
        btn: "💸 Money lost through UPI",
        title: "Emergency Steps: Money Lost Through UPI",
        steps: [
          "Call 1930 immediately (Golden Hour) so cyber police can try to freeze the receiver's bank account.",
          "File a formal complaint at https://cybercrime.gov.in/ with your UPI Transaction ID (12-digit UTR).",
          "Contact your bank using the official helpline on the back of your debit card or passbook—never search for helpline numbers on Google. Ask them to temporarily disable UPI / net banking.",
          "Preserve evidence: Take screenshots of the UPI transaction, the scammer's UPI ID/QR code, WhatsApp/SMS chat, and bank debit SMS.",
          "Secure your device: Uninstall any unknown apps (like AnyDesk or TeamViewer), change your UPI PIN and email password."
        ]
      },
      kn: {
        btn: "💸 UPI ಮೂಲಕ ಹಣ ಕಳೆದುಹೋಗಿದೆ",
        title: "ತುರ್ತು ಕ್ರಮಗಳು: UPI ಮೂಲಕ ಹಣ ಕಳೆದುಹೋದರೆ",
        steps: [
          "ಸ್ವೀಕರಿಸುವವರ ಬ್ಯಾಂಕ್ ಖಾತೆಯನ್ನು ತಡೆಯಲು ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ (ಗೋಲ್ಡನ್ ಅವರ್).",
          "ನಿಮ್ಮ 12-ಅಂಕಿಯ UPI ವಹಿವಾಟು ID (UTR) ನೊಂದಿಗೆ https://cybercrime.gov.in/ ನಲ್ಲಿ ಅಧಿಕೃತ ದೂರು ಸಲ್ಲಿಸಿ.",
          "ನಿಮ್ಮ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಅಥವಾ ಪಾಸ್‌ಬುಕ್ ಹಿಂದಿರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಯ ಮೂಲಕ ಬ್ಯಾಂಕ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ—Google ನಲ್ಲಿ ಸಂಖ್ಯೆ ಹುಡುಕಬೇಡಿ. UPI / ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲು ತಿಳಿಸಿ.",
          "ಸಾಕ್ಷ್ಯ ಉಳಿಸಿ: UPI ವಹಿವಾಟು, ವಂಚಕರ UPI ID/QR ಕೋಡ್, ಚಾಟ್ ಮತ್ತು ಬ್ಯಾಂಕ್ SMS ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದಿಡಿ.",
          "ಸಾಧನ ರಕ್ಷಿಸಿ: AnyDesk ಅಥವಾ TeamViewer ನಂತಹ ಅಪರಿಚಿತ ಆ್ಯಪ್‌ಗಳನ್ನು ತೆಗೆದುಹಾಕಿ ಮತ್ತು UPI PIN ಹಾಗೂ ಇಮೇಲ್ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ."
        ]
      }
    },
    {
      id: "bank",
      isFinancial: true,
      en: {
        btn: "🏦 Bank account fraud",
        title: "Emergency Steps: Bank Account Fraud",
        steps: [
          "Dial 1930 immediately to report the unauthorized bank transfer and register a cyber financial fraud alert.",
          "Call your bank's official customer care (from your passbook or official bank website) and ask them to freeze your account/net banking immediately.",
          "Submit your complaint at https://cybercrime.gov.in/ and save the acknowledgement number.",
          "Preserve evidence: Download your mini statement / transaction PDF, note the exact date, time, amount, and reference number.",
          "Change your net banking password and linked email password from a safe, virus-free device."
        ]
      },
      kn: {
        btn: "🏦 ಬ್ಯಾಂಕ್ ಖಾತೆ ವಂಚನೆ",
        title: "ತುರ್ತು ಕ್ರಮಗಳು: ಬ್ಯಾಂಕ್ ಖಾತೆ ವಂಚನೆ",
        steps: [
          "ಅನಧಿಕೃತ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆಯನ್ನು ವರದಿ ಮಾಡಲು ತಕ್ಷಣ 1930 ಗೆ ಡಯಲ್ ಮಾಡಿ.",
          "ನಿಮ್ಮ ಪಾಸ್‌ಬುಕ್ ಅಥವಾ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿರುವ ಬ್ಯಾಂಕ್ ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ ಖಾತೆ/ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಫ್ರೀಜ್ ಮಾಡಲು ತಿಳಿಸಿ.",
          "https://cybercrime.gov.in/ ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ ಮತ್ತು ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆಯನ್ನು ಉಳಿಸಿ.",
          "ಸಾಕ್ಷ್ಯ ಉಳಿಸಿ: ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ, ದಿನಾಂಕ, ಸಮಯ, ಮೊತ್ತ ಮತ್ತು ಉಲ್ಲೇಖ ಸಂಖ್ಯೆಯನ್ನು ಬರೆದಿಡಿ.",
          "ಸುರಕ್ಷಿತ ಸಾಧನದಿಂದ ನಿಮ್ಮ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಇಮೇಲ್ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ."
        ]
      }
    },
    {
      id: "otp",
      isFinancial: true,
      en: {
        btn: "🔢 OTP shared with someone",
        title: "Emergency Steps: Shared OTP With a Stranger",
        steps: [
          "If money was debited, call 1930 immediately and report at https://cybercrime.gov.in/.",
          "Call your bank's official helpline right away to block your net banking, UPI, and cards before further transactions happen.",
          "If the OTP was for WhatsApp, Gmail, or Instagram: immediately log back in, check 'Linked Devices / Active Sessions', log out of unknown devices, and turn on 2-Step Verification.",
          "Save screenshots of the OTP SMS, caller's phone number, and any messages sent by the scammer.",
          "Never install screen-sharing apps or dial call-forwarding codes like *401# told by callers."
        ]
      },
      kn: {
        btn: "🔢 ಯಾರಿಗೋ OTP ಹಂಚಿಕೊಂಡಿದ್ದೇನೆ",
        title: "ತುರ್ತು ಕ್ರಮಗಳು: ಅಪರಿಚಿತರಿಗೆ OTP ನೀಡಿದ್ದರೆ",
        steps: [
          "ಹಣ ಕಡಿತವಾಗಿದ್ದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು https://cybercrime.gov.in/ ನಲ್ಲಿ ದೂರು ನೀಡಿ.",
          "ಹೆಚ್ಚಿನ ವಹಿವಾಟು ನಡೆಯುವ ಮೊದಲು ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್, UPI ಮತ್ತು ಕಾರ್ಡ್ ಬ್ಲಾಕ್ ಮಾಡಲು ತಕ್ಷಣ ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿ.",
          "OTP WhatsApp, Gmail ಅಥವಾ Instagram ಗಾಗಿದ್ದರೆ: ತಕ್ಷಣ ಲಾಗಿನ್ ಆಗಿ ಅಪರಿಚಿತ ಸಾಧನಗಳಿಂದ ಲಾಗ್ ಔಟ್ ಮಾಡಿ ಮತ್ತು 2FA ಆನ್ ಮಾಡಿ.",
          "OTP SMS, ಕರೆ ಮಾಡಿದವರ ಸಂಖ್ಯೆ ಮತ್ತು ಸಂದೇಶಗಳ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಉಳಿಸಿ.",
          "ಕರೆ ಮಾಡಿದವರು ಹೇಳುವ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಅಥವಾ *401# ನಂತಹ ಕೋಡ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಬಳಸಬೇಡಿ."
        ]
      }
    },
    {
      id: "card",
      isFinancial: true,
      en: {
        btn: "💳 Credit or debit card fraud",
        title: "Emergency Steps: Credit or Debit Card Fraud",
        steps: [
          "Hotlist / block your card immediately using your official bank mobile app or the official toll-free number printed on the back of your card.",
          "Call 1930 right away and file a report at https://cybercrime.gov.in/.",
          "Save all SMS/email transaction alerts showing the merchant name, amount, and time.",
          "Submit a written card dispute form to your bank within 24–72 hours as per RBI zero-liability guidelines.",
          "Do not save card CVVs in browsers and turn off international/online transactions on replacement cards until needed."
        ]
      },
      kn: {
        btn: "💳 ಕ್ರೆಡಿಟ್ ಅಥವಾ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ವಂಚನೆ",
        title: "ತುರ್ತು ಕ್ರಮಗಳು: ಕ್ರೆಡಿಟ್ ಅಥವಾ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ವಂಚನೆ",
        steps: [
          "ನಿಮ್ಮ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ಅಥವಾ ಕಾರ್ಡ್ ಹಿಂದಿರುವ ಟೋಲ್-ಫ್ರೀ ಸಂಖ್ಯೆ ಬಳಸಿ ತಕ್ಷಣ ಕಾರ್ಡ್ ಬ್ಲಾಕ್ ಮಾಡಿ.",
          "ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು https://cybercrime.gov.in/ ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ.",
          "ವ್ಯಾಪಾರಿ ಹೆಸರು, ಮೊತ್ತ ಮತ್ತು ಸಮಯವನ್ನು ತೋರಿಸುವ ಎಲ್ಲಾ SMS/ಇಮೇಲ್ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಉಳಿಸಿ.",
          "RBI ನಿಯಮಗಳ ಪ್ರಕಾರ 24–72 ಗಂಟೆಗಳ ಒಳಗೆ ಬ್ಯಾಂಕ್‌ಗೆ ಲಿಖಿತ ವಿವಾದ (Dispute) ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.",
          "ಹೊಸ ಕಾರ್ಡ್‌ನಲ್ಲಿ ಅಗತ್ಯವಿಲ್ಲದಾಗ ಆನ್‌ಲೈನ್/ಅಂತಾರಾಷ್ಟ್ರೀಯ ವಹಿವಾಟು ಆಫ್ ಮಾಡಿ."
        ]
      }
    },
    {
      id: "call",
      isFinancial: false,
      en: {
        btn: "📞 Suspicious bank or police call",
        title: "Emergency Steps: Suspicious Bank or 'Digital Arrest' Call",
        steps: [
          "Hang up immediately. Do not stay on the call even if they threaten arrest, SIM disconnection, or account closure.",
          "If you have NOT shared any OTP, PIN, or money, your account is safe—do not panic.",
          "If you shared any financial details or transferred money, call 1930 immediately and alert your bank.",
          "Report the fraud call/SMS on the Government of India Sanchar Saathi Chakshu portal (https://sancharsaathi.gov.in/) or at https://cybercrime.gov.in/.",
          "Talk to a trusted family member and block the caller's number."
        ]
      },
      kn: {
        btn: "📞 ಅನುಮಾನಾಸ್ಪದ ಬ್ಯಾಂಕ್ / ಪೊಲೀಸ್ ಕರೆ",
        title: "ತುರ್ತು ಕ್ರಮಗಳು: ಅನುಮಾನಾಸ್ಪದ ಬ್ಯಾಂಕ್ ಅಥವಾ 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಕರೆ",
        steps: [
          "ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ. ಬಂಧನ, ಸಿಮ್ ಕಡಿತ ಅಥವಾ ಖಾತೆ ಮುಚ್ಚುವ ಬೆದರಿಕೆ ಹಾಕಿದರೂ ಕರೆಯಲ್ಲಿ ಇರಬೇಡಿ.",
          "ನೀವು ಯಾವುದೇ OTP, PIN ಅಥವಾ ಹಣ ಹಂಚಿಕೊಳ್ಳದಿದ್ದರೆ ನಿಮ್ಮ ಖಾತೆ ಸುರಕ್ಷಿತವಾಗಿದೆ—ಗಾಬರಿಯಾಗಬೇಡಿ.",
          "ಹಣ ಕಳುಹಿಸಿದ್ದರೆ ಅಥವಾ ವಿವರ ನೀಡಿದ್ದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ.",
          "ಭಾರತ ಸರ್ಕಾರದ ಸಂಚಾರ್ ಸಾಥಿ ಚಕ್ಷು ಪೋರ್ಟಲ್ (https://sancharsaathi.gov.in/) ಅಥವಾ https://cybercrime.gov.in/ ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.",
          "ಕುಟುಂಬದವರೊಂದಿಗೆ ಮಾತನಾಡಿ ಮತ್ತು ಕರೆ ಮಾಡಿದ ಸಂಖ್ಯೆಯನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ."
        ]
      }
    },
    {
      id: "social",
      isFinancial: false,
      en: {
        btn: "📱 Social media account hacked",
        title: "Emergency Steps: Social Media Account Hacked",
        steps: [
          "Try logging in and immediately change your password—and also change the password of the email linked to that account.",
          "Check 'Active Sessions / Linked Devices' in account settings and log out of all unfamiliar devices.",
          "Enable Two-Factor Authentication (2FA) using an authenticator app or SMS.",
          "Warn your close friends and family (via a phone call or another channel) not to send money if the hacked account messages them.",
          "Report the hacked account using the platform's official Help Center and file a complaint at https://cybercrime.gov.in/."
        ]
      },
      kn: {
        btn: "📱 ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಖಾತೆ ಹ್ಯಾಕ್ ಆಗಿದೆ",
        title: "ತುರ್ತು ಕ್ರಮಗಳು: ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಖಾತೆ ಹ್ಯಾಕ್ ಆದರೆ",
        steps: [
          "ಲಾಗಿನ್ ಆಗಲು ಪ್ರಯತ್ನಿಸಿ ತಕ್ಷಣ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ—ಹಾಗೂ ಅದಕ್ಕೆ ಲಿಂಕ್ ಆದ ಇಮೇಲ್ ಪಾಸ್‌ವರ್ಡ್ ಸಹ ಬದಲಾಯಿಸಿ.",
          "ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ 'Active Sessions / Linked Devices' ಪರಿಶೀಲಿಸಿ ಅಪರಿಚಿತ ಸಾಧನಗಳಿಂದ ಲಾಗ್ ಔಟ್ ಮಾಡಿ.",
          "ಆಥೆಂಟಿಕೇಟರ್ ಆ್ಯಪ್ ಅಥವಾ SMS ಮೂಲಕ Two-Factor Authentication (2FA) ಆನ್ ಮಾಡಿ.",
          "ಹ್ಯಾಕ್ ಆದ ಖಾತೆಯಿಂದ ಹಣ ಕೇಳುವ ಮೆಸೇಜ್ ಬಂದರೆ ಕಳುಹಿಸದಂತೆ ಸ್ನೇಹಿತರಿಗೆ ಮತ್ತು ಕುಟುಂಬದವರಿಗೆ ಫೋನ್ ಮಾಡಿ ತಿಳಿಸಿ.",
          "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ನ ಸಹಾಯ ಕೇಂದ್ರದಲ್ಲಿ ಮತ್ತು https://cybercrime.gov.in/ ನಲ್ಲಿ ದೂರು ನೀಡಿ."
        ]
      }
    },
    {
      id: "bullying",
      isFinancial: false,
      en: {
        btn: "🛡️ Cyberbullying or online threats",
        title: "Emergency Steps: Cyberbullying or Online Threats",
        steps: [
          "Do NOT reply to the bully or blackmailer, and never pay money if threatened.",
          "Preserve evidence safely: Take clear screenshots of all messages, profile URLs, and dates/times before blocking.",
          "Block and report the user on the social media or gaming platform.",
          "Tell a trusted parent, teacher, or family member right away—you are not alone and it is not your fault.",
          "For serious threats, harassment, or blackmail, report at https://cybercrime.gov.in/ or dial 112 (Police Emergency)."
        ]
      },
      kn: {
        btn: "🛡️ ಸೈಬರ್ ಬುಲ್ಲಿಯಿಂಗ್ / ಆನ್‌ಲೈನ್ ಬೆದರಿಕೆ",
        title: "ತುರ್ತು ಕ್ರಮಗಳು: ಸೈಬರ್ ಬುಲ್ಲಿಯಿಂಗ್ ಅಥವಾ ಬೆದರಿಕೆ",
        steps: [
          "ಕಿರುಕುಳ ನೀಡುವವರಿಗೆ ಉತ್ತರಿಸಬೇಡಿ ಮತ್ತು ಬೆದರಿಕೆಗೆ ಹೆದರಿ ಹಣ ಕೊಡಬೇಡಿ.",
          "ಸಾಕ್ಷ್ಯ ಉಳಿಸಿ: ಬ್ಲಾಕ್ ಮಾಡುವ ಮೊದಲು ಎಲ್ಲಾ ಸಂದೇಶಗಳು, ಪ್ರೊಫೈಲ್ URL ಮತ್ತು ದಿನಾಂಕಗಳ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದಿಡಿ.",
          "ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಅಥವಾ ಗೇಮ್‌ನಲ್ಲಿ ಆ ಬಳಕೆದಾರರನ್ನು ಬ್ಲಾಕ್ ಮತ್ತು ರಿಪೋರ್ಟ್ ಮಾಡಿ.",
          "ತಕ್ಷಣ ಪೋಷಕರಿಗೆ, ಶಿಕ್ಷಕರಿಗೆ ಅಥವಾ ಕುಟುಂಬದವರಿಗೆ ತಿಳಿಸಿ—ಇದರಲ್ಲಿ ನಿಮ್ಮ ತಪ್ಪೇನಿಲ್ಲ.",
          "ಗಂಭೀರ ಬೆದರಿಕೆ ಅಥವಾ ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್ ಇದ್ದರೆ https://cybercrime.gov.in/ ನಲ್ಲಿ ದೂರು ನೀಡಿ ಅಥವಾ 112 (ಪೊಲೀಸ್) ಗೆ ಕರೆ ಮಾಡಿ."
        ]
      }
    }
  ];

  let activeIncidentId = "upi";

  function getLang() {
    return window.CyberI18n ? window.CyberI18n.getLang() : "en";
  }

  function speakText(text) {
    if (!hasSpeech || !text) return;
    try {
      window.speechSynthesis.cancel();
      const u = new window.SpeechSynthesisUtterance(text);
      u.lang = getLang() === "kn" ? "kn-IN" : "en-IN";
      u.rate = 0.93;
      window.speechSynthesis.speak(u);
    } catch (e) {
      // Ignore
    }
  }

  function renderIncidentButtons() {
    const grid = document.getElementById("incidentGrid");
    if (!grid) return;
    const lang = getLang();

    grid.innerHTML = incidents
      .map(function (inc) {
        const isActive = inc.id === activeIncidentId;
        return `<button type="button" class="incident-btn ${isActive ? "active" : ""}" data-inc-id="${inc.id}" aria-pressed="${isActive}">
          <span>${inc[lang].btn}</span>
        </button>`;
      })
      .join("");

    grid.querySelectorAll("[data-inc-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (hasSpeech) window.speechSynthesis.cancel();
        activeIncidentId = btn.getAttribute("data-inc-id");
        renderIncidentButtons();
        renderIncidentGuide();
      });
    });
  }

  function renderIncidentGuide() {
    const container = document.getElementById("incidentGuidePanel");
    if (!container) return;
    const lang = getLang();
    const inc = incidents.find(function (i) { return i.id === activeIncidentId; }) || incidents[0];
    const data = inc[lang];

    const helplineBanner = inc.isFinancial
      ? `<div class="emergency-banner" style="margin-bottom: 1.5rem;">
          <div>
            <h2>${lang === "kn" ? "ತುರ್ತು ಆರ್ಥಿಕ ಸಹಾಯವಾಣಿ: 1930" : "Emergency Financial Fraud Helpline: Dial 1930"}</h2>
            <p>${lang === "kn"
              ? "ಮೊದಲ 1 ಗಂಟೆಯೊಳಗೆ (ಗೋಲ್ಡನ್ ಅವರ್) ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ."
              : "Call 1930 immediately within the Golden Hour and file an official complaint at https://cybercrime.gov.in/."}</p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 0.65rem;">
            <a href="tel:1930" class="btn btn-danger">${lang === "kn" ? "📞 1930 ಗೆ ಕರೆ ಮಾಡಿ" : "📞 Call 1930 Now"}</a>
            <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${lang === "kn" ? "cybercrime.gov.in ತೆರೆಯಿರಿ" : "Visit cybercrime.gov.in"}</a>
          </div>
        </div>`
      : `<div class="callout callout-info" style="margin-bottom: 1.5rem;">
          <p style="margin: 0;"><strong>${lang === "kn" ? "ಅಧಿಕೃತ ದೂರು ಚಾನೆಲ್‌ಗಳು:" : "Official Reporting Channels:"}</strong>
          ${lang === "kn"
            ? "ಅಗತ್ಯವಿದ್ದರೆ <a href=\"https://cybercrime.gov.in/\" target=\"_blank\" rel=\"noopener noreferrer\">https://cybercrime.gov.in/</a> ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ, ಆರ್ಥಿಕ ನಷ್ಟವಾಗಿದ್ದರೆ <strong>1930</strong> ಗೆ ಕರೆ ಮಾಡಿ, ಅಥವಾ ತುರ್ತು ಪೊಲೀಸ್ ಸಹಾಯಕ್ಕಾಗಿ <strong>112</strong> ಗೆ ಕರೆ ಮಾಡಿ."
            : "File online complaints at <a href=\"https://cybercrime.gov.in/\" target=\"_blank\" rel=\"noopener noreferrer\">https://cybercrime.gov.in/</a>, call <strong>1930</strong> for financial fraud, or <strong>112</strong> for urgent police help."}</p>
        </div>`;

    container.innerHTML = `
      ${helplineBanner}
      <div class="card">
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
          <h2 style="margin: 0; color: var(--navy-900);">${data.title}</h2>
          <div style="display: flex; gap: 0.5rem;" class="ea-no-print">
            <button type="button" id="eaListenStepsBtn" class="btn-listen">${lang === "kn" ? "🔊 ಹಂತಗಳನ್ನು ಕೇಳಿ" : "🔊 Listen to Steps"}</button>
            <button type="button" id="eaStopAudioBtn" class="btn-listen btn-listen-stop">${lang === "kn" ? "⏹ ನಿಲ್ಲಿಸಿ" : "⏹ Stop"}</button>
          </div>
        </div>
        <ol style="margin: 0; padding-left: 1.35rem; display: grid; gap: 0.75rem; font-size: 1.02rem; color: var(--text-main);">
          ${data.steps.map(function (st) { return `<li>${st}</li>`; }).join("")}
        </ol>
      </div>
    `;

    const listenBtn = document.getElementById("eaListenStepsBtn");
    const stopBtn = document.getElementById("eaStopAudioBtn");
    if (listenBtn) {
      listenBtn.addEventListener("click", function () {
        speakText(data.title + ". " + data.steps.join(" "));
      });
    }
    if (stopBtn) {
      stopBtn.addEventListener("click", function () {
        if (hasSpeech) window.speechSynthesis.cancel();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const seniorLargeBtn = document.getElementById("eaLargeTextBtn");
    const printBtn = document.getElementById("eaPrintBtn");

    if (seniorLargeBtn) {
      seniorLargeBtn.addEventListener("click", function () {
        const topBtn = document.getElementById("textSizeBtn");
        if (topBtn) {
          topBtn.click();
        } else {
          document.documentElement.classList.toggle("large-text");
        }
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    renderIncidentButtons();
    renderIncidentGuide();

    document.addEventListener("cyberSafety:langChange", function () {
      if (hasSpeech) window.speechSynthesis.cancel();
      renderIncidentButtons();
      renderIncidentGuide();
    });
  });
})();
