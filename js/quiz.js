/**
 * Cyber Safety & Digital Fraud Awareness App - VTU Community Project (1BCP308)
 * Interactive Bilingual Awareness Quiz Engine (Module 6: English & Kannada)
 */

(function () {
  "use strict";

  const quizUi = {
    en: {
      questionOf: function (curr, total) { return "Question " + curr + " of " + total; },
      scoreLabel: function (s) { return "Score: " + s; },
      nextBtn: "Next Question →",
      resultsBtn: "View Final Results",
      correctTitle: "✓ Correct!",
      incorrectTitle: "✕ Not quite right.",
      scoreSuffix: function (pct) { return pct + "% Score"; },
      badgeKeep: "Keep Learning!",
      msgKeep: "Review the cyber safety modules to strengthen your awareness against common scams.",
      badgeGood: "Good Progress!",
      msgGood: "You know many key safety rules. Review the missed explanations below to stay 100% prepared.",
      badgeChamp: "Cyber Safe Champion!",
      msgChamp: "Excellent awareness! Share these habits with your family, classmates, and senior citizens.",
      retakeBtn: "Retake Quiz",
      reviewScamsBtn: "Review Online Scams",
      reportGuideBtn: "Reporting Guide (1930)",
      answerReviewTitle: "Answer Review",
      yourAnswer: "Your answer:",
      correctAnswer: "Correct answer:"
    },
    kn: {
      questionOf: function (curr, total) { return "ಪ್ರಶ್ನೆ " + curr + " / " + total; },
      scoreLabel: function (s) { return "ಅಂಕ: " + s; },
      nextBtn: "ಮುಂದಿನ ಪ್ರಶ್ನೆ →",
      resultsBtn: "ಅಂತಿಮ ಫಲಿತಾಂಶ ನೋಡಿ",
      correctTitle: "✓ ಸರಿ!",
      incorrectTitle: "✕ ಸರಿಯಾಗಿಲ್ಲ.",
      scoreSuffix: function (pct) { return pct + "% ಅಂಕಗಳು"; },
      badgeKeep: "ಕಲಿಯುತ್ತಿರಿ!",
      msgKeep: "ಸಾಮಾನ್ಯ ವಂಚನೆಗಳ ವಿರುದ್ಧ ನಿಮ್ಮ ಜಾಗೃತಿ ಹೆಚ್ಚಿಸಲು ಸೈಬರ್ ಸುರಕ್ಷತಾ ವಿಭಾಗಗಳನ್ನು ಮತ್ತೊಮ್ಮೆ ಓದಿ.",
      badgeGood: "ಉತ್ತಮ ಪ್ರಗತಿ!",
      msgGood: "ನೀವು ಅನೇಕ ಪ್ರಮುಖ ಸುರಕ್ಷತಾ ನಿಯಮಗಳನ್ನು ತಿಳಿದಿದ್ದೀರಿ. 100% ಸಿದ್ಧರಾಗಿರಲು ಕೆಳಗಿನ ವಿವರಣೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
      badgeChamp: "ಸೈಬರ್ ಸುರಕ್ಷತಾ ಚಾಂಪಿಯನ್!",
      msgChamp: "ಅತ್ಯುತ್ತಮ ಜಾಗೃತಿ! ಈ ಸುರಕ್ಷತಾ ಅಭ್ಯಾಸಗಳನ್ನು ನಿಮ್ಮ ಕುಟುಂಬ, ಸಹಪಾಠಿಗಳು ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ.",
      retakeBtn: "ಮತ್ತೆ ರಸಪ್ರಶ್ನೆ ತೆಗೆದುಕೊಳ್ಳಿ",
      reviewScamsBtn: "ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳನ್ನು ನೋಡಿ",
      reportGuideBtn: "ದೂರು ಮಾರ್ಗದರ್ಶಿ (1930)",
      answerReviewTitle: "ಉತ್ತರಗಳ ವಿಮರ್ಶೆ",
      yourAnswer: "ನಿಮ್ಮ ಉತ್ತರ:",
      correctAnswer: "ಸರಿಯಾದ ಉತ್ತರ:"
    }
  };

  const quizData = [
    {
      en: {
        question: "1. Someone sends you a QR code on WhatsApp and asks you to scan it and enter your UPI PIN to RECEIVE ₹2,000 for an item you are selling. What should you do?",
        options: [
          "Scan the QR code and enter the UPI PIN to receive the money.",
          "Refuse immediately — a UPI PIN is only needed to SEND money, never to receive it.",
          "Share your UPI PIN over chat so they can transfer it directly.",
          "Scan it first with a smaller balance in your account."
        ],
        explanation: "You NEVER need to scan a QR code or enter your UPI PIN to receive money. Entering your PIN always authorizes money going OUT of your account."
      },
      kn: {
        question: "1. ನೀವು ಮಾರಾಟ ಮಾಡುತ್ತಿರುವ ವಸ್ತುವಿಗೆ ₹2,000 ಪಡೆಯಲು ಯಾರೋ WhatsApp ನಲ್ಲಿ QR ಕೋಡ್ ಕಳುಹಿಸಿ, ಅದನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ UPI PIN ಹಾಕಲು ಕೇಳುತ್ತಾರೆ. ನೀವು ಏನು ಮಾಡಬೇಕು?",
        options: [
          "ಹಣ ಪಡೆಯಲು QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ UPI PIN ನಮೂದಿಸಿ.",
          "ತಕ್ಷಣ ನಿರಾಕರಿಸಿ — ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ UPI PIN ಬೇಕು, ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಬೇಕಾಗಿಲ್ಲ.",
          "ಅವರು ನೇರವಾಗಿ ಹಣ ಕಳುಹಿಸಲು ಚಾಟ್‌ನಲ್ಲಿ ನಿಮ್ಮ UPI PIN ಹಂಚಿಕೊಳ್ಳಿ.",
          "ಖಾತೆಯಲ್ಲಿ ಕಡಿಮೆ ಬ್ಯಾಲೆನ್ಸ್ ಇಟ್ಟುಕೊಂಡು ಮೊದಲು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ."
        ],
        explanation: "ಹಣ ಪಡೆಯಲು ನೀವು ಎಂದಿಗೂ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಕಾಗಿಲ್ಲ ಅಥವಾ UPI PIN ಹಾಕಬೇಕಾಗಿಲ್ಲ. PIN ಹಾಕುವುದರಿಂದ ಯಾವಾಗಲೂ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಹೊರಗೆ ಹೋಗುತ್ತದೆ."
      },
      correctIndex: 1
    },
    {
      en: {
        question: "2. You receive an SMS: 'Your bank account will be blocked today! Click bit.ly/kyc-update-now to verify your PAN and OTP.' What kind of attack is this?",
        options: [
          "Phishing attack",
          "Software update notification",
          "Official RBI verification",
          "Two-Factor Authentication"
        ],
        explanation: "This is a classic phishing attack. Scammers create urgency ('account blocked today') and use shortened or fake links to steal your banking details and OTP."
      },
      kn: {
        question: "2. ನಿಮಗೆ ಒಂದು SMS ಬರುತ್ತದೆ: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ ಇಂದೇ ಬ್ಲಾಕ್ ಆಗಲಿದೆ! PAN ಮತ್ತು OTP ಪರಿಶೀಲಿಸಲು bit.ly/kyc-update-now ಕ್ಲಿಕ್ ಮಾಡಿ.' ಇದು ಯಾವ ರೀತಿಯ ದಾಳಿ?",
        options: [
          "ಫಿಶಿಂಗ್ ದಾಳಿ (Phishing attack)",
          "ಸಾಫ್ಟ್‌ವೇರ್ ಅಪ್‌ಡೇಟ್ ಸೂಚನೆ",
          "ಅಧಿಕೃತ RBI ಪರಿಶೀಲನೆ",
          "Two-Factor Authentication"
        ],
        explanation: "ಇದು ಸಾಮಾನ್ಯ ಫಿಶಿಂಗ್ ದಾಳಿ. ವಂಚಕರು ಗಾಬರಿ ಹುಟ್ಟಿಸಿ ('ಇಂದೇ ಖಾತೆ ಬ್ಲಾಕ್') ಚಿಕ್ಕ ಅಥವಾ ನಕಲಿ ಲಿಂಕ್‌ಗಳ ಮೂಲಕ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ವಿವರ ಮತ್ತು OTP ಕದಿಯುತ್ತಾರೆ."
      },
      correctIndex: 0
    },
    {
      en: {
        question: "3. A caller claims to be from the Police / Cyber Cell and says your Aadhaar is linked to a crime, demanding you stay on a video call ('digital arrest') and transfer money to prove innocence. What is the truth?",
        options: [
          "Police conduct 'digital arrests' over WhatsApp or Skype.",
          "You must pay a refundable deposit to clear your name.",
          "It is a fake impersonation scam — Indian law enforcement never conducts 'digital arrests' or demands money on calls.",
          "You should share your bank passbook photo to cooperate."
        ],
        explanation: "There is no legal concept of 'digital arrest' in India. Police or government agencies never demand money or keep citizens on video calls to avoid arrest. Hang up and report."
      },
      kn: {
        question: "3. ಕರೆ ಮಾಡಿದವರು ಪೊಲೀಸ್ / ಸೈಬರ್ ಸೆಲ್ ಎಂದು ಹೇಳಿ, ನಿಮ್ಮ ಆಧಾರ್ ಅಪರಾಧಕ್ಕೆ ಲಿಂಕ್ ಆಗಿದೆ, ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿರಿ ('ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್') ಮತ್ತು ಹಣ ವರ್ಗಾಯಿಸಿ ಎಂದು ಒತ್ತಾಯಿಸುತ್ತಾರೆ. ಇದರ ಸತ್ಯವೇನು?",
        options: [
          "ಪೊಲೀಸರು WhatsApp ಅಥವಾ Skype ಮೂಲಕ 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಮಾಡುತ್ತಾರೆ.",
          "ನಿಮ್ಮ ಹೆಸರು ತೆರವುಗೊಳಿಸಲು ಮರುಪಾವತಿ ಠೇವಣಿ ಕಟ್ಟಬೇಕು.",
          "ಇದು ನಕಲಿ ಸೋಗು ಹಾಕುವ ವಂಚನೆ — ಭಾರತೀಯ ಪೊಲೀಸರು ಎಂದಿಗೂ 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಕರೆಯಲ್ಲಿ ಹಣ ಕೇಳುವುದಿಲ್ಲ.",
          "ಸಹಕರಿಸಲು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಫೋಟೋ ಹಂಚಿಕೊಳ್ಳಬೇಕು."
        ],
        explanation: "ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಎಂಬುದೇ ಇಲ್ಲ. ಪೊಲೀಸರು ಅಥವಾ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಗಳು ಎಂದಿಗೂ ಹಣ ಕೇಳುವುದಿಲ್ಲ ಅಥವಾ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಇರುವಂತೆ ಹೇಳುವುದಿಲ್ಲ. ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ."
      },
      correctIndex: 2
    },
    {
      en: {
        question: "4. A college student receives a WhatsApp message offering a guaranteed ₹25,000/month internship or VTU scholarship, but asks for a ₹999 'registration & ID card fee' via UPI first. What should you suspect?",
        options: [
          "A normal university processing fee.",
          "A fake scholarship/internship scam targeting students.",
          "A government skill-development grant.",
          "A legitimate HR onboarding step."
        ],
        explanation: "Genuine scholarships and internships do not ask students to pay registration or processing fees via personal UPI IDs. Always verify through your college placement cell or official portals."
      },
      kn: {
        question: "4. ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗೆ ತಿಂಗಳಿಗೆ ₹25,000 ಇಂಟರ್ನ್‌ಶಿಪ್ ಅಥವಾ VTU ವಿದ್ಯಾರ್ಥಿವೇತನದ WhatsApp ಸಂದೇಶ ಬರುತ್ತದೆ, ಆದರೆ ಮೊದಲು UPI ಮೂಲಕ ₹999 'ನೋಂದಣಿ ಶುಲ್ಕ' ಕಟ್ಟಲು ಕೇಳುತ್ತದೆ. ನೀವು ಏನು ಅನುಮಾನಿಸಬೇಕು?",
        options: [
          "ಸಾಮಾನ್ಯ ವಿಶ್ವವಿದ್ಯಾಲಯದ ಪ್ರಕ್ರಿಯೆ ಶುಲ್ಕ.",
          "ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಗುರಿಯಾಗಿಸುವ ನಕಲಿ ವಿದ್ಯಾರ್ಥಿವೇತನ / ಇಂಟರ್ನ್‌ಶಿಪ್ ವಂಚನೆ.",
          "ಸರ್ಕಾರಿ ಕೌಶಲ್ಯ-ಅಭಿವೃದ್ಧಿ ಅನುದಾನ.",
          "ನಿಜವಾದ HR ನೇಮಕಾತಿ ಹಂತ."
        ],
        explanation: "ನಿಜವಾದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಇಂಟರ್ನ್‌ಶಿಪ್‌ಗಳು ವೈಯಕ್ತಿಕ UPI ID ಮೂಲಕ ನೋಂದಣಿ ಶುಲ್ಕ ಕೇಳುವುದಿಲ್ಲ. ಯಾವಾಗಲೂ ನಿಮ್ಮ ಕಾಲೇಜು ಪ್ಲೇಸ್‌ಮೆಂಟ್ ಸೆಲ್ ಅಥವಾ ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ."
      },
      correctIndex: 1
    },
    {
      en: {
        question: "5. A caller claiming to be from your bank says they sent a 6-digit OTP by mistake and asks you to read it back to 'cancel a wrong transaction'. What should you do?",
        options: [
          "Read the OTP politely since they called from a bank number.",
          "Never share the OTP — hang up immediately. Banks never ask for your OTP or PIN.",
          "Share only the first 3 digits of the OTP.",
          "Install a screen-sharing app so they can check it themselves."
        ],
        explanation: "Never share an OTP, PIN, or CVV with anyone—even if they claim to be bank staff, RBI, or customer care. Sharing that OTP lets them complete a fraudulent transaction."
      },
      kn: {
        question: "5. ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನಿಂದ ಎಂದು ಕರೆ ಮಾಡಿದವರು ತಪ್ಪಾಗಿ 6-ಅಂಕಿಯ OTP ಬಂದಿದೆ, 'ತಪ್ಪು ವಹಿವಾಟು ರದ್ದು ಮಾಡಲು' ಅದನ್ನು ಓದಿ ಹೇಳಿ ಎಂದು ಕೇಳುತ್ತಾರೆ. ನೀವು ಏನು ಮಾಡಬೇಕು?",
        options: [
          "ಬ್ಯಾಂಕ್ ನಂಬರ್‌ನಿಂದ ಕರೆ ಮಾಡಿದ್ದರಿಂದ OTP ಓದಿ ಹೇಳಿ.",
          "OTP ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ — ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ. ಬ್ಯಾಂಕ್‌ಗಳು ಎಂದಿಗೂ OTP ಅಥವಾ PIN ಕೇಳುವುದಿಲ್ಲ.",
          "OTP ಯ ಮೊದಲ 3 ಅಂಕಿಗಳನ್ನು ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳಿ.",
          "ಅವರೇ ನೋಡಿಕೊಳ್ಳಲು ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ."
        ],
        explanation: "ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿ, RBI ಅಥವಾ ಕಸ್ಟಮರ್ ಕೇರ್ ಎಂದು ಹೇಳಿಕೊಂಡರೂ ಯಾರಿಗೂ OTP, PIN ಅಥವಾ CVV ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. OTP ಹಂಚಿಕೊಂಡರೆ ವಂಚನೆಯ ವಹಿವಾಟು ಪೂರ್ಣಗೊಳ್ಳುತ್ತದೆ."
      },
      correctIndex: 1
    },
    {
      en: {
        question: "6. Which of the following is the safest practice when using online banking or UPI?",
        options: [
          "Using free public Wi-Fi at a railway station to transfer money.",
          "Saving your debit card CVV in a browser note for faster checkout.",
          "Using official bank apps on mobile data or trusted private Wi-Fi, with SMS/email alerts enabled.",
          "Using the same 4-digit birth year as your phone lock and UPI PIN."
        ],
        explanation: "Public Wi-Fi networks can expose your data. Always use official apps on secure connections, set strong unique PINs, and keep transaction alerts active."
      },
      kn: {
        question: "6. ಆನ್‌ಲೈನ್ ಬ್ಯಾಂಕಿಂಗ್ ಅಥವಾ UPI ಬಳಸುವಾಗ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಯಾವುದು ಅತ್ಯಂತ ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸವಾಗಿದೆ?",
        options: [
          "ಹಣ ವರ್ಗಾಯಿಸಲು ರೈಲು ನಿಲ್ದಾಣದ ಉಚಿತ ಸಾರ್ವಜನಿಕ Wi-Fi ಬಳಸುವುದು.",
          "ವೇಗದ ಪಾವತಿಗಾಗಿ ಬ್ರೌಸರ್ ನೋಟ್‌ನಲ್ಲಿ ಡೆಬಿಟ್ ಕಾರ್ಡ್ CVV ಸೇವ್ ಮಾಡುವುದು.",
          "SMS/ಇಮೇಲ್ ಎಚ್ಚರಿಕೆಗಳೊಂದಿಗೆ ಮೊಬೈಲ್ ಡೇಟಾ ಅಥವಾ ವಿಶ್ವಾಸಾರ್ಹ ಖಾಸಗಿ Wi-Fi ನಲ್ಲಿ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ಬಳಸುವುದು.",
          "ಫೋನ್ ಲಾಕ್ ಮತ್ತು UPI PIN ಎರಡಕ್ಕೂ ಒಂದೇ 4-ಅಂಕಿಯ ಜನ್ಮ ವರ್ಷವನ್ನು ಬಳಸುವುದು."
        ],
        explanation: "ಸಾರ್ವಜನಿಕ Wi-Fi ನೆಟ್‌ವರ್ಕ್‌ಗಳು ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಅಪಾಯಕ್ಕೆ ಸಿಲುಕಿಸಬಹುದು. ಯಾವಾಗಲೂ ಸುರಕ್ಷಿತ ಸಂಪರ್ಕದಲ್ಲಿ ಅಧಿಕೃತ ಆ್ಯಪ್‌ಗಳನ್ನು ಬಳಸಿ ಮತ್ತು ವಹಿವಾಟು ಎಚ್ಚರಿಕೆಗಳನ್ನು ಸಕ್ರಿಯವಾಗಿಡಿ."
      },
      correctIndex: 2
    },
    {
      en: {
        question: "7. You get a friend request on social media from someone using your relative's name and photo, followed by a message asking for urgent ₹10,000 via UPI. What is the smartest first step?",
        options: [
          "Send the money immediately because it is an emergency.",
          "Call your relative on their known phone number to verify if the account is real.",
          "Ask the social media account for your relative's date of birth.",
          "Click the payment link they sent to check who owns it."
        ],
        explanation: "Scammers clone social media profiles using public photos. Always verify urgent money requests by calling the person directly on their saved phone number."
      },
      kn: {
        question: "7. ನಿಮ್ಮ ಸಂಬಂಧಿಕರ ಹೆಸರು ಮತ್ತು ಫೋಟೋ ಬಳಸಿ ಸಾಮಾಜಿಕ ಜಾಲತಾಣದಲ್ಲಿ ಫ್ರೆಂಡ್ ರಿಕ್ವೆಸ್ಟ್ ಬರುತ್ತದೆ, ನಂತರ ತಕ್ಷಣ UPI ಮೂಲಕ ₹10,000 ಕಳುಹಿಸಲು ಕೇಳುತ್ತಾರೆ. ಮೊದಲ ಬುದ್ಧಿವಂತ ಕ್ರಮ ಯಾವುದು?",
        options: [
          "ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಇರುವುದರಿಂದ ತಕ್ಷಣ ಹಣ ಕಳುಹಿಸಿ.",
          "ಆ ಖಾತೆ ನಿಜವೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ನಿಮ್ಮ ಸಂಬಂಧಿಕರ ಹಳೆಯ ಫೋನ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.",
          "ಸಾಮಾಜಿಕ ಜಾಲತಾಣದ ಖಾತೆಯಲ್ಲಿ ಅವರ ಜನ್ಮದಿನಾಂಕ ಕೇಳಿ.",
          "ಯಾರ ಖಾತೆ ಎಂದು ನೋಡಲು ಅವರು ಕಳುಹಿಸಿದ ಪಾವತಿ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ."
        ],
        explanation: "ವಂಚಕರು ಸಾರ್ವಜನಿಕ ಫೋಟೋಗಳನ್ನು ಬಳಸಿ ನಕಲಿ ಪ್ರೊಫೈಲ್ ರಚಿಸುತ್ತಾರೆ. ತುರ್ತು ಹಣದ ಬೇಡಿಕೆ ಬಂದಾಗ ಯಾವಾಗಲೂ ಸೇವ್ ಮಾಡಿದ ಫೋನ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಪರಿಶೀಲಿಸಿ."
      },
      correctIndex: 1
    },
    {
      en: {
        question: "8. Which password is the strongest and safest for an important email or banking account?",
        options: [
          "Kushal@2004",
          "12345678",
          "Blue!Mango#74River$Train",
          "password123"
        ],
        explanation: "Long passphrases combining unrelated words, uppercase/lowercase letters, numbers, and symbols (12+ characters) are much harder to guess or crack than names with birth years."
      },
      kn: {
        question: "8. ಪ್ರಮುಖ ಇಮೇಲ್ ಅಥವಾ ಬ್ಯಾಂಕಿಂಗ್ ಖಾತೆಗೆ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಯಾವ ಪಾಸ್‌ವರ್ಡ್ ಅತ್ಯಂತ ಬಲವಾದ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿದೆ?",
        options: [
          "Kushal@2004",
          "12345678",
          "Blue!Mango#74River$Train",
          "password123"
        ],
        explanation: "ಸಂಬಂಧವಿಲ್ಲದ ಪದಗಳು, ದೊಡ್ಡಕ್ಷರ/ಸಣ್ಣಕ್ಷರ, ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಚಿಹ್ನೆಗಳನ್ನು ಸೇರಿಸಿದ ಉದ್ದವಾದ ಪಾಸ್‌ಫ್ರೇಸ್‌ಗಳು (12+ ಅಕ್ಷರಗಳು) ಹೆಸರು ಮತ್ತು ಜನ್ಮ ವರ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು ಸುರಕ್ಷಿತವಾಗಿರುತ್ತವೆ."
      },
      correctIndex: 2
    },
    {
      en: {
        question: "9. Why should you enable Two-Factor Authentication (2FA) on your email and social media accounts?",
        options: [
          "It makes your internet speed faster.",
          "Even if someone steals your password, they cannot log in without the second verification step.",
          "It automatically blocks all spam emails forever.",
          "It lets you log in without remembering any password."
        ],
        explanation: "2FA adds a second lock (like an authenticator code or SMS verification) on top of your password, protecting your account even if your password is leaked."
      },
      kn: {
        question: "9. ನಿಮ್ಮ ಇಮೇಲ್ ಮತ್ತು ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಖಾತೆಗಳಲ್ಲಿ Two-Factor Authentication (2FA) ಏಕೆ ಆನ್ ಮಾಡಬೇಕು?",
        options: [
          "ಇದು ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ವೇಗವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.",
          "ಯಾರಾದರೂ ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಕದ್ದರೂ, ಎರಡನೇ ಪರಿಶೀಲನಾ ಹಂತವಿಲ್ಲದೆ ಅವರು ಲಾಗಿನ್ ಆಗಲು ಸಾಧ್ಯವಿಲ್ಲ.",
          "ಇದು ಎಲ್ಲಾ ಸ್ಪ್ಯಾಮ್ ಇಮೇಲ್‌ಗಳನ್ನು ಶಾಶ್ವತವಾಗಿ ತಡೆಯುತ್ತದೆ.",
          "ಯಾವುದೇ ಪಾಸ್‌ವರ್ಡ್ ನೆನಪಿಟ್ಟುಕೊಳ್ಳದೆ ಲಾಗಿನ್ ಆಗಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ."
        ],
        explanation: "2FA ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್‌ಗೆ ಎರಡನೇ ಬೀಗವನ್ನು (ಆಥೆಂಟಿಕೇಟರ್ ಕೋಡ್ ಅಥವಾ SMS) ಸೇರಿಸುತ್ತದೆ, ಪಾಸ್‌ವರ್ಡ್ ಸೋರಿಕೆಯಾದರೂ ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಕ್ಷಿಸುತ್ತದೆ."
      },
      correctIndex: 1
    },
    {
      en: {
        question: "10. If you or a family member loses money to an online financial scam in India, what is the official national helpline number to call immediately?",
        options: [
          "1930 (and report online at https://cybercrime.gov.in/)",
          "1000",
          "1800-000-000",
          "Wait 7 days before informing anyone"
        ],
        explanation: "Call 1930 immediately during the 'Golden Hour' to help freeze the fraudulent money trail, and file a formal complaint at https://cybercrime.gov.in/."
      },
      kn: {
        question: "10. ಭಾರತದಲ್ಲಿ ನಿಮಗೆ ಅಥವಾ ಕುಟುಂಬದವರಿಗೆ ಆನ್‌ಲೈನ್ ಆರ್ಥಿಕ ವಂಚನೆಯಲ್ಲಿ ಹಣ ಕಳೆದುಹೋದರೆ, ತಕ್ಷಣ ಕರೆ ಮಾಡಬೇಕಾದ ಅಧಿಕೃತ ರಾಷ್ಟ್ರೀಯ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆ ಯಾವುದು?",
        options: [
          "1930 (ಮತ್ತು https://cybercrime.gov.in/ ನಲ್ಲಿ ಆನ್‌ಲೈನ್ ದೂರು ನೀಡಿ)",
          "1000",
          "1800-000-000",
          "ಯಾರಿಗೂ ತಿಳಿಸುವ ಮೊದಲು 7 ದಿನ ಕಾಯಿರಿ"
        ],
        explanation: "ವಂಚನೆಯ ಹಣದ ಹರಿವನ್ನು ತಡೆಯಲು 'ಗೋಲ್ಡನ್ ಅವರ್' ಒಳಗೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು https://cybercrime.gov.in/ ನಲ್ಲಿ ಅಧಿಕೃತ ದೂರು ದಾಖಲಿಸಿ."
      },
      correctIndex: 0
    }
  ];

  const quizRoot = document.getElementById("quizApp");
  if (!quizRoot) return;

  let currentIndex = 0;
  let score = 0;
  let answered = false;
  let lastSelectedIndex = null;
  const userAnswers = [];

  function getLang() {
    return window.CyberI18n ? window.CyberI18n.getLang() : "en";
  }

  function renderQuestion() {
    const lang = getLang();
    const ui = quizUi[lang];
    const rawItem = quizData[currentIndex];
    const item = rawItem[lang];
    const progressPercent = Math.round((currentIndex / quizData.length) * 100);

    quizRoot.innerHTML = `
      <div class="quiz-progress-wrap">
        <div class="quiz-progress-meta">
          <span>${ui.questionOf(currentIndex + 1, quizData.length)}</span>
          <span>${ui.scoreLabel(score)}</span>
        </div>
        <div class="quiz-progress-track" aria-label="Quiz progress">
          <div class="quiz-progress-fill" style="width: ${progressPercent}%"></div>
        </div>
      </div>

      <h2 class="quiz-question">${item.question}</h2>

      <div class="quiz-options" role="radiogroup" aria-label="Answer choices">
        ${item.options
          .map(function (opt, idx) {
            return `<button type="button" class="quiz-option" data-index="${idx}">
              <strong>${String.fromCharCode(65 + idx)}.</strong>
              <span>${opt}</span>
            </button>`;
          })
          .join("")}
      </div>

      <div id="quizFeedback" class="quiz-feedback" aria-live="polite"></div>

      <div class="quiz-actions">
        <button type="button" id="nextQuestionBtn" class="btn btn-primary" style="display: none;">
          ${currentIndex === quizData.length - 1 ? ui.resultsBtn : ui.nextBtn}
        </button>
      </div>
    `;

    const optionButtons = quizRoot.querySelectorAll(".quiz-option");
    optionButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (answered) return;
        handleAnswer(Number(btn.getAttribute("data-index")), false);
      });
    });

    const nextBtn = document.getElementById("nextQuestionBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        currentIndex += 1;
        answered = false;
        lastSelectedIndex = null;
        if (currentIndex < quizData.length) {
          renderQuestion();
        } else {
          try {
            const key = "cyberSafetyImpactStats";
            const st = JSON.parse(localStorage.getItem(key) || "{}");
            st.quizAttempts = (Number(st.quizAttempts) || 0) + 1;
            st.quizTotalPercent = (Number(st.quizTotalPercent) || 0) + Math.round((score / quizData.length) * 100);
            st.missedTypes = st.missedTypes || {};
            userAnswers.forEach(function (a) {
              if (!a.isCorrect) {
                const map = ["upi", "phishing", "digital_arrest", "job_scam", "otp", "payment", "impersonation", "passwords", "account_2fa", "reporting"];
                const cat = map[a.questionIndex] || "other";
                st.missedTypes[cat] = (Number(st.missedTypes[cat]) || 0) + 1;
              }
            });
            localStorage.setItem(key, JSON.stringify(st));
          } catch (e) {}
          renderResults();
        }
      });
    }

    if (answered && lastSelectedIndex !== null) {
      applyAnswerUI(lastSelectedIndex);
    }
  }

  function applyAnswerUI(selectedIndex) {
    const lang = getLang();
    const ui = quizUi[lang];
    const rawItem = quizData[currentIndex];
    const item = rawItem[lang];
    const isCorrect = selectedIndex === rawItem.correctIndex;

    const optionButtons = quizRoot.querySelectorAll(".quiz-option");
    optionButtons.forEach(function (btn, idx) {
      btn.disabled = true;
      if (idx === rawItem.correctIndex) {
        btn.classList.add("correct");
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add("incorrect");
      }
    });

    const feedback = document.getElementById("quizFeedback");
    if (feedback) {
      feedback.className = "quiz-feedback show " + (isCorrect ? "correct" : "incorrect");
      feedback.innerHTML = `
        <strong>${isCorrect ? ui.correctTitle : ui.incorrectTitle}</strong>
        <p style="margin: 0.35rem 0 0;">${item.explanation}</p>
      `;
    }

    const nextBtn = document.getElementById("nextQuestionBtn");
    if (nextBtn) {
      nextBtn.style.display = "inline-flex";
    }
  }

  function handleAnswer(selectedIndex) {
    answered = true;
    lastSelectedIndex = selectedIndex;
    const rawItem = quizData[currentIndex];
    const isCorrect = selectedIndex === rawItem.correctIndex;
    if (isCorrect) {
      score += 1;
    }

    userAnswers.push({
      questionIndex: currentIndex,
      selectedIndex: selectedIndex,
      isCorrect: isCorrect
    });

    applyAnswerUI(selectedIndex);

    const nextBtn = document.getElementById("nextQuestionBtn");
    if (nextBtn) {
      nextBtn.focus();
    }
  }

  function renderResults() {
    const lang = getLang();
    const ui = quizUi[lang];
    const percent = Math.round((score / quizData.length) * 100);
    let badgeTitle = ui.badgeKeep;
    let badgeMessage = ui.msgKeep;

    if (percent >= 80) {
      badgeTitle = ui.badgeChamp;
      badgeMessage = ui.msgChamp;
    } else if (percent >= 50) {
      badgeTitle = ui.badgeGood;
      badgeMessage = ui.msgGood;
    }

    quizRoot.innerHTML = `
      <div class="quiz-result-summary">
        <div class="score-circle">
          <strong>${score}/${quizData.length}</strong>
          <span>${ui.scoreSuffix(percent)}</span>
        </div>
        <h2 style="margin: 0 0 0.4rem; color: var(--navy-900);">${badgeTitle}</h2>
        <p style="margin: 0 auto 1.25rem; max-width: 54ch; color: var(--text-muted);">${badgeMessage}</p>
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem;">
          <button type="button" id="retakeQuizBtn" class="btn btn-primary">${ui.retakeBtn}</button>
          <a href="scams.html" class="btn btn-outline-navy">${ui.reviewScamsBtn}</a>
          <a href="report.html" class="btn btn-outline-navy">${ui.reportGuideBtn}</a>
        </div>
      </div>

      <div class="review-list">
        <h3 style="margin: 0.5rem 0 0; color: var(--navy-900);">${ui.answerReviewTitle}</h3>
        ${userAnswers
          .map(function (entry) {
            const rawItem = quizData[entry.questionIndex];
            const item = rawItem[lang];
            const selectedText = item.options[entry.selectedIndex];
            const correctText = item.options[rawItem.correctIndex];
            return `
              <div class="review-item">
                <p style="margin: 0 0 0.4rem; font-weight: 700; color: var(--navy-900);">${item.question}</p>
                <p style="margin: 0 0 0.25rem; font-size: 0.92rem; color: ${entry.isCorrect ? "var(--safe-text)" : "var(--danger-text)"};">
                  <strong>${ui.yourAnswer}</strong> ${selectedText} ${entry.isCorrect ? "✓" : "✕"}
                </p>
                ${
                  !entry.isCorrect
                    ? `<p style="margin: 0 0 0.25rem; font-size: 0.92rem; color: var(--safe-text);"><strong>${ui.correctAnswer}</strong> ${correctText}</p>`
                    : ""
                }
                <p style="margin: 0.35rem 0 0; font-size: 0.9rem; color: var(--text-muted);">${item.explanation}</p>
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    const retakeBtn = document.getElementById("retakeQuizBtn");
    if (retakeBtn) {
      retakeBtn.addEventListener("click", function () {
        currentIndex = 0;
        score = 0;
        answered = false;
        lastSelectedIndex = null;
        userAnswers.length = 0;
        renderQuestion();
      });
    }
  }

  document.addEventListener("cyberSafety:langChange", function () {
    if (currentIndex < quizData.length) {
      renderQuestion();
    } else {
      renderResults();
    }
  });

  renderQuestion();
})();
