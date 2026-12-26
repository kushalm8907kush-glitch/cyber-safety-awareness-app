/**
 * Cyber Safety & Digital Fraud Awareness App - VTU Community Project (1BCP308)
 * Interactive Awareness Quiz Engine (Module 6)
 */

(function () {
  "use strict";

  const quizData = [
    {
      question: "1. Someone sends you a QR code on WhatsApp and asks you to scan it and enter your UPI PIN to RECEIVE ₹2,000 for an item you are selling. What should you do?",
      options: [
        "Scan the QR code and enter the UPI PIN to receive the money.",
        "Refuse immediately — a UPI PIN is only needed to SEND money, never to receive it.",
        "Share your UPI PIN over chat so they can transfer it directly.",
        "Scan it first with a smaller balance in your account."
      ],
      correctIndex: 1,
      explanation: "You NEVER need to scan a QR code or enter your UPI PIN to receive money. Entering your PIN always authorizes money going OUT of your account."
    },
    {
      question: "2. You receive an SMS: 'Your bank account will be blocked today! Click bit.ly/kyc-update-now to verify your PAN and OTP.' What kind of attack is this?",
      options: [
        "Phishing attack",
        "Software update notification",
        "Official RBI verification",
        "Two-Factor Authentication"
      ],
      correctIndex: 0,
      explanation: "This is a classic phishing attack. Scammers create urgency ('account blocked today') and use shortened or fake links to steal your banking details and OTP."
    },
    {
      question: "3. A caller claims to be from the Police / Cyber Cell and says your Aadhaar is linked to a crime, demanding you stay on a video call ('digital arrest') and transfer money to prove innocence. What is the truth?",
      options: [
        "Police conduct 'digital arrests' over WhatsApp or Skype.",
        "You must pay a refundable deposit to clear your name.",
        "It is a fake impersonation scam — Indian law enforcement never conducts 'digital arrests' or demands money on calls.",
        "You should share your bank passbook photo to cooperate."
      ],
      correctIndex: 2,
      explanation: "There is no legal concept of 'digital arrest' in India. Police or government agencies never demand money or keep citizens on video calls to avoid arrest. Hang up and report."
    },
    {
      question: "4. A college student receives a WhatsApp message offering a guaranteed ₹25,000/month internship or VTU scholarship, but asks for a ₹999 'registration & ID card fee' via UPI first. What should you suspect?",
      options: [
        "A normal university processing fee.",
        "A fake scholarship/internship scam targeting students.",
        "A government skill-development grant.",
        "A legitimate HR onboarding step."
      ],
      correctIndex: 1,
      explanation: "Genuine scholarships and internships do not ask students to pay registration or processing fees via personal UPI IDs. Always verify through your college placement cell or official portals."
    },
    {
      question: "5. A caller claiming to be from your bank says they sent a 6-digit OTP by mistake and asks you to read it back to 'cancel a wrong transaction'. What should you do?",
      options: [
        "Read the OTP politely since they called from a bank number.",
        "Never share the OTP — hang up immediately. Banks never ask for your OTP or PIN.",
        "Share only the first 3 digits of the OTP.",
        "Install a screen-sharing app so they can check it themselves."
      ],
      correctIndex: 1,
      explanation: "Never share an OTP, PIN, or CVV with anyone—even if they claim to be bank staff, RBI, or customer care. Sharing that OTP lets them complete a fraudulent transaction."
    },
    {
      question: "6. Which of the following is the safest practice when using online banking or UPI?",
      options: [
        "Using free public Wi-Fi at a railway station to transfer money.",
        "Saving your debit card CVV in a browser note for faster checkout.",
        "Using official bank apps on mobile data or trusted private Wi-Fi, with SMS/email alerts enabled.",
        "Using the same 4-digit birth year as your phone lock and UPI PIN."
      ],
      correctIndex: 2,
      explanation: "Public Wi-Fi networks can expose your data. Always use official apps on secure connections, set strong unique PINs, and keep transaction alerts active."
    },
    {
      question: "7. You get a friend request on social media from someone using your relative's name and photo, followed by a message asking for urgent ₹10,000 via UPI. What is the smartest first step?",
      options: [
        "Send the money immediately because it is an emergency.",
        "Call your relative on their known phone number to verify if the account is real.",
        "Ask the social media account for your relative's date of birth.",
        "Click the payment link they sent to check who owns it."
      ],
      correctIndex: 1,
      explanation: "Scammers clone social media profiles using public photos. Always verify urgent money requests by calling the person directly on their saved phone number."
    },
    {
      question: "8. Which password is the strongest and safest for an important email or banking account?",
      options: [
        "Kushal@2004",
        "12345678",
        "Blue!Mango#74River$Train",
        "password123"
      ],
      correctIndex: 2,
      explanation: "Long passphrases combining unrelated words, uppercase/lowercase letters, numbers, and symbols (12+ characters) are much harder to guess or crack than names with birth years."
    },
    {
      question: "9. Why should you enable Two-Factor Authentication (2FA) on your email and social media accounts?",
      options: [
        "It makes your internet speed faster.",
        "Even if someone steals your password, they cannot log in without the second verification step.",
        "It automatically blocks all spam emails forever.",
        "It lets you log in without remembering any password."
      ],
      correctIndex: 1,
      explanation: "2FA adds a second lock (like an authenticator code or SMS verification) on top of your password, protecting your account even if your password is leaked."
    },
    {
      question: "10. If you or a family member loses money to an online financial scam in India, what is the official national helpline number to call immediately?",
      options: [
        "1930 (and report online at https://cybercrime.gov.in/)",
        "1000",
        "1800-000-000",
        "Wait 7 days before informing anyone"
      ],
      correctIndex: 0,
      explanation: "Call 1930 immediately during the 'Golden Hour' to help freeze the fraudulent money trail, and file a formal complaint at https://cybercrime.gov.in/."
    }
  ];

  const quizRoot = document.getElementById("quizApp");
  if (!quizRoot) return;

  let currentIndex = 0;
  let score = 0;
  let answered = false;
  const userAnswers = [];

  function renderQuestion() {
    answered = false;
    const item = quizData[currentIndex];
    const progressPercent = Math.round(((currentIndex) / quizData.length) * 100);

    quizRoot.innerHTML = `
      <div class="quiz-progress-wrap">
        <div class="quiz-progress-meta">
          <span>Question ${currentIndex + 1} of ${quizData.length}</span>
          <span>Score: ${score}</span>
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
          ${currentIndex === quizData.length - 1 ? "View Final Results" : "Next Question →"}
        </button>
      </div>
    `;

    const optionButtons = quizRoot.querySelectorAll(".quiz-option");
    optionButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (answered) return;
        handleAnswer(Number(btn.getAttribute("data-index")));
      });
    });

    const nextBtn = document.getElementById("nextQuestionBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        currentIndex += 1;
        if (currentIndex < quizData.length) {
          renderQuestion();
        } else {
          renderResults();
        }
      });
    }
  }

  function handleAnswer(selectedIndex) {
    answered = true;
    const item = quizData[currentIndex];
    const isCorrect = selectedIndex === item.correctIndex;
    if (isCorrect) {
      score += 1;
    }

    userAnswers.push({
      question: item.question,
      selectedText: item.options[selectedIndex],
      correctText: item.options[item.correctIndex],
      isCorrect: isCorrect,
      explanation: item.explanation
    });

    const optionButtons = quizRoot.querySelectorAll(".quiz-option");
    optionButtons.forEach(function (btn, idx) {
      btn.disabled = true;
      if (idx === item.correctIndex) {
        btn.classList.add("correct");
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add("incorrect");
      }
    });

    const feedback = document.getElementById("quizFeedback");
    if (feedback) {
      feedback.className = "quiz-feedback show " + (isCorrect ? "correct" : "incorrect");
      feedback.innerHTML = `
        <strong>${isCorrect ? "✓ Correct!" : "✕ Not quite right."}</strong>
        <p style="margin: 0.35rem 0 0;">${item.explanation}</p>
      `;
    }

    const nextBtn = document.getElementById("nextQuestionBtn");
    if (nextBtn) {
      nextBtn.style.display = "inline-flex";
      nextBtn.focus();
    }
  }

  function renderResults() {
    const percent = Math.round((score / quizData.length) * 100);
    let badgeTitle = "Keep Learning!";
    let badgeMessage = "Review the cyber safety modules to strengthen your awareness against common scams.";

    if (percent >= 80) {
      badgeTitle = "Cyber Safe Champion!";
      badgeMessage = "Excellent awareness! Share these habits with your family, classmates, and senior citizens.";
    } else if (percent >= 50) {
      badgeTitle = "Good Progress!";
      badgeMessage = "You know many key safety rules. Review the missed explanations below to stay 100% prepared.";
    }

    quizRoot.innerHTML = `
      <div class="quiz-result-summary">
        <div class="score-circle">
          <strong>${score}/${quizData.length}</strong>
          <span>${percent}% Score</span>
        </div>
        <h2 style="margin: 0 0 0.4rem; color: var(--navy-900);">${badgeTitle}</h2>
        <p style="margin: 0 auto 1.25rem; max-width: 54ch; color: var(--text-muted);">${badgeMessage}</p>
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem;">
          <button type="button" id="retakeQuizBtn" class="btn btn-primary">Retake Quiz</button>
          <a href="scams.html" class="btn btn-outline-navy">Review Online Scams</a>
          <a href="report.html" class="btn btn-outline-navy">Reporting Guide (1930)</a>
        </div>
      </div>

      <div class="review-list">
        <h3 style="margin: 0.5rem 0 0; color: var(--navy-900);">Answer Review</h3>
        ${userAnswers
          .map(function (entry) {
            return `
              <div class="review-item">
                <p style="margin: 0 0 0.4rem; font-weight: 700; color: var(--navy-900);">${entry.question}</p>
                <p style="margin: 0 0 0.25rem; font-size: 0.92rem; color: ${entry.isCorrect ? "var(--safe-text)" : "var(--danger-text)"};">
                  <strong>Your answer:</strong> ${entry.selectedText} ${entry.isCorrect ? "✓" : "✕"}
                </p>
                ${
                  !entry.isCorrect
                    ? `<p style="margin: 0 0 0.25rem; font-size: 0.92rem; color: var(--safe-text);"><strong>Correct answer:</strong> ${entry.correctText}</p>`
                    : ""
                }
                <p style="margin: 0.35rem 0 0; font-size: 0.9rem; color: var(--text-muted);">${entry.explanation}</p>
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
        userAnswers.length = 0;
        renderQuestion();
      });
    }
  }

  renderQuestion();
})();
