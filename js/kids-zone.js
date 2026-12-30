/**
 * CyberGuard India - Kids Cyber Safety Zone
 * Interactive lessons, Spot the Scam game, Scenario Quiz, local-only badges,
 * Report-to-Parent helper, and bilingual audio explanations (English & Kannada).
 * Privacy: Zero personal data collected; no public profiles or leaderboards.
 */

(function () {
  "use strict";

  const PROGRESS_KEY = "cyberSafetyKidsProgress";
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
      utterance.rate = 0.95;

      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        const preferred = voices.find(function (v) {
          return lang === "kn" ? v.lang.toLowerCase().indexOf("kn") === 0 : v.lang.toLowerCase().indexOf("en-in") === 0;
        }) || voices.find(function (v) {
          return lang === "kn" ? v.lang.toLowerCase().indexOf("kn") !== -1 : v.lang.toLowerCase().indexOf("en") === 0;
        });
        if (preferred) utterance.voice = preferred;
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

  function loadProgress() {
    const defaults = { completedLessons: [], spotBestScore: 0, quizBestScore: 0 };
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        spotBestScore: Number(parsed.spotBestScore) || 0,
        quizBestScore: Number(parsed.quizBestScore) || 0
      };
    } catch (e) {
      return defaults;
    }
  }

  function saveProgress(prog) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(prog));
    } catch (e) {
      // Ignore storage errors
    }
  }

  // 7 Interactive Lessons
  const kidsLessons = [
    {
      id: "cyberbullying",
      en: {
        tag: "Lesson 1 • Kindness",
        title: "Cyberbullying",
        body: "Cyberbullying is when someone sends mean messages, teases, or shares embarrassing photos online. Remember: it is NEVER your fault! Do not reply to bullies—block them, save a screenshot, and tell a parent or teacher right away.",
        listenBtn: "🔊 Listen",
        markBtn: "I Learned This!",
        doneBtn: "✓ Learned!"
      },
      kn: {
        tag: "ಪಾಠ 1 • ದಯೆ",
        title: "ಸೈಬರ್ ಬುಲ್ಲಿಯಿಂಗ್ (ಆನ್‌ಲೈನ್ ಕಿರುಕುಳ)",
        body: "ಯಾರಾದರೂ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಕೆಟ್ಟ ಸಂದೇಶಗಳನ್ನು ಕಳುಹಿಸಿದರೆ ಅಥವಾ ಗೇಲಿ ಮಾಡಿದರೆ ಅದು ಸೈಬರ್ ಬುಲ್ಲಿಯಿಂಗ್. ನೆನಪಿಡಿ: ಇದರಲ್ಲಿ ನಿಮ್ಮ ತಪ್ಪೇನಿಲ್ಲ! ಅವರಿಗೆ ಉತ್ತರಿಸಬೇಡಿ—ಅವರನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ, ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದು ಪೋಷಕರಿಗೆ ಅಥವಾ ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ.",
        listenBtn: "🔊 ಕೇಳಿ",
        markBtn: "ನಾನು ಇದನ್ನು ಕಲಿತೆ!",
        doneBtn: "✓ ಕಲಿತಿದ್ದೇನೆ!"
      }
    },
    {
      id: "fake-rewards",
      en: {
        tag: "Lesson 2 • Games",
        title: "Fake Gaming Rewards",
        body: "Be careful of pop-ups or videos promising 'Free 10,000 Diamonds, Robux, or Skins!'. These tricks try to steal your game account or ask for your parent's bank details.",
        listenBtn: "🔊 Listen",
        markBtn: "I Learned This!",
        doneBtn: "✓ Learned!"
      },
      kn: {
        tag: "ಪಾಠ 2 • ಆಟಗಳು",
        title: "ನಕಲಿ ಗೇಮಿಂಗ್ ಬಹುಮಾನಗಳು",
        body: "'ಉಚಿತ 10,000 ಡೈಮಂಡ್ಸ್, ರೋಬಕ್ಸ್ ಅಥವಾ ಸ್ಕಿನ್ಸ್!' ಎಂದು ಆಮಿಷ ತೋರಿಸುವ ಪಾಪ್-ಅಪ್‌ಗಳ ಬಗ್ಗೆ ಎಚ್ಚರವಿರಲಿ. ಇವು ನಿಮ್ಮ ಗೇಮ್ ಖಾತೆ ಅಥವಾ ಪೋಷಕರ ಬ್ಯಾಂಕ್ ವಿವರ ಕದಿಯುವ ತಂತ್ರಗಳಾಗಿವೆ.",
        listenBtn: "🔊 ಕೇಳಿ",
        markBtn: "ನಾನು ಇದನ್ನು ಕಲಿತೆ!",
        doneBtn: "✓ ಕಲಿತಿದ್ದೇನೆ!"
      }
    },
    {
      id: "stranger-danger",
      en: {
        tag: "Lesson 3 • Chat Safety",
        title: "Stranger Danger Online",
        body: "People you meet in online games or chat rooms are strangers—even if they seem super friendly! Never agree to meet an online stranger in real life, and never turn on your camera for them.",
        listenBtn: "🔊 Listen",
        markBtn: "I Learned This!",
        doneBtn: "✓ Learned!"
      },
      kn: {
        tag: "ಪಾಠ 3 • ಚಾಟ್ ಸುರಕ್ಷತೆ",
        title: "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅಪರಿಚಿತರ ಅಪಾಯ",
        body: "ಆನ್‌ಲೈನ್ ಗೇಮ್ ಅಥವಾ ಚಾಟ್‌ನಲ್ಲಿ ಸಿಗುವವರು ಎಷ್ಟೇ ಸ್ನೇಹದಿಂದ ಮಾತನಾಡಿದರೂ ಅವರು ಅಪರಿಚಿತರೇ! ಅವರನ್ನು ನಿಜ ಜೀವನದಲ್ಲಿ ಭೇಟಿಯಾಗಬೇಡಿ ಮತ್ತು ಕ್ಯಾಮೆರಾ ಆನ್ ಮಾಡಬೇಡಿ.",
        listenBtn: "🔊 ಕೇಳಿ",
        markBtn: "ನಾನು ಇದನ್ನು ಕಲಿತೆ!",
        doneBtn: "✓ ಕಲಿತಿದ್ದೇನೆ!"
      }
    },
    {
      id: "fake-social",
      en: {
        tag: "Lesson 4 • Profiles",
        title: "Fake Social Media Accounts",
        body: "Anyone can use a cartoon photo or even a classmate's picture to make a fake account. Before accepting a friend request, check with your real-life friend or ask your parent.",
        listenBtn: "🔊 Listen",
        markBtn: "I Learned This!",
        doneBtn: "✓ Learned!"
      },
      kn: {
        tag: "ಪಾಠ 4 • ಪ್ರೊಫೈಲ್‌ಗಳು",
        title: "ನಕಲಿ ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಖಾತೆಗಳು",
        body: "ಯಾರಾದರೂ ಕಾರ್ಟೂನ್ ಫೋಟೋ ಅಥವಾ ನಿಮ್ಮ ಸ್ನೇಹಿತರ ಫೋಟೋ ಬಳಸಿ ನಕಲಿ ಖಾತೆ ತೆರೆಯಬಹುದು. ಫ್ರೆಂಡ್ ರಿಕ್ವೆಸ್ಟ್ ಒಪ್ಪುವ ಮೊದಲು ನಿಮ್ಮ ನಿಜವಾದ ಸ್ನೇಹಿತರಿಗೆ ಅಥವಾ ಪೋಷಕರಿಗೆ ಕೇಳಿ.",
        listenBtn: "🔊 ಕೇಳಿ",
        markBtn: "ನಾನು ಇದನ್ನು ಕಲಿತೆ!",
        doneBtn: "✓ ಕಲಿತಿದ್ದೇನೆ!"
      }
    },
    {
      id: "personal-info",
      en: {
        tag: "Lesson 5 • Privacy",
        title: "Sharing Personal Information",
        body: "Keep your private treasures secret! Never share your full name, home address, school name, phone number, birthday, or passwords online.",
        listenBtn: "🔊 Listen",
        markBtn: "I Learned This!",
        doneBtn: "✓ Learned!"
      },
      kn: {
        tag: "ಪಾಠ 5 • ಗೌಪ್ಯತೆ",
        title: "ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳುವುದು",
        body: "ನಿಮ್ಮ ಖಾಸಗಿ ಮಾಹಿತಿಯನ್ನು ರಹಸ್ಯವಾಗಿಡಿ! ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು, ಮನೆ ವಿಳಾಸ, ಶಾಲೆಯ ಹೆಸರು, ಫೋನ್ ಸಂಖ್ಯೆ, ಜನ್ಮದಿನ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",
        listenBtn: "🔊 ಕೇಳಿ",
        markBtn: "ನಾನು ಇದನ್ನು ಕಲಿತೆ!",
        doneBtn: "✓ ಕಲಿತಿದ್ದೇನೆ!"
      }
    },
    {
      id: "suspicious-links",
      en: {
        tag: "Lesson 6 • Clicking",
        title: "Suspicious Links",
        body: "Weird links that say 'Click here to win a new phone!' or 'Look at this funny video of you!' can put viruses on your device. Stop and ask an adult before clicking!",
        listenBtn: "🔊 Listen",
        markBtn: "I Learned This!",
        doneBtn: "✓ Learned!"
      },
      kn: {
        tag: "ಪಾಠ 6 • ಲಿಂಕ್‌ಗಳು",
        title: "ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳು",
        body: "'ಹೊಸ ಫೋನ್ ಗೆಲ್ಲಲು ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ!' ಎನ್ನುವ ವಿಚಿತ್ರ ಲಿಂಕ್‌ಗಳು ನಿಮ್ಮ ಸಾಧನಕ್ಕೆ ವೈರಸ್ ತರಬಹುದು. ಕ್ಲಿಕ್ ಮಾಡುವ ಮೊದಲು ಪೋಷಕರನ್ನು ಕೇಳಿ!",
        listenBtn: "🔊 ಕೇಳಿ",
        markBtn: "ನಾನು ಇದನ್ನು ಕಲಿತೆ!",
        doneBtn: "✓ ಕಲಿತಿದ್ದೇನೆ!"
      }
    },
    {
      id: "gaming-scams",
      en: {
        tag: "Lesson 7 • Fair Play",
        title: "Online Gaming Scams",
        body: "If a player asks to 'borrow' your game account, trade rare items outside the official game, or asks you to enter a parent's UPI PIN, say NO and leave the chat.",
        listenBtn: "🔊 Listen",
        markBtn: "I Learned This!",
        doneBtn: "✓ Learned!"
      },
      kn: {
        tag: "ಪಾಠ 7 • ಸುರಕ್ಷಿತ ಆಟ",
        title: "ಆನ್‌ಲೈನ್ ಗೇಮಿಂಗ್ ವಂಚನೆಗಳು",
        body: "ಯಾರಾದರೂ ನಿಮ್ಮ ಗೇಮ್ ಖಾತೆಯನ್ನು 'ಎರವಲು' ಕೇಳಿದರೆ ಅಥವಾ ಪೋಷಕರ UPI PIN ಹಾಕಲು ಹೇಳಿದರೆ, ಬೇಡ ಎಂದು ಹೇಳಿ ಆ ಚಾಟ್‌ನಿಂದ ಹೊರಬನ್ನಿ.",
        listenBtn: "🔊 ಕೇಳಿ",
        markBtn: "ನಾನು ಇದನ್ನು ಕಲಿತೆ!",
        doneBtn: "✓ ಕಲಿತಿದ್ದೇನೆ!"
      }
    }
  ];

  // Spot the Scam Game Scenarios
  const spotScenarios = [
    {
      isScam: true,
      en: {
        label: "Challenge 1 of 5 • Game Chat",
        text: "\"Hey! Want 5,000 FREE Game Gems? Just tell me your password and your Mom's phone number!\"",
        right: "🌟 Awesome! You spotted a Scam Trap!",
        wrong: "Oops! That's actually a Scam Trap!",
        explain: "Real games never ask for your password or your parent's phone number in chat. Never share them!"
      },
      kn: {
        label: "ಸವಾಲು 1 / 5 • ಗೇಮ್ ಚಾಟ್",
        text: "\"ಹೇ! 5,000 ಉಚಿತ ಗೇಮ್ ಜೆಮ್ಸ್ ಬೇಕಾ? ನಿನ್ನ ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು ಅಮ್ಮನ ಫೋನ್ ನಂಬರ್ ಹೇಳು!\"",
        right: "🌟 ಅದ್ಭುತ! ನೀವು ವಂಚನೆಯ ಬಲೆಯನ್ನು ಗುರುತಿಸಿದ್ದೀರಿ!",
        wrong: "ಓಹೋ! ಇದು ನಿಜವಾಗಿಯೂ ವಂಚನೆಯ ಬಲೆಯಾಗಿದೆ!",
        explain: "ನಿಜವಾದ ಗೇಮ್‌ಗಳು ಚಾಟ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಪೋಷಕರ ಫೋನ್ ಸಂಖ್ಯೆ ಕೇಳುವುದಿಲ್ಲ!"
      }
    },
    {
      isScam: false,
      en: {
        label: "Challenge 2 of 5 • Official App Store",
        text: "\"Google Play Store: An official update is available for your learning app. Ask a parent before updating.\"",
        right: "🌟 Great job! This is Safe!",
        wrong: "Actually, this one is Safe!",
        explain: "Updating apps through the official Google Play Store or Apple App Store with your parent's permission is safe."
      },
      kn: {
        label: "ಸವಾಲು 2 / 5 • ಅಧಿಕೃತ ಆ್ಯಪ್ ಸ್ಟೋರ್",
        text: "\"Google Play Store: ನಿಮ್ಮ ಕಲಿಕಾ ಆ್ಯಪ್‌ಗೆ ಅಧಿಕೃತ ಅಪ್‌ಡೇಟ್ ಲಭ್ಯವಿದೆ. ಅಪ್‌ಡೇಟ್ ಮಾಡುವ ಮೊದಲು ಪೋಷಕರನ್ನು ಕೇಳಿ.\"",
        right: "🌟 ಶಹಬ್ಬಾಸ್! ಇದು ಸುರಕ್ಷಿತವಾಗಿದೆ!",
        wrong: "ವಾಸ್ತವವಾಗಿ, ಇದು ಸುರಕ್ಷಿತವಾಗಿದೆ!",
        explain: "ಪೋಷಕರ ಅನುಮತಿಯೊಂದಿಗೆ ಅಧಿಕೃತ Google Play Store ಮೂಲಕ ಆ್ಯಪ್ ಅಪ್‌ಡೇಟ್ ಮಾಡುವುದು ಸುರಕ್ಷಿತವಾಗಿದೆ."
      }
    },
    {
      isScam: true,
      en: {
        label: "Challenge 3 of 5 • Pop-up Message",
        text: "\"ALERT! Your tablet has 12 viruses! Click bit.ly/clean-now immediately to fix it!\"",
        right: "🌟 Smart! You spotted a Fake Pop-up Scam!",
        wrong: "Careful! That's a Fake Pop-up Scam!",
        explain: "Scary pop-ups with countdowns or weird links are tricks to make you click unsafe websites. Close it and tell an adult."
      },
      kn: {
        label: "ಸವಾಲು 3 / 5 • ಪಾಪ್-ಅಪ್ ಸಂದೇಶ",
        text: "\"ಎಚ್ಚರಿಕೆ! ನಿಮ್ಮ ಟ್ಯಾಬ್ಲೆಟ್‌ನಲ್ಲಿ 12 ವೈರಸ್ ಇವೆ! ಸರಿಪಡಿಸಲು ತಕ್ಷಣ bit.ly/clean-now ಕ್ಲಿಕ್ ಮಾಡಿ!\"",
        right: "🌟 ಬುದ್ಧಿವಂತಿಕೆ! ನೀವು ನಕಲಿ ಪಾಪ್-ಅಪ್ ಗುರುತಿಸಿದ್ದೀರಿ!",
        wrong: "ಎಚ್ಚರ! ಇದು ನಕಲಿ ಪಾಪ್-ಅಪ್ ವಂಚನೆ!",
        explain: "ಭಯ ಹುಟ್ಟಿಸುವ ಪಾಪ್-ಅಪ್‌ಗಳು ಮತ್ತು ವಿಚಿತ್ರ ಲಿಂಕ್‌ಗಳು ಮೋಸದ ತಂತ್ರಗಳು. ಅದನ್ನು ಮುಚ್ಚಿ ಪೋಷಕರಿಗೆ ತಿಳಿಸಿ."
      }
    },
    {
      isScam: true,
      en: {
        label: "Challenge 4 of 5 • Stranger DM",
        text: "\"Hi! I go to a school near you. Tell me your school name and home address so I can send you a gift!\"",
        right: "🌟 Super! Never tell strangers where you live or study!",
        wrong: "Watch out! That's a Stranger Danger Trap!",
        explain: "Never tell anyone online your school name, home address, or daily routine. Tell a trusted adult right away."
      },
      kn: {
        label: "ಸವಾಲು 4 / 5 • ಅಪರಿಚಿತರ ಸಂದೇಶ",
        text: "\"ಹಾಯ್! ನಾನು ನಿನ್ನ ಹತ್ತಿರದ ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ. ನಿನಗೆ ಗಿಫ್ಟ್ ಕಳುಹಿಸಲು ನಿನ್ನ ಶಾಲೆಯ ಹೆಸರು ಮತ್ತು ಮನೆ ವಿಳಾಸ ಹೇಳು!\"",
        right: "🌟 ಸೂಪರ್! ಅಪರಿಚಿತರಿಗೆ ಶಾಲೆ ಅಥವಾ ಮನೆ ವಿಳಾಸ ಹೇಳಬೇಡಿ!",
        wrong: "ಎಚ್ಚರ! ಇದು ಅಪರಿಚಿತರ ಅಪಾಯದ ಬಲೆ!",
        explain: "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಯಾರಿಗೂ ನಿಮ್ಮ ಶಾಲೆಯ ಹೆಸರು ಅಥವಾ ಮನೆ ವಿಳಾಸ ಹೇಳಬೇಡಿ. ತಕ್ಷಣ ಪೋಷಕರಿಗೆ ತಿಳಿಸಿ."
      }
    },
    {
      isScam: false,
      en: {
        label: "Challenge 5 of 5 • Family Reminder",
        text: "\"Mom: Remember to log out of your school account when you finish homework on the shared computer.\"",
        right: "🌟 Correct! Logging out keeps your account safe!",
        wrong: "Actually, that's a Safe & Smart tip!",
        explain: "Logging out on shared computers stops anyone else from opening your school or personal account."
      },
      kn: {
        label: "ಸವಾಲು 5 / 5 • ಕುಟುಂಬದ ಸಲಹೆ",
        text: "\"ಅಮ್ಮ: ಹಂಚಿದ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಹೋಂವರ್ಕ್ ಮುಗಿದ ನಂತರ ನಿನ್ನ ಶಾಲಾ ಖಾತೆಯಿಂದ ಲಾಗ್ ಔಟ್ ಮಾಡಲು ಮರೆಯಬೇಡ.\"",
        right: "🌟 ಸರಿ! ಲಾಗ್ ಔಟ್ ಮಾಡುವುದು ನಿಮ್ಮ ಖಾತೆಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡುತ್ತದೆ!",
        wrong: "ವಾಸ್ತವವಾಗಿ, ಇದು ಸುರಕ್ಷಿತ ಮತ್ತು ಒಳ್ಳೆಯ ಸಲಹೆ!",
        explain: "ಹಂಚಿದ ಕಂಪ್ಯೂಟರ್‌ಗಳಲ್ಲಿ ಲಾಗ್ ಔಟ್ ಮಾಡುವುದರಿಂದ ಬೇರೆಯವರು ನಿಮ್ಮ ಖಾತೆ ತೆರೆಯುವುದನ್ನು ತಡೆಯಬಹುದು."
      }
    }
  ];

  // Kids Scenario Quiz
  const kidsQuizData = [
    {
      correctIndex: 1,
      en: {
        question: "1. A classmate sends you a mean message in a group chat. What is the best thing to do?",
        options: [
          "Send a meaner message back to them.",
          "Do not reply, take a screenshot, and show a parent or teacher.",
          "Delete the app and never tell anyone."
        ],
        explanation: "Never fight back with bullies. Save proof and tell a parent or teacher so they can help stop it."
      },
      kn: {
        question: "1. ಸಹಪಾಠಿಯೊಬ್ಬರು ಗುಂಪು ಚಾಟ್‌ನಲ್ಲಿ ನಿಮಗೆ ಕೆಟ್ಟ ಸಂದೇಶ ಕಳುಹಿಸುತ್ತಾರೆ. ಏನು ಮಾಡುವುದು ಉತ್ತಮ?",
        options: [
          "ಅವರಿಗೆ ಇನ್ನೂ ಕೆಟ್ಟ ಸಂದೇಶವನ್ನು ವಾಪಸ್ ಕಳುಹಿಸುವುದು.",
          "ಉತ್ತರಿಸದೆ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದು ಪೋಷಕರಿಗೆ ಅಥವಾ ಶಿಕ್ಷಕರಿಗೆ ತೋರಿಸುವುದು.",
          "ಆ್ಯಪ್ ಅಳಿಸಿ ಯಾರಿಗೂ ಹೇಳದೆ ಇರುವುದು."
        ],
        explanation: "ಬುಲ್ಲಿಯಿಂಗ್ ಮಾಡುವವರೊಂದಿಗೆ ಜಗಳವಾಡಬೇಡಿ. ಸಾಕ್ಷ್ಯವನ್ನು ಉಳಿಸಿ ಪೋಷಕರಿಗೆ ಅಥವಾ ಶಿಕ್ಷಕರಿಗೆ ತಿಳಿಸಿ."
      }
    },
    {
      correctIndex: 2,
      en: {
        question: "2. A website says you won a free gaming console, and asks for your home address. What should you do?",
        options: [
          "Type your home address quickly before the timer ends.",
          "Use your friend's address instead.",
          "Close the page—it is a trick to collect personal information."
        ],
        explanation: "Never share your home address with random websites. Real prizes don't pop up out of nowhere!"
      },
      kn: {
        question: "2. ಒಂದು ವೆಬ್‌ಸೈಟ್ ನೀವು ಉಚಿತ ಗೇಮಿಂಗ್ ಕನ್ಸೋಲ್ ಗೆದ್ದಿದ್ದೀರಿ ಎಂದು ಹೇಳಿ ಮನೆ ವಿಳಾಸ ಕೇಳುತ್ತದೆ. ಏನು ಮಾಡಬೇಕು?",
        options: [
          "ಸಮಯ ಮುಗಿಯುವ ಮೊದಲು ಬೇಗ ಮನೆ ವಿಳಾಸ ಟೈಪ್ ಮಾಡುವುದು.",
          "ಬದಲಿಗೆ ಸ್ನೇಹಿತರ ವಿಳಾಸ ಹಾಕುವುದು.",
          "ಪುಟವನ್ನು ಮುಚ್ಚುವುದು—ಇದು ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಕದಿಯುವ ತಂತ್ರ."
        ],
        explanation: "ಅಪರಿಚಿತ ವೆಬ್‌ಸೈಟ್‌ಗಳಿಗೆ ಮನೆ ವಿಳಾಸ ನೀಡಬೇಡಿ. ಉಚಿತ ಬಹುಮಾನದ ಆಮಿಷಗಳು ನಕಲಿಯಾಗಿರುತ್ತವೆ!"
      }
    },
    {
      correctIndex: 0,
      en: {
        question: "3. Which password is safest for your school or game account?",
        options: [
          "BlueTiger#84Moon! (long, fun, and hard to guess)",
          "123456",
          "Your own name and birthday"
        ],
        explanation: "Passwords with words, numbers, and symbols that don't have your name or birthday keep hackers out!"
      },
      kn: {
        question: "3. ನಿಮ್ಮ ಶಾಲೆ ಅಥವಾ ಗೇಮ್ ಖಾತೆಗೆ ಯಾವ ಪಾಸ್‌ವರ್ಡ್ ಅತ್ಯಂತ ಸುರಕ್ಷಿತವಾಗಿದೆ?",
        options: [
          "BlueTiger#84Moon! (ಉದ್ದ, ಮೋಜಿನ ಮತ್ತು ಊಹಿಸಲು ಕಷ್ಟವಾದದ್ದು)",
          "123456",
          "ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಜನ್ಮದಿನ"
        ],
        explanation: "ಹೆಸರು ಮತ್ತು ಜನ್ಮದಿನವಿಲ್ಲದೆ ಪದಗಳು, ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಚಿಹ್ನೆಗಳನ್ನು ಹೊಂದಿರುವ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೆಚ್ಚು ಸುರಕ್ಷಿತ!"
      }
    },
    {
      correctIndex: 1,
      en: {
        question: "4. An online friend you have never met in real life asks you to keep your chats a secret from your parents. What should you do?",
        options: [
          "Keep it a secret so they stay your friend.",
          "Stop chatting and tell your parents immediately.",
          "Send them a photo of your school uniform."
        ],
        explanation: "Safe adults and real friends never ask you to keep secrets from your parents. Always tell Mom or Dad!"
      },
      kn: {
        question: "4. ನಿಜ ಜೀವನದಲ್ಲಿ ಭೇಟಿಯಾಗದ ಆನ್‌ಲೈನ್ ಸ್ನೇಹಿತರು ಪೋಷಕರಿಂದ ಚಾಟ್ ರಹಸ್ಯವಾಗಿಡಲು ಹೇಳುತ್ತಾರೆ. ಏನು ಮಾಡಬೇಕು?",
        options: [
          "ಅವರು ಸ್ನೇಹಿತರಾಗಿರಲು ರಹಸ್ಯವಾಗಿಡುವುದು.",
          "ಚಾಟ್ ನಿಲ್ಲಿಸಿ ತಕ್ಷಣ ಪೋಷಕರಿಗೆ ತಿಳಿಸುವುದು.",
          "ನಿಮ್ಮ ಶಾಲಾ ಸಮವಸ್ತ್ರದ ಫೋಟೋ ಕಳುಹಿಸುವುದು."
        ],
        explanation: "ಪೋಷಕರಿಂದ ರಹಸ್ಯವಾಗಿಡಲು ಹೇಳುವವರೊಂದಿಗೆ ಮಾತನಾಡಬೇಡಿ. ತಕ್ಷಣ ಅಮ್ಮ ಅಥವಾ ಅಪ್ಪನಿಗೆ ತಿಳಿಸಿ!"
      }
    },
    {
      correctIndex: 2,
      en: {
        question: "5. If you accidentally click a strange link on a tablet or phone, what is the smartest thing to do?",
        options: [
          "Hide the tablet under your bed.",
          "Click it five more times to see what happens.",
          "Close it and tell a parent or trusted adult right away."
        ],
        explanation: "You won't get in trouble for asking for help! Telling a parent early keeps your device safe."
      },
      kn: {
        question: "5. ನೀವು ಆಕಸ್ಮಿಕವಾಗಿ ವಿಚಿತ್ರ ಲಿಂಕ್ ಒತ್ತಿದರೆ ಏನು ಮಾಡುವುದು ಬುದ್ಧಿವಂತಿಕೆ?",
        options: [
          "ಟ್ಯಾಬ್ಲೆಟ್ ಅನ್ನು ಹಾಸಿಗೆಯ ಕೆಳಗೆ ಬಚ್ಚಿಡುವುದು.",
          "ಏನಾಗುತ್ತದೆ ನೋಡಲು ಇನ್ನೂ ಐದು ಬಾರಿ ಕ್ಲಿಕ್ ಮಾಡುವುದು.",
          "ಅದನ್ನು ಮುಚ್ಚಿ ತಕ್ಷಣ ಪೋಷಕರಿಗೆ ಅಥವಾ ಹಿರಿಯರಿಗೆ ತಿಳಿಸುವುದು."
        ],
        explanation: "ಸಹಾಯ ಕೇಳುವುದರಿಂದ ಯಾವುದೇ ತೊಂದರೆಯಾಗುವುದಿಲ್ಲ! ಪೋಷಕರಿಗೆ ಬೇಗ ತಿಳಿಸುವುದರಿಂದ ಸಾಧನ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ."
      }
    }
  ];

  const parentNotes = {
    opt1: {
      en: "Hi Mom/Dad/Teacher, someone was mean or bullied me online. Can you please help me block them and check the screenshot?",
      kn: "ಅಮ್ಮ/ಅಪ್ಪ/ಶಿಕ್ಷಕರೇ, ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಯಾರೋ ನನ್ನನ್ನು ಗೇಲಿ ಮಾಡಿದ್ದಾರೆ. ದಯವಿಟ್ಟು ಅವರನ್ನು ಬ್ಲಾಕ್ ಮಾಡಲು ಮತ್ತು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ನೋಡಲು ಸಹಾಯ ಮಾಡುತ್ತೀರಾ?"
    },
    opt2: {
      en: "Hi Mom/Dad/Teacher, a stranger messaged me online and asked personal questions. I did not reply. Can we block and report them together?",
      kn: "ಅಮ್ಮ/ಅಪ್ಪ/ಶಿಕ್ಷಕರೇ, ಅಪರಿಚಿತರು ನನಗೆ ಮೆಸೇಜ್ ಮಾಡಿ ವೈಯಕ್ತಿಕ ವಿವರ ಕೇಳಿದ್ದಾರೆ. ನಾನು ಉತ್ತರಿಸಲಿಲ್ಲ. ನಾವು ಅವರನ್ನು ಬ್ಲಾಕ್ ಮಾಡೋಣವೇ?"
    },
    opt3: {
      en: "Hi Mom/Dad/Teacher, I saw a scary pop-up or clicked a weird link by mistake. Can you please check our device to make sure it is safe?",
      kn: "ಅಮ್ಮ/ಅಪ್ಪ/ಶಿಕ್ಷಕರೇ, ನಾನು ಆಕಸ್ಮಿಕವಾಗಿ ವಿಚಿತ್ರ ಲಿಂಕ್ ಒತ್ತಿದೆ ಅಥವಾ ಭಯಾನಕ ಪಾಪ್-ಅಪ್ ನೋಡಿದೆ. ದಯವಿಟ್ಟು ನಮ್ಮ ಸಾಧನ ಸುರಕ್ಷಿತವಾಗಿದೆಯೇ ನೋಡುತ್ತೀರಾ?"
    },
    opt4: {
      en: "Hi Mom/Dad/Teacher, someone promised free game coins/rewards online. I remembered not to share passwords or UPI. Can you check this with me?",
      kn: "ಅಮ್ಮ/ಅಪ್ಪ/ಶಿಕ್ಷಕರೇ, ಯಾರೋ ಉಚಿತ ಗೇಮ್ ಬಹುಮಾನದ ಆಮಿಷ ತೋರಿಸಿದ್ದಾರೆ. ನಾನು ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಂಡಿಲ್ಲ. ದಯವಿಟ್ಟು ಇದನ್ನು ಪರಿಶೀಲಿಸುತ್ತೀರಾ?"
    }
  };

  let spotIndex = 0;
  let spotScore = 0;
  let spotAnswered = false;
  let spotUserSaidScam = null;

  let quizIdx = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let quizSelected = null;

  function renderBadges() {
    const grid = document.getElementById("kidsBadgesGrid");
    if (!grid) return;
    const prog = loadProgress();
    const lang = getLang();

    const b1 = prog.completedLessons.length >= 3;
    const b2 = prog.spotBestScore >= 3;
    const b3 = prog.quizBestScore >= 4;
    const b4 = b1 && b2 && b3;

    const badges = [
      {
        earned: b1,
        emoji: "🛡️",
        enTitle: "Lesson Explorer",
        enDesc: "Learn 3+ safety lessons (" + prog.completedLessons.length + "/7)",
        knTitle: "ಪಾಠ ಅನ್ವೇಷಕ",
        knDesc: "3+ ಪಾಠಗಳನ್ನು ಕಲಿಯಿರಿ (" + prog.completedLessons.length + "/7)"
      },
      {
        earned: b2,
        emoji: "🔍",
        enTitle: "Scam Spotter",
        enDesc: "Score 3+ in Spot the Scam (Best: " + prog.spotBestScore + "/5)",
        knTitle: "ಸ್ಕ್ಯಾಮ್ ಗುರುತುಗಾರ",
        knDesc: "ಸ್ಕ್ಯಾಮ್ ಆಟದಲ್ಲಿ 3+ ಗಳಿಸಿ (ಅತ್ಯುತ್ತಮ: " + prog.spotBestScore + "/5)"
      },
      {
        earned: b3,
        emoji: "⭐",
        enTitle: "Cyber Smart Hero",
        enDesc: "Score 4+ in Kids Quiz (Best: " + prog.quizBestScore + "/5)",
        knTitle: "ಸೈಬರ್ ಸ್ಮಾರ್ಟ್ ಹೀರೋ",
        knDesc: "ರಸಪ್ರಶ್ನೆಯಲ್ಲಿ 4+ ಗಳಿಸಿ (ಅತ್ಯುತ್ತಮ: " + prog.quizBestScore + "/5)"
      },
      {
        earned: b4,
        emoji: "🏆",
        enTitle: "All-Star Guardian",
        enDesc: "Unlock all 3 badges above!",
        knTitle: "ಆಲ್-ಸ್ಟಾರ್ ರಕ್ಷಕ",
        knDesc: "ಮೇಲಿನ ಎಲ್ಲಾ 3 ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಪಡೆಯಿರಿ!"
      }
    ];

    grid.innerHTML = badges
      .map(function (b) {
        return `
          <div class="badge-tile ${b.earned ? "earned" : ""}">
            <div class="badge-emoji" aria-hidden="true">${b.emoji}</div>
            <h4>${lang === "kn" ? b.knTitle : b.enTitle}</h4>
            <p>${lang === "kn" ? b.knDesc : b.enDesc}</p>
          </div>
        `;
      })
      .join("");
  }

  function renderLessons() {
    const grid = document.getElementById("kidsLessonsGrid");
    if (!grid) return;
    const lang = getLang();
    const prog = loadProgress();

    grid.innerHTML = kidsLessons
      .map(function (lesson, idx) {
        const l = lesson[lang];
        const isDone = prog.completedLessons.indexOf(lesson.id) !== -1;
        return `
          <article class="kids-lesson-card ${isDone ? "completed" : ""}">
            <span class="tag tag-blue">${l.tag}</span>
            <h3>${l.title}</h3>
            <p style="margin: 0; color: #1e293b;">${l.body}</p>
            <div class="kids-lesson-actions">
              <button type="button" class="btn-listen" data-kids-listen="${idx}">${l.listenBtn}</button>
              <button type="button" class="btn-kids-done ${isDone ? "is-done" : ""}" data-kids-done="${lesson.id}">
                ${isDone ? l.doneBtn : l.markBtn}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-kids-listen]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-kids-listen"));
        const l = kidsLessons[idx][getLang()];
        speakText(l.title + ". " + l.body);
      });
    });

    grid.querySelectorAll("[data-kids-done]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-kids-done");
        const progData = loadProgress();
        if (progData.completedLessons.indexOf(id) === -1) {
          progData.completedLessons.push(id);
          saveProgress(progData);
        }
        renderLessons();
        renderBadges();
      });
    });
  }

  function renderSpotGame() {
    const labelEl = document.getElementById("spotMsgLabel");
    const textEl = document.getElementById("spotMsgText");
    const scoreEl = document.getElementById("spotScoreBadge");
    const feedbackEl = document.getElementById("spotFeedback");
    const nextBtn = document.getElementById("spotNextBtn");
    const safeBtn = document.getElementById("spotSafeBtn");
    const scamBtn = document.getElementById("spotScamBtn");

    if (!labelEl || !textEl || !feedbackEl) return;

    const lang = getLang();
    const item = spotScenarios[spotIndex];
    const s = item[lang];

    labelEl.textContent = s.label;
    textEl.textContent = s.text;
    if (scoreEl) {
      scoreEl.textContent = (lang === "kn" ? "ಅಂಕ: " : "Score: ") + spotScore + "/5";
    }

    if (!spotAnswered) {
      feedbackEl.className = "simulator-feedback";
      feedbackEl.innerHTML = "";
      if (nextBtn) nextBtn.style.display = "none";
      if (safeBtn) safeBtn.disabled = false;
      if (scamBtn) scamBtn.disabled = false;
    } else {
      const isCorrect = spotUserSaidScam === item.isScam;
      feedbackEl.className = "simulator-feedback show " + (isCorrect ? "correct" : "incorrect");
      feedbackEl.innerHTML = `
        <strong>${isCorrect ? s.right : s.wrong}</strong>
        <p style="margin: 0.35rem 0 0.7rem;">${s.explain}</p>
        <button type="button" id="spotListenExpBtn" class="btn-listen">${lang === "kn" ? "🔊 ವಿವರಣೆ ಕೇಳಿ" : "🔊 Listen"}</button>
      `;
      const expBtn = document.getElementById("spotListenExpBtn");
      if (expBtn) {
        expBtn.addEventListener("click", function () {
          speakText((isCorrect ? s.right : s.wrong) + " " + s.explain);
        });
      }
      if (nextBtn) {
        nextBtn.style.display = "inline-flex";
        nextBtn.textContent = spotIndex === spotScenarios.length - 1
          ? (lang === "kn" ? "ಮತ್ತೆ ಆಡಿ ↻" : "Play Again ↻")
          : (lang === "kn" ? "ಮುಂದಿನ ಸವಾಲು →" : "Next Challenge →");
      }
      if (safeBtn) safeBtn.disabled = true;
      if (scamBtn) scamBtn.disabled = true;
    }
  }

  function handleSpotChoice(userSaidScam) {
    if (spotAnswered) return;
    spotAnswered = true;
    spotUserSaidScam = userSaidScam;
    const item = spotScenarios[spotIndex];
    const isCorrect = userSaidScam === item.isScam;
    if (isCorrect) {
      spotScore += 1;
      const prog = loadProgress();
      if (spotScore > prog.spotBestScore) {
        prog.spotBestScore = spotScore;
        saveProgress(prog);
      }
    }
    renderSpotGame();
    renderBadges();
    const s = item[getLang()];
    speakText((isCorrect ? s.right : s.wrong) + " " + s.explain);
  }

  function renderKidsQuiz() {
    const root = document.getElementById("kidsQuizBox");
    if (!root) return;
    const lang = getLang();

    if (quizIdx >= kidsQuizData.length) {
      const msg = quizScore >= 4
        ? (lang === "kn" ? "ಅದ್ಭುತ! ನೀವು ಸೈಬರ್ ಸ್ಮಾರ್ಟ್ ಹೀರೋ!" : "Awesome! You are a Cyber Smart Hero!")
        : (lang === "kn" ? "ಉತ್ತಮ ಪ್ರಯತ್ನ! ಮತ್ತೆ ಆಡಿ ಎಲ್ಲಾ ಉತ್ತರಗಳನ್ನು ಕಲಿಯಿರಿ!" : "Good try! Play again to master all safety rules!");

      root.innerHTML = `
        <div class="quiz-result-summary">
          <div class="score-circle">
            <strong>${quizScore}/${kidsQuizData.length}</strong>
            <span>${lang === "kn" ? "ಅಂಕಗಳು" : "Score"}</span>
          </div>
          <h3 style="margin: 0 0 0.5rem; color: var(--navy-900);">${msg}</h3>
          <button type="button" id="kidsQuizRestartBtn" class="btn btn-primary">${lang === "kn" ? "ಮತ್ತೆ ರಸಪ್ರಶ್ನೆ ಆಡಿ" : "Play Quiz Again"}</button>
        </div>
      `;
      const restartBtn = document.getElementById("kidsQuizRestartBtn");
      if (restartBtn) {
        restartBtn.addEventListener("click", function () {
          quizIdx = 0;
          quizScore = 0;
          quizAnswered = false;
          quizSelected = null;
          renderKidsQuiz();
        });
      }
      return;
    }

    const raw = kidsQuizData[quizIdx];
    const q = raw[lang];

    root.innerHTML = `
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
        <strong style="color: var(--navy-900);">${lang === "kn" ? "ಪ್ರಶ್ನೆ" : "Question"} ${quizIdx + 1} / ${kidsQuizData.length} &bull; ${lang === "kn" ? "ಅಂಕ:" : "Score:"} ${quizScore}</strong>
        <button type="button" id="kidsQuizListenQ" class="btn-listen">${lang === "kn" ? "🔊 ಪ್ರಶ್ನೆ ಕೇಳಿ" : "🔊 Listen to Question"}</button>
      </div>
      <h3 class="quiz-question">${q.question}</h3>
      <div class="quiz-options">
        ${q.options
          .map(function (opt, idx) {
            let cls = "quiz-option";
            if (quizAnswered) {
              if (idx === raw.correctIndex) cls += " correct";
              else if (idx === quizSelected && idx !== raw.correctIndex) cls += " incorrect";
            }
            return `<button type="button" class="${cls}" data-kquiz-opt="${idx}" ${quizAnswered ? "disabled" : ""}>
              <strong>${String.fromCharCode(65 + idx)}.</strong>
              <span>${opt}</span>
            </button>`;
          })
          .join("")}
      </div>
      <div id="kidsQuizFeedback" class="quiz-feedback ${quizAnswered ? "show " + (quizSelected === raw.correctIndex ? "correct" : "incorrect") : ""}">
        ${
          quizAnswered
            ? `<strong>${quizSelected === raw.correctIndex ? (lang === "kn" ? "✓ ಸರಿ!" : "✓ Correct!") : (lang === "kn" ? "✕ ಸರಿಯಾಗಿಲ್ಲ." : "✕ Not quite right.")}</strong>
               <p style="margin: 0.35rem 0 0;">${q.explanation}</p>`
            : ""
        }
      </div>
      <div class="quiz-actions">
        <button type="button" id="kidsQuizNextBtn" class="btn btn-primary" style="display: ${quizAnswered ? "inline-flex" : "none"};">
          ${quizIdx === kidsQuizData.length - 1 ? (lang === "kn" ? "ಫಲಿತಾಂಶ ನೋಡಿ" : "See Results") : (lang === "kn" ? "ಮುಂದಿನ ಪ್ರಶ್ನೆ →" : "Next Question →")}
        </button>
      </div>
    `;

    const listenQ = document.getElementById("kidsQuizListenQ");
    if (listenQ) {
      listenQ.addEventListener("click", function () {
        speakText(q.question);
      });
    }

    root.querySelectorAll("[data-kquiz-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (quizAnswered) return;
        quizAnswered = true;
        quizSelected = Number(btn.getAttribute("data-kquiz-opt"));
        const isCorrect = quizSelected === raw.correctIndex;
        if (isCorrect) {
          quizScore += 1;
          const prog = loadProgress();
          if (quizScore > prog.quizBestScore) {
            prog.quizBestScore = quizScore;
            saveProgress(prog);
          }
        }
        renderKidsQuiz();
        renderBadges();
        speakText((isCorrect ? (lang === "kn" ? "ಸರಿ!" : "Correct!") : (lang === "kn" ? "ಸರಿಯಾಗಿಲ್ಲ." : "Not quite right.")) + " " + q.explanation);
      });
    });

    const nextBtn = document.getElementById("kidsQuizNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        stopAudio();
        quizIdx += 1;
        quizAnswered = false;
        quizSelected = null;
        renderKidsQuiz();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const welcomeBtn = document.getElementById("kidsWelcomeAudioBtn");
    const stopBtn = document.getElementById("kidsStopAudioBtn");

    if (welcomeBtn) {
      welcomeBtn.addEventListener("click", function () {
        const msg = getLang() === "kn"
          ? "ಮಕ್ಕಳ ಸೈಬರ್ ಸುರಕ್ಷತಾ ವಲಯಕ್ಕೆ ಸ್ವಾಗತ! ಕ್ಯಾಪ್ಟನ್ ಶೀಲ್ಡ್, ರೋಬೋ ಬಡ್ಡಿ ಮತ್ತು ಸ್ಟಾರ್‌ಲೈಟ್ ಜೊತೆ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರುವುದನ್ನು ಕಲಿಯಿರಿ."
          : "Welcome to the Kids Cyber Safety Zone! Learn how to stay safe online with Captain Shield, Robo Buddy, and Starlight, play Spot the Scam, and earn your Cyber Hero badges!";
        speakText(msg);
      });
    }
    if (stopBtn) stopBtn.addEventListener("click", stopAudio);

    const safeBtn = document.getElementById("spotSafeBtn");
    const scamBtn = document.getElementById("spotScamBtn");
    const nextBtn = document.getElementById("spotNextBtn");
    const listenSpotBtn = document.getElementById("spotListenBtn");

    if (safeBtn) safeBtn.addEventListener("click", function () { handleSpotChoice(false); });
    if (scamBtn) scamBtn.addEventListener("click", function () { handleSpotChoice(true); });
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        stopAudio();
        if (spotIndex === spotScenarios.length - 1) {
          spotIndex = 0;
          spotScore = 0;
        } else {
          spotIndex += 1;
        }
        spotAnswered = false;
        spotUserSaidScam = null;
        renderSpotGame();
      });
    }
    if (listenSpotBtn) {
      listenSpotBtn.addEventListener("click", function () {
        speakText(spotScenarios[spotIndex][getLang()].text);
      });
    }

    // Report-to-Parent helper
    let activeParentNoteKey = null;
    const noteBox = document.getElementById("parentNoteOutput");
    const noteText = document.getElementById("parentNoteText");
    const noteListenBtn = document.getElementById("parentNoteListenBtn");

    document.querySelectorAll("[data-parent-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeParentNoteKey = btn.getAttribute("data-parent-opt");
        if (noteBox && noteText) {
          noteBox.classList.add("show");
          noteText.textContent = parentNotes[activeParentNoteKey][getLang()];
          speakText(noteText.textContent);
        }
      });
    });

    if (noteListenBtn) {
      noteListenBtn.addEventListener("click", function () {
        if (activeParentNoteKey && noteText) {
          speakText(noteText.textContent);
        }
      });
    }

    renderBadges();
    renderLessons();
    renderSpotGame();
    renderKidsQuiz();

    document.addEventListener("cyberSafety:langChange", function () {
      stopAudio();
      renderBadges();
      renderLessons();
      renderSpotGame();
      renderKidsQuiz();
      if (activeParentNoteKey && noteText) {
        noteText.textContent = parentNotes[activeParentNoteKey][getLang()];
      }
    });
  });
})();
