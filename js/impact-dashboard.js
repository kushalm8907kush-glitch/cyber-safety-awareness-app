/**
 * CyberGuard India - Cyber Safety Impact Dashboard
 * Aggregates actual local educational progress from localStorage,
 * clearly distinguishes actual device activity from sample demonstration cohort data,
 * renders engagement charts, daily/weekly challenges, achievement badges,
 * a Canvas PNG completion certificate, and an anonymized community awareness report.
 */

(function () {
  "use strict";

  const IMPACT_KEY = "cyberSafetyImpactStats";
  const KIDS_KEY = "cyberSafetyKidsProgress";
  const FAMILY_KEY = "cyberSafetyFamilyCircle";
  const CHALLENGE_KEY = "cyberSafetyImpactChallenges";

  // Clearly labeled sample demonstration baseline (for college presentation)
  const SAMPLE_DEMO_COHORT = {
    labelEn: "Sample Demo Cohort (n=120 learners)",
    labelKn: "ಮಾದರಿ ಡೆಮೊ ಡೇಟಾ (n=120 ಕಲಿಯುವವರು)",
    quizAvgPercent: 78,
    simulationsCompleted: 94,
    misunderstood: {
      upi_collect: 34,
      digital_arrest: 29,
      fake_kyc: 24,
      gaming_reward: 19,
      otp: 15
    }
  };

  function getLang() {
    return window.CyberI18n ? window.CyberI18n.getLang() : "en";
  }

  function safeParse(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function gatherActualData() {
    const impact = safeParse(IMPACT_KEY, {});
    const kids = safeParse(KIDS_KEY, {});
    const family = safeParse(FAMILY_KEY, null);
    const challenges = safeParse(CHALLENGE_KEY, { dailyDone: [], weeklyDone: [] });

    const kidsLessons = Array.isArray(kids.completedLessons) ? kids.completedLessons.length : 0;
    const seniorLessons = Array.isArray(impact.seniorLessonsListened) ? impact.seniorLessonsListened.length : 0;
    const quizAttempts = Number(impact.quizAttempts) || 0;
    const quizAvg = quizAttempts > 0 ? Math.round((Number(impact.quizTotalPercent) || 0) / quizAttempts) : 0;
    const simulationsCompleted = Number(impact.simulationsCompleted) || 0;
    const familyChallengesDone = family && Array.isArray(family.completedChallenges) ? family.completedChallenges.length : 0;

    return {
      kidsLessons: kidsLessons,
      seniorLessons: seniorLessons,
      totalModulesDone: kidsLessons + seniorLessons + (quizAttempts > 0 ? 1 : 0) + (simulationsCompleted > 0 ? 1 : 0),
      quizAttempts: quizAttempts,
      quizAvg: quizAvg,
      kidsQuizBest: Number(kids.quizBestScore) || 0,
      kidsSpotBest: Number(kids.spotBestScore) || 0,
      simulationsCompleted: simulationsCompleted,
      missedTypes: impact.missedTypes || {},
      dailyDone: Array.isArray(challenges.dailyDone) ? challenges.dailyDone : [],
      weeklyDone: Array.isArray(challenges.weeklyDone) ? challenges.weeklyDone : [],
      familyChallengesDone: familyChallengesDone
    };
  }

  function renderKpis(data, lang) {
    const el = document.getElementById("impactKpiGrid");
    if (!el) return;

    const kpis = [
      {
        num: data.totalModulesDone,
        title: lang === "kn" ? "ಪೂರ್ಣಗೊಂಡ ಕಲಿಕಾ ಘಟಕಗಳು" : "Learning Modules Completed",
        sub: lang === "kn" ? "ನಿಮ್ಮ ಸಾಧನದ ಚಟುವಟಿಕೆ" : "Your Device Activity"
      },
      {
        num: data.quizAttempts > 0 ? data.quizAvg + "%" : "—",
        title: lang === "kn" ? `ರಸಪ್ರಶ್ನೆ ಸರಾಸರಿ (${data.quizAttempts} ಬಾರಿ)` : `Quiz Average (${data.quizAttempts} attempts)`,
        sub: lang === "kn" ? `ಮಾದರಿ ಡೆಮೊ ಸರಾಸರಿ: ${SAMPLE_DEMO_COHORT.quizAvgPercent}%` : `Sample Demo Avg: ${SAMPLE_DEMO_COHORT.quizAvgPercent}%`
      },
      {
        num: data.simulationsCompleted,
        title: lang === "kn" ? "ಪೂರ್ಣಗೊಂಡ ವಂಚನೆ ಸಿಮ್ಯುಲೇಶನ್‌ಗಳು" : "Scam Simulations Completed",
        sub: lang === "kn" ? `ನಿಮ್ಮ ಸಾಧನ • ಮಾದರಿ ಡೆಮೊ: ${SAMPLE_DEMO_COHORT.simulationsCompleted}` : `Your Device • Sample Demo: ${SAMPLE_DEMO_COHORT.simulationsCompleted}`
      },
      {
        num: (data.seniorLessons + data.kidsLessons) + "/14",
        title: lang === "kn" ? "ಹಿರಿಯರು ಮತ್ತು ಮಕ್ಕಳ ಪಾಠಗಳು" : "Senior & Kids Lessons Done",
        sub: lang === "kn" ? "ನಿಮ್ಮ ಸಾಧನದ ಚಟುವಟಿಕೆ" : "Your Device Activity"
      }
    ];

    el.innerHTML = kpis
      .map(function (k) {
        return `
          <div class="impact-kpi">
            <div class="impact-kpi-num">${k.num}</div>
            <div class="impact-kpi-title">${k.title}</div>
            <div class="impact-kpi-sub">${k.sub}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderModuleProgress(data, lang) {
    const el = document.getElementById("impactModuleBars");
    if (!el) return;

    const seniorPct = Math.round((data.seniorLessons / 7) * 100);
    const kidsPct = Math.round((data.kidsLessons / 7) * 100);
    const kidsQuizPct = Math.round((data.kidsQuizBest / 5) * 100);
    const kidsSpotPct = Math.round((data.kidsSpotBest / 5) * 100);

    const rows = [
      {
        label: lang === "kn" ? `ಹಿರಿಯ ನಾಗರಿಕರ ಪಾಠಗಳು (${data.seniorLessons}/7)` : `Senior Citizen Lessons (${data.seniorLessons}/7)`,
        pct: seniorPct,
        cls: ""
      },
      {
        label: lang === "kn" ? `ಮಕ್ಕಳ ಸುರಕ್ಷತಾ ಪಾಠಗಳು (${data.kidsLessons}/7)` : `Kids Safety Lessons (${data.kidsLessons}/7)`,
        pct: kidsPct,
        cls: "safe"
      },
      {
        label: lang === "kn" ? `ಮಕ್ಕಳ ಸನ್ನಿವೇಶ ರಸಪ್ರಶ್ನೆ (${data.kidsQuizBest}/5)` : `Kids Scenario Quiz Best (${data.kidsQuizBest}/5)`,
        pct: kidsQuizPct,
        cls: "safe"
      },
      {
        label: lang === "kn" ? `ಸ್ಕ್ಯಾಮ್ ಗುರುತಿಸುವ ಆಟ (${data.kidsSpotBest}/5)` : `Spot the Scam Best (${data.kidsSpotBest}/5)`,
        pct: kidsSpotPct,
        cls: ""
      }
    ];

    el.innerHTML = rows
      .map(function (r) {
        return `
          <div class="chart-row">
            <div class="chart-row-meta">
              <span>${r.label}</span>
              <span>${r.pct}%</span>
            </div>
            <div class="chart-track">
              <div class="chart-fill ${r.cls}" style="width: ${r.pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderEngagementChart(data, lang) {
    const el = document.getElementById("impactEngagementChart");
    if (!el) return;

    const bars = [
      {
        label: lang === "kn" ? "ಮಕ್ಕಳ ವಲಯ ಪಾಠಗಳು (ನಿಮ್ಮ ಸಾಧನ)" : "Kids Zone Lessons (Your Device)",
        val: data.kidsLessons,
        max: 7
      },
      {
        label: lang === "kn" ? "ಹಿರಿಯರ ಮೋಡ್ ಪಾಠಗಳು (ನಿಮ್ಮ ಸಾಧನ)" : "Senior Mode Lessons (Your Device)",
        val: data.seniorLessons,
        max: 7
      },
      {
        label: lang === "kn" ? "ಜಾಗೃತಿ ರಸಪ್ರಶ್ನೆ ಪ್ರಯತ್ನಗಳು (ನಿಮ್ಮ ಸಾಧನ)" : "Awareness Quiz Attempts (Your Device)",
        val: data.quizAttempts,
        max: Math.max(5, data.quizAttempts)
      },
      {
        label: lang === "kn" ? "ವಂಚನೆ ಸಿಮ್ಯುಲೇಶನ್‌ಗಳು (ನಿಮ್ಮ ಸಾಧನ)" : "Fraud Simulations (Your Device)",
        val: data.simulationsCompleted,
        max: Math.max(5, data.simulationsCompleted)
      }
    ];

    el.innerHTML = bars
      .map(function (b) {
        const pct = Math.min(100, Math.round((b.val / b.max) * 100));
        return `
          <div class="chart-row">
            <div class="chart-row-meta">
              <span>${b.label}</span>
              <span>${b.val}</span>
            </div>
            <div class="chart-track">
              <div class="chart-fill" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderMisunderstood(data, lang) {
    const el = document.getElementById("impactMisunderstoodChart");
    if (!el) return;

    const categories = [
      { id: "upi_collect", en: "UPI Collect / QR Code Scams", kn: "UPI Collect / QR ಕೋಡ್ ವಂಚನೆ" },
      { id: "digital_arrest", en: "Digital Arrest Video Call Threats", kn: "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ವೀಡಿಯೊ ಕರೆ" },
      { id: "fake_kyc", en: "Fake KYC / Bank Block Links", kn: "ನಕಲಿ KYC / ಬ್ಯಾಂಕ್ ಬ್ಲಾಕ್ ಲಿಂಕ್" },
      { id: "gaming_reward", en: "Fake Gaming Rewards (Kids)", kn: "ನಕಲಿ ಗೇಮಿಂಗ್ ಬಹುಮಾನ (ಮಕ್ಕಳು)" },
      { id: "otp", en: "Fake Courier / Bank OTP Calls", kn: "ನಕಲಿ ಕೊರಿಯರ್ / ಬ್ಯಾಂಕ್ OTP ಕರೆ" }
    ];

    const maxVal = 40;
    el.innerHTML = `
      <p style="margin: 0 0 0.75rem; font-size: 0.85rem; color: var(--text-muted);">
        ${lang === "kn"
          ? "ಮಾದರಿ ಡೆಮೊ ಡೇಟಾ (n=120 ಕಲಿಯುವವರು) + ನಿಮ್ಮ ಸಾಧನದ ತಪ್ಪಿದ ಪ್ರಶ್ನೆಗಳು:"
          : "Sample Demo Cohort baseline (n=120) combined with your device's missed answers:"}
      </p>
      <div class="chart-bars">
        ${categories
          .map(function (c) {
            const localMiss = Number(data.missedTypes[c.id]) || 0;
            const total = SAMPLE_DEMO_COHORT.misunderstood[c.id] + localMiss;
            const pct = Math.min(100, Math.round((total / maxVal) * 100));
            return `
              <div class="chart-row">
                <div class="chart-row-meta">
                  <span>${lang === "kn" ? c.kn : c.en}</span>
                  <span>${total} ${localMiss > 0 ? "(+" + localMiss + " local)" : ""}</span>
                </div>
                <div class="chart-track">
                  <div class="chart-fill warn" style="width: ${pct}%"></div>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  const dailyWeeklyItems = [
    {
      id: "d1",
      type: "daily",
      en: "Daily Challenge: Inspect 1 SMS or WhatsApp forward using the AI Scam Detector.",
      kn: "ದೈನಂದಿನ ಸವಾಲು: AI ವಂಚನೆ ಪತ್ತೆಕಾರಕ ಬಳಸಿ 1 SMS ಅಥವಾ WhatsApp ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ."
    },
    {
      id: "d2",
      type: "daily",
      en: "Daily Challenge: Remind one family member never to share an OTP or UPI PIN.",
      kn: "ದೈನಂದಿನ ಸವಾಲು: ಕುಟುಂಬದ ಒಬ್ಬ ಸದಸ್ಯರಿಗೆ OTP ಅಥವಾ UPI PIN ಹಂಚಿಕೊಳ್ಳದಂತೆ ನೆನಪಿಸಿ."
    },
    {
      id: "w1",
      type: "weekly",
      en: "Weekly Challenge: Complete the 10-question Awareness Quiz or Fraud Simulator.",
      kn: "ವಾರದ ಸವಾಲು: 10-ಪ್ರಶ್ನೆಗಳ ಜಾಗೃತಿ ರಸಪ್ರಶ್ನೆ ಅಥವಾ ವಂಚನೆ ಸಿಮ್ಯುಲೇಟರ್ ಪೂರ್ಣಗೊಳಿಸಿ."
    }
  ];

  function renderChallenges(data, lang) {
    const el = document.getElementById("impactChallengesList");
    if (!el) return;

    el.innerHTML = dailyWeeklyItems
      .map(function (item) {
        const list = item.type === "daily" ? data.dailyDone : data.weeklyDone;
        const done = list.indexOf(item.id) !== -1;
        return `
          <label class="ea-checklist-item">
            <input type="checkbox" data-imp-chk="${item.id}" data-imp-type="${item.type}" ${done ? "checked" : ""} />
            <span>${lang === "kn" ? item.kn : item.en}</span>
          </label>
        `;
      })
      .join("");

    el.querySelectorAll("[data-imp-chk]").forEach(function (box) {
      box.addEventListener("change", function () {
        const id = box.getAttribute("data-imp-chk");
        const type = box.getAttribute("data-imp-type");
        const state = safeParse(CHALLENGE_KEY, { dailyDone: [], weeklyDone: [] });
        const arr = type === "daily" ? state.dailyDone : state.weeklyDone;
        const idx = arr.indexOf(id);
        if (box.checked && idx === -1) arr.push(id);
        if (!box.checked && idx !== -1) arr.splice(idx, 1);
        try {
          localStorage.setItem(CHALLENGE_KEY, JSON.stringify(state));
        } catch (e) {}
        renderDashboard();
      });
    });
  }

  function renderBadges(data, lang) {
    const el = document.getElementById("impactBadgesGrid");
    if (!el) return;

    const badges = [
      {
        earned: data.seniorLessons >= 2,
        emoji: "👴",
        enT: "Senior Protector",
        enD: "Listen to 2+ Senior Mode lessons",
        knT: "ಹಿರಿಯರ ರಕ್ಷಕ",
        knD: "2+ ಹಿರಿಯರ ಪಾಠಗಳನ್ನು ಕೇಳಿ"
      },
      {
        earned: data.kidsLessons >= 3,
        emoji: "🧒",
        enT: "Kids Safety Guide",
        enD: "Complete 3+ Kids Zone lessons",
        knT: "ಮಕ್ಕಳ ಸುರಕ್ಷತಾ ಮಾರ್ಗದರ್ಶಿ",
        knD: "3+ ಮಕ್ಕಳ ಪಾಠ ಪೂರ್ಣಗೊಳಿಸಿ"
      },
      {
        earned: data.simulationsCompleted >= 1,
        emoji: "🎯",
        enT: "Scam Spotter",
        enD: "Complete 1+ Fraud Simulation",
        knT: "ವಂಚನೆ ಗುರುತುಗಾರ",
        knD: "1+ ವಂಚನೆ ಸಿಮ್ಯುಲೇಶನ್ ಪೂರ್ಣಗೊಳಿಸಿ"
      },
      {
        earned: data.quizAttempts >= 1 && data.quizAvg >= 70,
        emoji: "🏆",
        enT: "CyberGuard Champion",
        enD: "Score 70%+ on Awareness Quiz",
        knT: "ಸೈಬರ್‌ಗಾರ್ಡ್ ಚಾಂಪಿಯನ್",
        knD: "ರಸಪ್ರಶ್ನೆಯಲ್ಲಿ 70%+ ಅಂಕ ಗಳಿಸಿ"
      }
    ];

    el.innerHTML = badges
      .map(function (b) {
        return `
          <div class="badge-tile ${b.earned ? "earned" : ""}">
            <div class="badge-emoji" aria-hidden="true">${b.emoji}</div>
            <h4>${lang === "kn" ? b.knT : b.enT}</h4>
            <p>${lang === "kn" ? b.knD : b.enD}</p>
          </div>
        `;
      })
      .join("");
  }

  function drawCertificate(data) {
    const canvas = document.getElementById("certCanvas");
    const nameInput = document.getElementById("certNameInput");
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext("2d");
    const rawName = nameInput ? nameInput.value.trim() : "";
    const learnerName = rawName || "CyberGuard Learner";
    const dateStr = new Date().toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });

    // Background & Border
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#0b1b36";
    ctx.lineWidth = 14;
    ctx.strokeRect(16, 16, canvas.width - 32, canvas.height - 32);

    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 3;
    ctx.strokeRect(32, 32, canvas.width - 64, canvas.height - 64);

    // Header Ribbon
    ctx.fillStyle = "#0b1b36";
    ctx.fillRect(32, 32, canvas.width - 64, 92);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 26px Segoe UI, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("CYBERGUARD INDIA — VTU COMMUNITY PROJECT (1BCP308)", canvas.width / 2, 78);

    ctx.fillStyle = "#93c5fd";
    ctx.font = "600 15px Segoe UI, Arial, sans-serif";
    ctx.fillText("CYBER SAFETY & DIGITAL FRAUD AWARENESS COMPLETION CERTIFICATE", canvas.width / 2, 106);

    // Body
    ctx.fillStyle = "#475569";
    ctx.font = "18px Segoe UI, Arial, sans-serif";
    ctx.fillText("This educational certificate is proudly presented to", canvas.width / 2, 178);

    ctx.fillStyle = "#1d4ed8";
    ctx.font = "bold 36px Segoe UI, Arial, sans-serif";
    ctx.fillText(learnerName, canvas.width / 2, 230);

    ctx.fillStyle = "#0f172a";
    ctx.font = "17px Segoe UI, Arial, sans-serif";
    ctx.fillText("for completing Cyber Safety & Digital Fraud Awareness modules,", canvas.width / 2, 276);
    ctx.fillText("practising scam recognition, and promoting safe digital habits.", canvas.width / 2, 302);

    // Stats Box
    ctx.fillStyle = "#eff6ff";
    ctx.fillRect(90, 330, canvas.width - 180, 56);
    ctx.strokeStyle = "#bfdbfe";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(90, 330, canvas.width - 180, 56);

    ctx.fillStyle = "#0b1b36";
    ctx.font = "bold 15px Segoe UI, Arial, sans-serif";
    ctx.fillText(
      `Modules Completed: ${data.totalModulesDone}   |   Simulations: ${data.simulationsCompleted}   |   Date: ${dateStr}`,
      canvas.width / 2,
      364
    );

    ctx.fillStyle = "#64748b";
    ctx.font = "13px Segoe UI, Arial, sans-serif";
    ctx.fillText("Generated locally in browser • Educational Awareness Aid • National Helpline: 1930", canvas.width / 2, 424);
  }

  function renderReportPreview(data, lang) {
    const pre = document.getElementById("impactReportSummary");
    if (!pre) return;

    const summary = {
      project: "CyberGuard India (VTU Community Project 1BCP308)",
      generatedAt: new Date().toISOString(),
      privacyNote: "Anonymized educational summary. Zero personal information included.",
      yourDeviceActivity: {
        totalModulesCompleted: data.totalModulesDone,
        seniorLessonsListened: data.seniorLessons,
        kidsLessonsCompleted: data.kidsLessons,
        quizAttempts: data.quizAttempts,
        quizAveragePercent: data.quizAvg,
        simulationsCompleted: data.simulationsCompleted,
        dailyAndWeeklyChallengesDone: data.dailyDone.length + data.weeklyDone.length + data.familyChallengesDone
      },
      sampleDemoCohortBaseline: SAMPLE_DEMO_COHORT
    };

    pre.textContent = JSON.stringify(summary, null, 2);
    return summary;
  }

  function renderDashboard() {
    const lang = getLang();
    const data = gatherActualData();

    renderKpis(data, lang);
    renderModuleProgress(data, lang);
    renderEngagementChart(data, lang);
    renderMisunderstood(data, lang);
    renderChallenges(data, lang);
    renderBadges(data, lang);
    drawCertificate(data);
    renderReportPreview(data, lang);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const genBtn = document.getElementById("certGenBtn");
    const dlCertBtn = document.getElementById("certDlBtn");
    const dlReportBtn = document.getElementById("reportDlBtn");
    const printBtn = document.getElementById("reportPrintBtn");

    if (genBtn) {
      genBtn.addEventListener("click", function () {
        drawCertificate(gatherActualData());
      });
    }

    if (dlCertBtn) {
      dlCertBtn.addEventListener("click", function () {
        const canvas = document.getElementById("certCanvas");
        if (!canvas) return;
        drawCertificate(gatherActualData());
        const link = document.createElement("a");
        link.download = "CyberGuard-India-Certificate.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
      });
    }

    if (dlReportBtn) {
      dlReportBtn.addEventListener("click", function () {
        const summary = renderReportPreview(gatherActualData(), getLang());
        const blob = new Blob([JSON.stringify(summary, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = "CyberGuard-Anonymized-Community-Report.json";
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    renderDashboard();
    document.addEventListener("cyberSafety:langChange", renderDashboard);
  });
})();
