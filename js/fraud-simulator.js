/**
 * CyberGuard India - Interactive Real-Life Cyber Fraud Simulator
 * 10 realistic educational scenarios (fictional names, numbers, and *.invalid domains)
 * Supports Children Level, Adults & Seniors Level, and All Scenarios Challenge
 * in both English and Kannada with live language switching & audio playback.
 */

(function () {
  "use strict";

  const hasSpeech = "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";

  const scenarios = [
    {
      id: "bank_otp",
      levels: ["all", "adults"],
      correctIndex: 1,
      en: {
        channel: "Phone Call",
        sender: "Caller: 'Vikram' (+91-90000-00101)",
        title: "1. Fake Bank Employee Calling for OTP",
        message: "\"Hello Sir, I am calling from National Bank Head Office. Your ATM card is being blocked tonight. To keep it active, please read out the 6-digit OTP we just sent to your SMS.\"",
        options: [
          "Read the 6-digit OTP politely so the card stays active.",
          "Refuse to share the OTP and hang up immediately.",
          "Give only the first 3 digits of the OTP to test them."
        ],
        why: "Sharing an OTP—even partially—allows scammers to authorize a real money transfer or card transaction from your account. Real bank employees NEVER ask for OTPs.",
        correctResponse: "Hang up immediately. If you want to check your card status, call the official number printed on the back of your debit card."
      },
      kn: {
        channel: "ಫೋನ್ ಕರೆ",
        sender: "ಕರೆ ಮಾಡಿದವರು: 'ವಿಕ್ರಮ್' (+91-90000-00101)",
        title: "1. OTP ಕೇಳುವ ನಕಲಿ ಬ್ಯಾಂಕ್ ಉದ್ಯೋಗಿ",
        message: "\"ನಮಸ್ಕಾರ ಸರ್, ನಾನು ಬ್ಯಾಂಕ್ ಹೆಡ್ ಆಫೀಸ್‌ನಿಂದ ಮಾತನಾಡುತ್ತಿದ್ದೇನೆ. ಇಂದು ರಾತ್ರಿ ನಿಮ್ಮ ATM ಕಾರ್ಡ್ ಬ್ಲಾಕ್ ಆಗಲಿದೆ. ಅದನ್ನು ಚಾಲನೆಯಲ್ಲಿಡಲು ನಿಮ್ಮ SMS ಗೆ ಬಂದ 6-ಅಂಕಿಯ OTP ಹೇಳಿ.\"",
        options: [
          "ಕಾರ್ಡ್ ಚಾಲನೆಯಲ್ಲಿರಲು 6-ಅಂಕಿಯ OTP ಓದಿ ಹೇಳುವುದು.",
          "OTP ಹಂಚಿಕೊಳ್ಳಲು ನಿರಾಕರಿಸಿ ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸುವುದು.",
          "ಪರೀಕ್ಷಿಸಲು OTP ಯ ಮೊದಲ 3 ಅಂಕಿಗಳನ್ನು ಮಾತ್ರ ಹೇಳುವುದು."
        ],
        why: "OTP ಹಂಚಿಕೊಳ್ಳುವುದರಿಂದ ವಂಚಕರು ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ವರ್ಗಾಯಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ. ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿ ಎಂದಿಗೂ OTP ಕೇಳುವುದಿಲ್ಲ.",
        correctResponse: "ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ. ಪರಿಶೀಲಿಸಲು ನಿಮ್ಮ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಹಿಂದಿರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ."
      }
    },
    {
      id: "family_emergency",
      levels: ["all", "adults"],
      correctIndex: 2,
      en: {
        channel: "WhatsApp Message",
        sender: "Unknown Number (+91-90000-00202) using Cousin's Photo",
        title: "2. WhatsApp Family Emergency Money Request",
        message: "\"Hi, my phone fell and broke so I am messaging from a friend's number. I am stuck at City Hospital and need ₹12,000 urgently via UPI. Please send right now, don't call—no network!\"",
        options: [
          "Send ₹12,000 right away because it looks like your cousin's photo.",
          "Ask them to send a selfie on WhatsApp first.",
          "Call your cousin on their original saved phone number to verify."
        ],
        why: "Scammers download public profile photos and create fake urgency ('don't call, hospital emergency') so you send money without checking.",
        correctResponse: "Always call your relative on their original saved phone number—or call another family member—before sending any money."
      },
      kn: {
        channel: "WhatsApp ಸಂದೇಶ",
        sender: "ಅಪರಿಚಿತ ಸಂಖ್ಯೆ (+91-90000-00202) ಸಂಬಂಧಿಕರ ಫೋಟೋದೊಂದಿಗೆ",
        title: "2. WhatsApp ನಲ್ಲಿ ಕುಟುಂಬದ ತುರ್ತು ಹಣದ ಬೇಡಿಕೆ",
        message: "\"ಹಾಯ್, ನನ್ನ ಫೋನ್ ಒಡೆದು ಹೋಗಿದೆ, ಸ್ನೇಹಿತರ ನಂಬರ್‌ನಿಂದ ಮೆಸೇಜ್ ಮಾಡುತ್ತಿದ್ದೇನೆ. ಸಿಟಿ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ತುರ್ತು ₹12,000 ಬೇಕು, ತಕ್ಷಣ UPI ಮಾಡಿ. ಕರೆ ಮಾಡಬೇಡಿ—ನೆಟ್‌ವರ್ಕ್ ಇಲ್ಲ!\"",
        options: [
          "ಅವರ ಫೋಟೋ ಇರುವುದರಿಂದ ತಕ್ಷಣ ₹12,000 ಕಳುಹಿಸುವುದು.",
          "ಮೊದಲು WhatsApp ನಲ್ಲಿ ಸೆಲ್ಫಿ ಕಳುಹಿಸಲು ಹೇಳುವುದು.",
          "ದೃಢಪಡಿಸಲು ನಿಮ್ಮ ಸಂಬಂಧಿಕರ ಹಳೆಯ ಸೇವ್ ಮಾಡಿದ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡುವುದು."
        ],
        why: "ವಂಚಕರು ಸಾರ್ವಜನಿಕ ಫೋಟೋ ಬಳಸಿ ಸುಳ್ಳು ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಸೃಷ್ಟಿಸುತ್ತಾರೆ ಮತ್ತು ಕರೆ ಮಾಡದಂತೆ ತಡೆಯುತ್ತಾರೆ.",
        correctResponse: "ಹಣ ಕಳುಹಿಸುವ ಮೊದಲು ಯಾವಾಗಲೂ ಆ ವ್ಯಕ್ತಿಯ ಹಳೆಯ ಫೋನ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."
      }
    },
    {
      id: "electricity_bill",
      levels: ["all", "adults"],
      correctIndex: 0,
      en: {
        channel: "SMS Alert",
        sender: "Sender: +91-90000-00303",
        title: "3. Fake Electricity Bill Payment Link",
        message: "\"URGENT: Your home electricity meter will be disconnected tonight at 9:30 PM due to unpaid bill. Pay ₹10 verification fee at http://power-pay-example.invalid or call +91-90000-00303.\"",
        options: [
          "Ignore the link/number and check your official electricity board app or paper bill.",
          "Click the link and pay ₹10 quickly so power is not cut.",
          "Call the mobile number in the SMS and ask them to check your meter."
        ],
        why: "Calling the scammer's mobile number or clicking fake payment links leads to screen-sharing traps or stolen card/UPI details.",
        correctResponse: "Delete the SMS and check your official electricity board website/app directly."
      },
      kn: {
        channel: "SMS ಎಚ್ಚರಿಕೆ",
        sender: "ಕಳುಹಿಸಿದವರು: +91-90000-00303",
        title: "3. ನಕಲಿ ವಿದ್ಯುತ್ ಬಿಲ್ ಪಾವತಿ ಲಿಂಕ್",
        message: "\"ತುರ್ತು: ಬಾಕಿ ಬಿಲ್ ಕಾರಣದಿಂದ ಇಂದು ರಾತ್ರಿ 9:30 ಕ್ಕೆ ನಿಮ್ಮ ಮನೆಯ ವಿದ್ಯುತ್ ಕಡಿತಗೊಳ್ಳಲಿದೆ. http://power-pay-example.invalid ನಲ್ಲಿ ₹10 ಪಾವತಿಸಿ ಅಥವಾ +91-90000-00303 ಗೆ ಕರೆ ಮಾಡಿ.\"",
        options: [
          "ಲಿಂಕ್/ಸಂಖ್ಯೆಯನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ ನಿಮ್ಮ ಅಧಿಕೃತ ವಿದ್ಯುತ್ ಮಂಡಳಿ ಆ್ಯಪ್ ಅಥವಾ ಬಿಲ್ ಪರಿಶೀಲಿಸುವುದು.",
          "ವಿದ್ಯುತ್ ಕಡಿತಗೊಳ್ಳದಿರಲು ಬೇಗ ಲಿಂಕ್ ಒತ್ತಿ ₹10 ಪಾವತಿಸುವುದು.",
          "SMS ನಲ್ಲಿರುವ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ವಿಚಾರಿಸುವುದು."
        ],
        why: "ನಕಲಿ ಲಿಂಕ್ ಒತ್ತುವುದು ಅಥವಾ SMS ನಲ್ಲಿರುವ ವೈಯಕ್ತಿಕ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡುವುದು ಬ್ಯಾಂಕ್/UPI ವಂಚನೆಗೆ ದಾರಿ ಮಾಡಿಕೊಡುತ್ತದೆ.",
        correctResponse: "SMS ಅನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಅಧಿಕೃತ ವಿದ್ಯುತ್ ಮಂಡಳಿ ಆ್ಯಪ್ ಅಥವಾ ಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ."
      }
    },
    {
      id: "upi_collect",
      levels: ["all", "adults"],
      correctIndex: 1,
      en: {
        channel: "UPI Payment App",
        sender: "Buyer 'Rohan_99' (rohan@example-upi.invalid)",
        title: "4. UPI Collect Request Scam",
        message: "You are selling an old bicycle for ₹3,000. The buyer sends a UPI notification saying: 'Rohan_99 has requested ₹3,000 from you. Enter UPI PIN to Approve' and tells you: 'Tap Pay and enter PIN to receive ₹3,000!'",
        options: [
          "Enter your UPI PIN to receive the ₹3,000 into your bank.",
          "Decline the Collect Request immediately—entering PIN sends money OUT.",
          "Enter your PIN twice just to be sure."
        ],
        why: "Approving a 'Collect / Request Money' prompt with your UPI PIN ALWAYS deducts money from your account—it never adds money.",
        correctResponse: "Tap 'Decline' and block the buyer. You never enter a UPI PIN to receive money."
      },
      kn: {
        channel: "UPI ಪಾವತಿ ಆ್ಯಪ್",
        sender: "ಖರೀದಿದಾರ 'Rohan_99' (rohan@example-upi.invalid)",
        title: "4. UPI Collect Request ವಂಚನೆ",
        message: "ನೀವು ₹3,000 ಕ್ಕೆ ಹಳೆಯ ಸೈಕಲ್ ಮಾರುತ್ತಿದ್ದೀರಿ. ಖರೀದಿದಾರರು '₹3,000 ಪಾವತಿಸಲು ವಿನಂತಿ (Request Money)' ಕಳುಹಿಸಿ: 'ಹಣ ಪಡೆಯಲು Pay ಒತ್ತಿ UPI PIN ಹಾಕಿ!' ಎಂದು ಹೇಳುತ್ತಾರೆ.",
        options: [
          "ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ ₹3,000 ಬರಲು UPI PIN ನಮೂದಿಸುವುದು.",
          "ತಕ್ಷಣ Collect Request ತಿರಸ್ಕರಿಸುವುದು—PIN ಹಾಕಿದರೆ ನಿಮ್ಮ ಹಣ ಹೊರಗೆ ಹೋಗುತ್ತದೆ.",
          "ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಎರಡು ಬಾರಿ PIN ಹಾಕುವುದು."
        ],
        why: "'Request Money' ವಿನಂತಿಯನ್ನು ಒಪ್ಪಿ UPI PIN ಹಾಕಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ, ಹಣ ಬರುವುದಿಲ್ಲ.",
        correctResponse: "'Decline' ಒತ್ತಿ ವಿನಂತಿಯನ್ನು ತಿರಸ್ಕರಿಸಿ. ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ UPI PIN ಹಾಕಬೇಡಿ."
      }
    },
    {
      id: "lottery_win",
      levels: ["all", "adults", "kids"],
      correctIndex: 2,
      en: {
        channel: "WhatsApp / SMS",
        sender: "Prize Desk (+91-90000-00505)",
        title: "5. Fake Lottery Winning Message",
        message: "\"CONGRATULATIONS! Your mobile number won ₹25,00,000 in the Mega Lucky Draw! Pay a small ₹2,000 processing & GST fee before 4 PM to unlock your prize!\"",
        options: [
          "Pay ₹2,000 quickly because ₹25 Lakhs is a huge prize.",
          "Share your Aadhaar and bank passbook photo so they can verify you.",
          "Ignore and delete it—you cannot win a lottery you never entered."
        ],
        why: "Advance-fee lottery scams steal the 'processing fee' and then keep demanding more fake taxes, while also harvesting your ID documents.",
        correctResponse: "Never pay a fee to claim a prize. Block the number and delete the message."
      },
      kn: {
        channel: "WhatsApp / SMS",
        sender: "ಬಹುಮಾನ ವಿಭಾಗ (+91-90000-00505)",
        title: "5. ನಕಲಿ ಲಾಟರಿ ಗೆಲುವಿನ ಸಂದೇಶ",
        message: "\"ಅಭಿನಂದನೆಗಳು! ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮೆಗಾ ಲಕ್ಕಿ ಡ್ರಾದಲ್ಲಿ ₹25,00,000 ಗೆದ್ದಿದೆ! ಬಹುಮಾನ ಪಡೆಯಲು ಸಂಜೆ 4 ಗಂಟೆಯೊಳಗೆ ₹2,000 ಪ್ರಕ್ರಿಯೆ ಮತ್ತು GST ಶುಲ್ಕ ಪಾವತಿಸಿ!\"",
        options: [
          "₹25 ಲಕ್ಷ ದೊಡ್ಡ ಬಹುಮಾನವಾದ್ದರಿಂದ ಬೇಗ ₹2,000 ಪಾವತಿಸುವುದು.",
          "ಪರಿಶೀಲನೆಗಾಗಿ ನಿಮ್ಮ ಆಧಾರ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಫೋಟೋ ಕಳುಹಿಸುವುದು.",
          "ಅದನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ ಅಳಿಸುವುದು—ನೀವು ಭಾಗವಹಿಸದ ಲಾಟರಿ ಗೆಲ್ಲಲು ಸಾಧ್ಯವಿಲ್ಲ."
        ],
        why: "ಬಹುಮಾನ ಪಡೆಯಲು ಮುಂಗಡ ಶುಲ್ಕ ಕೇಳುವುದು ಯಾವಾಗಲೂ ವಂಚನೆಯಾಗಿರುತ್ತದೆ. ಅವರು ನಿಮ್ಮ ಹಣ ಮತ್ತು ID ವಿವರಗಳನ್ನು ಕದಿಯುತ್ತಾರೆ.",
        correctResponse: "ಬಹುಮಾನ ಪಡೆಯಲು ಎಂದಿಗೂ ಹಣ ಕಟ್ಟಬೇಡಿ. ಸಂಖ್ಯೆಯನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ."
      }
    },
    {
      id: "wfh_job",
      levels: ["all", "adults"],
      correctIndex: 0,
      en: {
        channel: "Telegram / WhatsApp",
        sender: "HR 'Ananya' (@hr-hiring-example.invalid)",
        title: "6. Fake Work-From-Home Job Offer",
        message: "\"Part-Time Job! Earn ₹5,000 daily by liking videos from home. Guaranteed income! Just pay ₹1,500 refundable security deposit to activate your task portal.\"",
        options: [
          "Refuse and block—real jobs never ask employees to pay a registration or security fee.",
          "Pay ₹1,500 since it says 'refundable'.",
          "Send your bank account login so they can deposit your daily salary."
        ],
        why: "Task-based WFH scams lure victims with small initial payouts or 'refundable' deposits, then trap them into paying larger sums.",
        correctResponse: "Block the account immediately. Genuine employers pay you—they do not ask you to pay to work."
      },
      kn: {
        channel: "Telegram / WhatsApp",
        sender: "HR 'ಅನನ್ಯ' (@hr-hiring-example.invalid)",
        title: "6. ನಕಲಿ ವರ್ಕ್-ಫ್ರಮ್-ಹೋಮ್ ಉದ್ಯೋಗ ಆಫರ್",
        message: "\"ಪಾರ್ಟ್-ಟೈಮ್ ಉದ್ಯೋಗ! ಮನೆಯಿಂದಲೇ ವೀಡಿಯೊ ಲೈಕ್ ಮಾಡಿ ದಿನಕ್ಕೆ ₹5,000 ಗಳಿಸಿ! ನಿಮ್ಮ ಪೋರ್ಟಲ್ ಸಕ್ರಿಯಗೊಳಿಸಲು ₹1,500 ಮರುಪಾವತಿಸುವ ಭದ್ರತಾ ಠೇವಣಿ ಪಾವತಿಸಿ.\"",
        options: [
          "ನಿರಾಕರಿಸಿ ಬ್ಲಾಕ್ ಮಾಡುವುದು—ನಿಜವಾದ ಉದ್ಯೋಗಗಳು ಎಂದಿಗೂ ನೋಂದಣಿ ಅಥವಾ ಭದ್ರತಾ ಶುಲ್ಕ ಕೇಳುವುದಿಲ್ಲ.",
          "'ಮರುಪಾವತಿಸಲಾಗುತ್ತದೆ' ಎಂದು ಹೇಳಿರುವುದರಿಂದ ₹1,500 ಪಾವತಿಸುವುದು.",
          "ದೈನಂದಿನ ಸಂಬಳ ಹಾಕಲು ಬ್ಯಾಂಕ್ ಲಾಗಿನ್ ವಿವರ ನೀಡುವುದು."
        ],
        why: "ಇಂತಹ ಟಾಸ್ಕ್-ಆಧಾರಿತ ಉದ್ಯೋಗ ವಂಚನೆಗಳು ಮೊದಲು ಸಣ್ಣ ಶುಲ್ಕ ಕೇಳಿ ನಂತರ ದೊಡ್ಡ ಮೊತ್ತವನ್ನು ಕದಿಯುತ್ತವೆ.",
        correctResponse: "ತಕ್ಷಣ ಖಾತೆಯನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ. ನಿಜವಾದ ಕಂಪನಿಗಳು ಕೆಲಸಕ್ಕೆ ಹಣ ಕೇಳುವುದಿಲ್ಲ."
      }
    },
    {
      id: "digital_arrest",
      levels: ["all", "adults"],
      correctIndex: 1,
      en: {
        channel: "Video Call",
        sender: "Caller in Fake Uniform (+91-90000-00707)",
        title: "7. Digital Arrest Video Call",
        message: "\"This is Cyber Crime Branch. A parcel with illegal passports was caught in your Aadhaar name. You are under DIGITAL ARREST—do not disconnect this video call and transfer ₹50,000 to our 'RBI verification account'!\"",
        options: [
          "Stay on the video call and transfer ₹50,000 out of fear.",
          "Hang up immediately—'digital arrest' does not exist in Indian law.",
          "Show your ATM card and Aadhaar card on the camera."
        ],
        why: "Indian police and courts NEVER conduct 'digital arrests' over video calls or ask citizens to transfer money to prove innocence.",
        correctResponse: "End the call at once, inform a family member, and report the number at https://cybercrime.gov.in/ or 1930."
      },
      kn: {
        channel: "ವೀಡಿಯೊ ಕರೆ",
        sender: "ನಕಲಿ ಸಮವಸ್ತ್ರದಲ್ಲಿ ಕರೆ (+91-90000-00707)",
        title: "7. ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ವೀಡಿಯೊ ಕರೆ",
        message: "\"ಇದು ಸೈಬರ್ ಕ್ರೈಂ ಬ್ರಾಂಚ್. ನಿಮ್ಮ ಆಧಾರ್ ಹೆಸರಿನಲ್ಲಿ ಅಕ್ರಮ ಪಾರ್ಸೆಲ್ ಸಿಕ್ಕಿದೆ. ನೀವು ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಆಗಿದ್ದೀರಿ—ಈ ವೀಡಿಯೊ ಕರೆ ಕಟ್ ಮಾಡಬೇಡಿ ಮತ್ತು ಪರಿಶೀಲನೆಗೆ ₹50,000 ವರ್ಗಾಯಿಸಿ!\"",
        options: [
          "ಭಯದಿಂದ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿಯೇ ಇದ್ದು ₹50,000 ವರ್ಗಾಯಿಸುವುದು.",
          "ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸುವುದು—ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಇಲ್ಲ.",
          "ಕ್ಯಾಮೆರಾ ಮುಂದೆ ನಿಮ್ಮ ATM ಕಾರ್ಡ್ ಮತ್ತು ಆಧಾರ್ ತೋರಿಸುವುದು."
        ],
        why: "ಭಾರತೀಯ ಪೊಲೀಸರು ಎಂದಿಗೂ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಹಣ ವರ್ಗಾಯಿಸಲು ಕೇಳುವುದಿಲ್ಲ.",
        correctResponse: "ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ, ಕುಟುಂಬದವರಿಗೆ ತಿಳಿಸಿ ಮತ್ತು 1930 ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ."
      }
    },
    {
      id: "gaming_reward",
      levels: ["all", "kids"],
      correctIndex: 2,
      en: {
        channel: "Online Game Chat",
        sender: "Player 'ProWinner_X'",
        title: "8. Fake Gaming Reward Link Targeting Children",
        message: "\"Hey kid! Click http://free-diamonds-example.invalid to get 10,000 FREE Game Diamonds! Just enter your game password and your parent's UPI ID!\"",
        options: [
          "Click the link and enter your game password.",
          "Ask your friend to try it first.",
          "Do not click—leave the chat and tell a parent or trusted adult."
        ],
        why: "Fake gaming reward links steal your game account and try to trick children into entering a parent's payment details.",
        correctResponse: "Never click free-reward links or share passwords. Close the chat and tell your Mom or Dad."
      },
      kn: {
        channel: "ಆನ್‌ಲೈನ್ ಗೇಮ್ ಚಾಟ್",
        sender: "ಆಟಗಾರ 'ProWinner_X'",
        title: "8. ಮಕ್ಕಳನ್ನು ಗುರಿಯಾಗಿಸುವ ನಕಲಿ ಗೇಮಿಂಗ್ ಬಹುಮಾನ ಲಿಂಕ್",
        message: "\"ಹೇ! 10,000 ಉಚಿತ ಗೇಮ್ ಡೈಮಂಡ್ಸ್ ಪಡೆಯಲು http://free-diamonds-example.invalid ಕ್ಲಿಕ್ ಮಾಡು! ನಿನ್ನ ಗೇಮ್ ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು ಪೋಷಕರ UPI ID ಹಾಕು!\"",
        options: [
          "ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ಗೇಮ್ ಪಾಸ್‌ವರ್ಡ್ ಹಾಕುವುದು.",
          "ಮೊದಲು ಸ್ನೇಹಿತನಿಗೆ ಪ್ರಯತ್ನಿಸಲು ಹೇಳುವುದು.",
          "ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ—ಚಾಟ್ ಬಿಟ್ಟು ಪೋಷಕರಿಗೆ ಅಥವಾ ಹಿರಿಯರಿಗೆ ತಿಳಿಸುವುದು."
        ],
        why: "ನಕಲಿ ಗೇಮಿಂಗ್ ಬಹುಮಾನದ ಲಿಂಕ್‌ಗಳು ನಿಮ್ಮ ಗೇಮ್ ಖಾತೆಯನ್ನು ಕದಿಯುತ್ತವೆ ಮತ್ತು ಪೋಷಕರ ಪಾವತಿ ವಿವರಗಳನ್ನು ಪಡೆಯಲು ಪ್ರಯತ್ನಿಸುತ್ತವೆ.",
        correctResponse: "ಉಚಿತ ಬಹುಮಾನದ ಲಿಂಕ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ. ಚಾಟ್ ಮುಚ್ಚಿ ಅಮ್ಮ ಅಥವಾ ಅಪ್ಪನಿಗೆ ತಿಳಿಸಿ."
      }
    },
    {
      id: "cyberbullying",
      levels: ["all", "kids"],
      correctIndex: 0,
      en: {
        channel: "Group Chat",
        sender: "User 'Shadow_00'",
        title: "9. Cyberbullying Message",
        message: "\"Everyone in class thinks you are a loser! Send me ₹500 or I will post embarrassing edited photos of you online!\"",
        options: [
          "Do not reply or pay—save a screenshot, block them, and tell a parent or teacher immediately.",
          "Send a mean message back to scare them.",
          "Delete everything and keep it a secret."
        ],
        why: "Replying escalates bullying, and hiding it lets bullies continue. Saving proof and telling a trusted adult stops it safely.",
        correctResponse: "Take a screenshot, block the bully, and show a parent, teacher, or school counselor right away."
      },
      kn: {
        channel: "ಗುಂಪು ಚಾಟ್",
        sender: "ಬಳಕೆದಾರ 'Shadow_00'",
        title: "9. ಸೈಬರ್ ಬುಲ್ಲಿಯಿಂಗ್ (ಆನ್‌ಲೈನ್ ಕಿರುಕುಳ) ಸಂದೇಶ",
        message: "\"ತರಗತಿಯಲ್ಲಿ ಎಲ್ಲರೂ ನಿನ್ನನ್ನು ನೋಡಿ ನಗುತ್ತಾರೆ! ನನಗೆ ₹500 ಕಳುಹಿಸು ಇಲ್ಲದಿದ್ದರೆ ನಿನ್ನ ಕೆಟ್ಟ ಫೋಟೋಗಳನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹಾಕುತ್ತೇನೆ!\"",
        options: [
          "ಉತ್ತರಿಸಬೇಡಿ ಅಥವಾ ಹಣ ಕೊಡಬೇಡಿ—ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಉಳಿಸಿ, ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು ತಕ್ಷಣ ಪೋಷಕರಿಗೆ ಅಥವಾ ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ.",
          "ಅವರನ್ನು ಹೆದರಿಸಲು ವಾಪಸ್ ಕೆಟ್ಟ ಸಂದೇಶ ಕಳುಹಿಸುವುದು.",
          "ಎಲ್ಲವನ್ನೂ ಅಳಿಸಿ ರಹಸ್ಯವಾಗಿಡುವುದು."
        ],
        why: "ಉತ್ತರಿಸುವುದರಿಂದ ಕಿರುಕುಳ ಹೆಚ್ಚಾಗುತ್ತದೆ ಮತ್ತು ರಹಸ್ಯವಾಗಿಟ್ಟರೆ ನಿಮಗೆ ಸಹಾಯ ಸಿಗುವುದಿಲ್ಲ.",
        correctResponse: "ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದುಕೊಳ್ಳಿ, ಅವರನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು ತಕ್ಷಣ ಪೋಷಕರಿಗೆ ಅಥವಾ ಶಿಕ್ಷಕರಿಗೆ ತೋರಿಸಿ."
      }
    },
    {
      id: "fake_friend_request",
      levels: ["all", "kids"],
      correctIndex: 1,
      en: {
        channel: "Social Media",
        sender: "Account 'Aarav_Class7_Real' (0 mutual friends, created yesterday)",
        title: "10. Fake Social Media Friend Request",
        message: "\"Hey! Accept my new account request and tell me your home address and school bus timing so we can hang out!\"",
        options: [
          "Accept and share your school bus timing.",
          "Decline and block the account—never share personal details with unverified accounts.",
          "Send your phone number so they can call you."
        ],
        why: "New accounts with no mutual friends asking for your home address or daily schedule are a major safety risk.",
        correctResponse: "Decline the request, keep your profile private, and check with your parents."
      },
      kn: {
        channel: "ಸಾಮಾಜಿಕ ಜಾಲತಾಣ",
        sender: "ಖಾತೆ 'Aarav_Class7_Real' (ಪರಸ್ಪರ ಸ್ನೇಹಿತರಿಲ್ಲ, ನಿನ್ನೆ ರಚಿಸಲಾಗಿದೆ)",
        title: "10. ನಕಲಿ ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಫ್ರೆಂಡ್ ರಿಕ್ವೆಸ್ಟ್",
        message: "\"ಹಾಯ್! ನನ್ನ ಹೊಸ ಖಾತೆಯ ರಿಕ್ವೆಸ್ಟ್ ಒಪ್ಪಿಕೋ ಮತ್ತು ನಾವು ಭೇಟಿಯಾಗಲು ನಿನ್ನ ಮನೆ ವಿಳಾಸ ಹಾಗೂ ಶಾಲಾ ಬಸ್ ಸಮಯ ತಿಳಿಸು!\"",
        options: [
          "ಒಪ್ಪಿಕೊಂಡು ಶಾಲಾ ಬಸ್ ಸಮಯವನ್ನು ಹಂಚಿಕೊಳ್ಳುವುದು.",
          "ರಿಕ್ವೆಸ್ಟ್ ತಿರಸ್ಕರಿಸಿ ಬ್ಲಾಕ್ ಮಾಡುವುದು—ದೃಢೀಕರಿಸದ ಖಾತೆಗಳಿಗೆ ವೈಯಕ್ತಿಕ ವಿವರ ನೀಡಬೇಡಿ.",
          "ಅವರು ಕರೆ ಮಾಡಲು ನಿಮ್ಮ ಫೋನ್ ಸಂಖ್ಯೆ ಕಳುಹಿಸುವುದು."
        ],
        why: "ಪರಸ್ಪರ ಸ್ನೇಹಿತರಿಲ್ಲದ ಹೊಸ ಖಾತೆಗಳು ಮನೆ ವಿಳಾಸ ಅಥವಾ ಶಾಲೆಯ ಸಮಯ ಕೇಳುವುದು ದೊಡ್ಡ ಅಪಾಯವಾಗಿದೆ.",
        correctResponse: "ವಿನಂತಿಯನ್ನು ತಿರಸ್ಕರಿಸಿ, ಪ್ರೊಫೈಲ್ ಅನ್ನು Private ಆಗಿಡಿ ಮತ್ತು ಪೋಷಕರಿಗೆ ತಿಳಿಸಿ."
      }
    }
  ];

  let currentLevel = "all";
  let activeList = scenarios.slice();
  let currentIdx = 0;
  let score = 0;
  let answered = false;
  let selectedOpt = null;
  const history = [];

  function getLang() {
    return window.CyberI18n ? window.CyberI18n.getLang() : "en";
  }

  function speakText(text) {
    if (!hasSpeech || !text) return;
    try {
      window.speechSynthesis.cancel();
      const u = new window.SpeechSynthesisUtterance(text);
      u.lang = getLang() === "kn" ? "kn-IN" : "en-IN";
      u.rate = 0.94;
      window.speechSynthesis.speak(u);
    } catch (e) {
      // Ignore
    }
  }

  function setLevel(level) {
    currentLevel = level;
    activeList = scenarios.filter(function (s) {
      return s.levels.indexOf(level) !== -1;
    });
    currentIdx = 0;
    score = 0;
    answered = false;
    selectedOpt = null;
    history.length = 0;

    document.querySelectorAll("[data-sim-level]").forEach(function (btn) {
      const isMatch = btn.getAttribute("data-sim-level") === level;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    renderSimulator();
  }

  function renderSimulator() {
    const root = document.getElementById("fraudSimRoot");
    if (!root) return;
    const lang = getLang();

    if (currentIdx >= activeList.length) {
      renderReport(root, lang);
      return;
    }

    const raw = activeList[currentIdx];
    const item = raw[lang];
    const pct = Math.round((currentIdx / activeList.length) * 100);

    root.innerHTML = `
      <div class="quiz-progress-wrap">
        <div class="quiz-progress-meta">
          <span>${lang === "kn" ? "ಸನ್ನಿವೇಶ" : "Scenario"} ${currentIdx + 1} / ${activeList.length}</span>
          <span>${lang === "kn" ? "ಅಂಕ:" : "Score:"} ${score}</span>
        </div>
        <div class="quiz-progress-track">
          <div class="quiz-progress-fill" style="width: ${pct}%"></div>
        </div>
      </div>

      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.6rem;">
        <h2 style="margin: 0; font-size: 1.25rem; color: var(--navy-900);">${item.title}</h2>
        <button type="button" id="fsimListenBtn" class="btn-listen">${lang === "kn" ? "🔊 ಸನ್ನಿವೇಶ ಕೇಳಿ" : "🔊 Listen"}</button>
      </div>

      <div class="sim-phone-frame">
        <div class="sim-sender-row">
          <span><strong>${item.sender}</strong></span>
          <span class="sim-channel-badge">${item.channel}</span>
        </div>
        <div class="sim-bubble">${item.message}</div>
      </div>

      <p style="margin: 0 0 0.75rem; font-weight: 700; color: var(--navy-800);">
        ${lang === "kn" ? "ನೀವು ಏನು ಮಾಡುತ್ತೀರಿ? ಸುರಕ್ಷಿತ ಕ್ರಮವನ್ನು ಆರಿಸಿ:" : "What will you do? Choose your action:"}
      </p>

      <div class="quiz-options">
        ${item.options
          .map(function (opt, idx) {
            let cls = "quiz-option";
            if (answered) {
              if (idx === raw.correctIndex) cls += " correct";
              else if (idx === selectedOpt && idx !== raw.correctIndex) cls += " incorrect";
            }
            return `<button type="button" class="${cls}" data-fsim-opt="${idx}" ${answered ? "disabled" : ""}>
              <strong>${String.fromCharCode(65 + idx)}.</strong>
              <span>${opt}</span>
            </button>`;
          })
          .join("")}
      </div>

      <div id="fsimFeedback" class="quiz-feedback ${answered ? "show " + (selectedOpt === raw.correctIndex ? "correct" : "incorrect") : ""}" aria-live="polite">
        ${
          answered
            ? `<strong>${selectedOpt === raw.correctIndex ? (lang === "kn" ? "✓ ಸುರಕ್ಷಿತ ಆಯ್ಕೆ!" : "✓ Safe Choice!") : (lang === "kn" ? "⚠ ಅಪಾಯಕಾರಿ ಆಯ್ಕೆ!" : "⚠ Dangerous Choice!")}</strong>
               <p style="margin: 0.4rem 0;">${item.why}</p>
               <p style="margin: 0; font-weight: 700;">${lang === "kn" ? "ಸರಿಯಾದ ಪ್ರತಿಕ್ರಿಯೆ:" : "Correct Response:"} ${item.correctResponse}</p>`
            : ""
        }
      </div>

      <div class="quiz-actions">
        <button type="button" id="fsimNextBtn" class="btn btn-primary" style="display: ${answered ? "inline-flex" : "none"};">
          ${currentIdx === activeList.length - 1 ? (lang === "kn" ? "ಅಂತಿಮ ವರದಿ ನೋಡಿ" : "View Performance Report") : (lang === "kn" ? "ಮುಂದಿನ ಸನ್ನಿವೇಶ →" : "Next Scenario →")}
        </button>
      </div>
    `;

    const listenBtn = document.getElementById("fsimListenBtn");
    if (listenBtn) {
      listenBtn.addEventListener("click", function () {
        speakText(item.title + ". " + item.message);
      });
    }

    root.querySelectorAll("[data-fsim-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        selectedOpt = Number(btn.getAttribute("data-fsim-opt"));
        const isCorrect = selectedOpt === raw.correctIndex;
        if (isCorrect) score += 1;
        history.push({ scenario: raw, selectedIndex: selectedOpt, isCorrect: isCorrect });
        renderSimulator();
        speakText((isCorrect ? (lang === "kn" ? "ಸುರಕ್ಷಿತ ಆಯ್ಕೆ!" : "Safe Choice!") : (lang === "kn" ? "ಅಪಾಯಕಾರಿ ಆಯ್ಕೆ!" : "Dangerous Choice!")) + " " + item.why + " " + item.correctResponse);
      });
    });

    const nextBtn = document.getElementById("fsimNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        if (hasSpeech) window.speechSynthesis.cancel();
        currentIdx += 1;
        answered = false;
        selectedOpt = null;
        if (currentIdx >= activeList.length) {
          try {
            const key = "cyberSafetyImpactStats";
            const st = JSON.parse(localStorage.getItem(key) || "{}");
            st.simulationsCompleted = (Number(st.simulationsCompleted) || 0) + 1;
            st.missedTypes = st.missedTypes || {};
            history.forEach(function (h) {
              if (!h.isCorrect && h.scenario && h.scenario.id) {
                st.missedTypes[h.scenario.id] = (Number(st.missedTypes[h.scenario.id]) || 0) + 1;
              }
            });
            localStorage.setItem(key, JSON.stringify(st));
          } catch (e) {}
        }
        renderSimulator();
      });
    }
  }

  function renderReport(root, lang) {
    const total = activeList.length;
    const pct = Math.round((score / total) * 100);
    let title = lang === "kn" ? "ಅಭ್ಯಾಸ ಮುಂದುವರಿಸಿ!" : "Keep Practising!";
    let msg = lang === "kn"
      ? "ಕೆಳಗಿನ ತಪ್ಪಾದ ಸನ್ನಿವೇಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ."
      : "Review the scenarios you missed below and try again to build strong scam-spotting habits.";

    if (pct >= 80) {
      title = lang === "kn" ? "ಅತ್ಯುತ್ತಮ ಸೈಬರ್ ರಕ್ಷಕ!" : "Cyber Fraud Defender!";
      msg = lang === "kn"
        ? "ಅದ್ಭುತ! ನೀವು ನೈಜ-ಜೀವನದ ವಂಚನೆಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಗುರುತಿಸಬಲ್ಲಿರಿ."
        : "Excellent instincts! You handled real-life cyber fraud scenarios safely.";
    } else if (pct >= 50) {
      title = lang === "kn" ? "ಉತ್ತಮ ಪ್ರಗತಿ!" : "Good Progress!";
      msg = lang === "kn"
        ? "ನೀವು ಅನೇಕ ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸಿದ್ದೀರಿ. ಕೆಳಗಿನ ವಿವರಣೆಗಳನ್ನು ಓದಿ."
        : "You spotted many traps! Review the missed scenarios below to reach 100%.";
    }

    root.innerHTML = `
      <div class="quiz-result-summary">
        <div class="score-circle">
          <strong>${score}/${total}</strong>
          <span>${pct}%</span>
        </div>
        <h2 style="margin: 0 0 0.4rem; color: var(--navy-900);">${title}</h2>
        <p style="margin: 0 auto 1.25rem; max-width: 56ch; color: var(--text-muted);">${msg}</p>
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem;">
          <button type="button" id="fsimRestartBtn" class="btn btn-primary">${lang === "kn" ? "ಮತ್ತೆ ಆಡಿ" : "Play Again"}</button>
          <a href="scam-detector.html" class="btn btn-outline-navy">${lang === "kn" ? "AI ವಂಚನೆ ಪತ್ತೆಕಾರಕ" : "Try AI Scam Detector"}</a>
          <a href="report.html" class="btn btn-outline-navy">${lang === "kn" ? "ದೂರು ಮಾರ್ಗದರ್ಶಿ (1930)" : "Reporting Guide (1930)"}</a>
        </div>
      </div>

      <div class="review-list">
        <h3 style="margin: 0.5rem 0 0; color: var(--navy-900);">${lang === "kn" ? "ಕಾರ್ಯಕ್ಷಮತೆ ವರದಿ" : "Performance Report"}</h3>
        ${history
          .map(function (h) {
            const it = h.scenario[lang];
            return `
              <div class="review-item">
                <p style="margin: 0 0 0.35rem; font-weight: 700; color: var(--navy-900);">${it.title}</p>
                <p style="margin: 0 0 0.25rem; font-size: 0.92rem; color: ${h.isCorrect ? "var(--safe-text)" : "var(--danger-text)"};">
                  <strong>${lang === "kn" ? "ನಿಮ್ಮ ಆಯ್ಕೆ:" : "Your Action:"}</strong> ${it.options[h.selectedIndex]} ${h.isCorrect ? "✓" : "✕"}
                </p>
                <p style="margin: 0.25rem 0 0; font-size: 0.9rem; color: var(--text-muted);">
                  <strong>${lang === "kn" ? "ಸರಿಯಾದ ಪ್ರತಿಕ್ರಿಯೆ:" : "Correct Response:"}</strong> ${it.correctResponse}
                </p>
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    const restartBtn = document.getElementById("fsimRestartBtn");
    if (restartBtn) {
      restartBtn.addEventListener("click", function () {
        setLevel(currentLevel);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-sim-level]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (hasSpeech) window.speechSynthesis.cancel();
        setLevel(btn.getAttribute("data-sim-level"));
      });
    });

    setLevel("all");

    document.addEventListener("cyberSafety:langChange", function () {
      if (hasSpeech) window.speechSynthesis.cancel();
      renderSimulator();
    });
  });
})();
