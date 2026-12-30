/**
 * CyberGuard India - Family Safety Circle
 * Local-only, consent-based family learning circle for parents, senior citizens, and children.
 * Privacy guarantees:
 * - Zero tracking of messages, calls, or browsing history
 * - Children's entries never store phone numbers or personal identifiers
 * - Clear consent checkboxes and one-click full deletion control
 */

(function () {
  "use strict";

  const FC_KEY = "cyberSafetyFamilyCircle";
  const KIDS_KEY = "cyberSafetyKidsProgress";

  function getLang() {
    return window.CyberI18n ? window.CyberI18n.getLang() : "en";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(FC_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(FC_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage error
    }
  }

  function clearState() {
    try {
      localStorage.removeItem(FC_KEY);
    } catch (e) {
      // Ignore
    }
  }

  function getKidsProgress() {
    try {
      const raw = localStorage.getItem(KIDS_KEY);
      if (!raw) return { completedLessons: [], spotBestScore: 0, quizBestScore: 0 };
      const p = JSON.parse(raw);
      return {
        completedLessons: Array.isArray(p.completedLessons) ? p.completedLessons : [],
        spotBestScore: Number(p.spotBestScore) || 0,
        quizBestScore: Number(p.quizBestScore) || 0
      };
    } catch (e) {
      return { completedLessons: [], spotBestScore: 0, quizBestScore: 0 };
    }
  }

  const weeklyChallenges = [
    {
      id: "w1",
      enTitle: "Week 1: Family OTP & QR Code Drill",
      enDesc: "Sit together for 10 minutes and ask every family member: 'When do we enter a UPI PIN?' (Answer: Only to SEND money, never to receive!).",
      knTitle: "ವಾರ 1: ಕುಟುಂಬ OTP ಮತ್ತು QR ಕೋಡ್ ಅಭ್ಯಾಸ",
      knDesc: "10 ನಿಮಿಷ ಒಟ್ಟಿಗೆ ಕುಳಿತು ಎಲ್ಲರಿಗೂ ಕೇಳಿ: 'ನಾವು UPI PIN ಯಾವಾಗ ಹಾಕುತ್ತೇವೆ?' (ಉತ್ತರ: ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ, ಪಡೆಯಲು ಎಂದಿಗೂ ಅಲ್ಲ!)."
    },
    {
      id: "w2",
      enTitle: "Week 2: Check 2-Step Verification Together",
      enDesc: "Help senior citizens and parents turn on Two-Step Verification on WhatsApp and Gmail.",
      knTitle: "ವಾರ 2: ಒಟ್ಟಾಗಿ 2-Step Verification ಪರಿಶೀಲಿಸಿ",
      knDesc: "ಹಿರಿಯ ನಾಗರಿಕರು ಮತ್ತು ಪೋಷಕರಿಗೆ WhatsApp ಮತ್ತು Gmail ನಲ್ಲಿ Two-Step Verification ಆನ್ ಮಾಡಲು ಸಹಾಯ ಮಾಡಿ."
    },
    {
      id: "w3",
      enTitle: "Week 3: Kids & Parents Chat Safety Talk",
      enDesc: "Review how to handle online strangers or cyberbullying—and remind children they will never be in trouble for asking an adult for help.",
      knTitle: "ವಾರ 3: ಮಕ್ಕಳು ಮತ್ತು ಪೋಷಕರ ಚಾಟ್ ಸುರಕ್ಷತಾ ಮಾತುಕತೆ",
      knDesc: "ಆನ್‌ಲೈನ್ ಅಪರಿಚಿತರು ಅಥವಾ ಬುಲ್ಲಿಯಿಂಗ್ ಎದುರಿಸುವುದು ಹೇಗೆಂದು ಚರ್ಚಿಸಿ—ಸಹಾಯ ಕೇಳಲು ಮಕ್ಕಳು ಹೆದರಬಾರದು ಎಂದು ನೆನಪಿಸಿ."
    }
  ];

  function createInitialGroup(groupName, adultName) {
    const lang = getLang();
    return {
      groupName: groupName,
      adultOrganizer: adultName,
      createdAt: new Date().toISOString(),
      members: [
        {
          id: "m_admin",
          name: adultName,
          role: "adult",
          phone: "",
          consentProgress: true,
          lessonsDone: 4,
          quizScore: "8/10"
        }
      ],
      tips: [
        {
          author: adultName,
          text: lang === "kn"
            ? "ನೆನಪಿಡಿ: ಯಾರಾದರೂ ಕರೆಯಲ್ಲಿ OTP ಕೇಳಿದರೆ ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ!"
            : "Reminder: If anyone asks for an OTP on a call, hang up immediately!"
        }
      ],
      checklist: [false, false, false, false],
      completedChallenges: []
    };
  }

  function renderAll() {
    const setupCard = document.getElementById("fcSetupCard");
    const workspace = document.getElementById("fcWorkspace");
    if (!setupCard || !workspace) return;

    const state = loadState();
    if (!state) {
      setupCard.style.display = "block";
      workspace.style.display = "none";
      return;
    }

    setupCard.style.display = "none";
    workspace.style.display = "block";

    const lang = getLang();
    const titleEl = document.getElementById("fcGroupTitle");
    if (titleEl) {
      titleEl.textContent = state.groupName + " — " + (lang === "kn" ? "ಆಯೋಜಕರು:" : "Organizer:") + " " + state.adultOrganizer;
    }

    renderDashboardStats(state, lang);
    renderMembers(state, lang);
    renderEmergencyShortcut(state, lang);
    renderTips(state);
    renderChecklist(state);
    renderWeeklyChallenge(state, lang);
  }

  function renderDashboardStats(state, lang) {
    const el = document.getElementById("fcDashboardStats");
    if (!el) return;

    const kidsProg = getKidsProgress();
    const consentedMembers = state.members.filter(function (m) { return m.consentProgress; });
    const totalLessons = consentedMembers.reduce(function (sum, m) {
      return sum + (m.role === "child" ? kidsProg.completedLessons.length : (Number(m.lessonsDone) || 0));
    }, 0);
    const checklistDone = (state.checklist || []).filter(Boolean).length;
    const challengesDone = (state.completedChallenges || []).length;

    el.innerHTML = `
      <div class="fc-stat-card">
        <div class="fc-stat-value">${state.members.length}</div>
        <div class="fc-stat-label">${lang === "kn" ? "ಕುಟುಂಬ ಸದಸ್ಯರು" : "Family Members"}</div>
      </div>
      <div class="fc-stat-card">
        <div class="fc-stat-value">${totalLessons}</div>
        <div class="fc-stat-label">${lang === "kn" ? "ಪೂರ್ಣಗೊಂಡ ಪಾಠಗಳು (ಒಪ್ಪಿಗೆಯೊಂದಿಗೆ)" : "Consented Lessons Completed"}</div>
      </div>
      <div class="fc-stat-card">
        <div class="fc-stat-value">${checklistDone}/4</div>
        <div class="fc-stat-label">${lang === "kn" ? "ಸುರಕ್ಷತಾ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ" : "Safety Checklist Done"}</div>
      </div>
      <div class="fc-stat-card">
        <div class="fc-stat-value">${challengesDone}/${weeklyChallenges.length}</div>
        <div class="fc-stat-label">${lang === "kn" ? "ವಾರದ ಸವಾಲುಗಳು" : "Weekly Challenges Done"}</div>
      </div>
    `;
  }

  function renderMembers(state, lang) {
    const list = document.getElementById("fcMemberList");
    if (!list) return;

    const kidsProg = getKidsProgress();
    const roleLabels = {
      adult: lang === "kn" ? "ವಯಸ್ಕ / ಪೋಷಕರು" : "Adult / Parent",
      senior: lang === "kn" ? "ಹಿರಿಯ ನಾಗರಿಕರು" : "Senior Citizen",
      child: lang === "kn" ? "ಮಗು (ಗೌಪ್ಯತೆ-ರಕ್ಷಿತ)" : "Child (Privacy-Protected)"
    };

    list.innerHTML = state.members
      .map(function (m) {
        const progressText = !m.consentProgress
          ? (lang === "kn" ? "ಪ್ರಗತಿ ಹಂಚಿಕೆ: ಆಫ್" : "Progress sharing: Off")
          : m.role === "child"
          ? (lang === "kn"
              ? `ಮಕ್ಕಳ ವಲಯ ಪಾಠಗಳು: ${kidsProg.completedLessons.length}/7 • ರಸಪ್ರಶ್ನೆ: ${kidsProg.quizBestScore}/5`
              : `Kids Zone Lessons: ${kidsProg.completedLessons.length}/7 • Quiz Best: ${kidsProg.quizBestScore}/5`)
          : (lang === "kn"
              ? `ಪಾಠಗಳು: ${m.lessonsDone || 0} • ರಸಪ್ರಶ್ನೆ: ${m.quizScore || "0/10"}`
              : `Lessons: ${m.lessonsDone || 0} • Quiz: ${m.quizScore || "0/10"}`);

        // Never display phone numbers for child entries
        const phoneBadge = m.role !== "child" && m.phone
          ? `<span class="tag tag-safe" style="margin: 0;">📞 ${escapeHtml(m.phone)}</span>`
          : "";

        const removeBtn = m.id !== "m_admin"
          ? `<button type="button" class="btn btn-outline-navy" style="padding: 0.35rem 0.7rem; font-size: 0.82rem;" data-remove-member="${escapeHtml(m.id)}">${lang === "kn" ? "ತೆಗೆದುಹಾಕಿ" : "Remove"}</button>`
          : "";

        return `
          <div class="fc-member-row">
            <div>
              <strong style="color: var(--navy-900);">${escapeHtml(m.name)}</strong>
              <span class="tag tag-blue" style="margin: 0 0 0 0.4rem;">${roleLabels[m.role] || m.role}</span>
              <div style="font-size: 0.86rem; color: var(--text-muted); margin-top: 0.25rem;">${progressText}</div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
              ${phoneBadge}
              ${removeBtn}
            </div>
          </div>
        `;
      })
      .join("");

    list.querySelectorAll("[data-remove-member]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-remove-member");
        const st = loadState();
        if (!st) return;
        st.members = st.members.filter(function (m) { return m.id !== id; });
        saveState(st);
        renderAll();
      });
    });
  }

  function renderEmergencyShortcut(state, lang) {
    const box = document.getElementById("fcEmergencyShortcut");
    if (!box) return;

    const trusted = state.members.find(function (m) {
      return m.role !== "child" && m.phone;
    });

    const trustedBtn = trusted
      ? `<a href="tel:${escapeHtml(trusted.phone.replace(/[^\d+]/g, ""))}" class="btn btn-primary" style="width: 100%; margin-bottom: 0.6rem;">
          📞 ${lang === "kn" ? "ಕರೆ ಮಾಡಿ:" : "Call"} ${escapeHtml(trusted.name)} (${escapeHtml(trusted.phone)})
         </a>`
      : `<p style="font-size: 0.9rem; color: var(--text-muted); margin: 0 0 0.75rem;">
          ${lang === "kn"
            ? "ತ್ವರಿತ ಕರೆ ಬಟನ್ ಪಡೆಯಲು ಕೆಳಗೆ ಒಬ್ಬ ವಯಸ್ಕ ಅಥವಾ ಹಿರಿಯ ಸದಸ್ಯರ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ಸೇರಿಸಿ."
            : "Add an Adult or Senior member with a phone number to enable a one-tap family call shortcut."}
         </p>`;

    box.innerHTML = `
      ${trustedBtn}
      <a href="tel:1930" class="btn btn-danger" style="width: 100%;">
        📞 ${lang === "kn" ? "ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಸಹಾಯವಾಣಿ: 1930" : "National Cyber Helpline: Call 1930"}
      </a>
    `;
  }

  function renderTips(state) {
    const list = document.getElementById("fcTipsList");
    if (!list) return;
    list.innerHTML = (state.tips || [])
      .map(function (tip) {
        return `<div class="fc-tip-card">
          <strong style="font-size: 0.82rem; color: var(--navy-800);">${escapeHtml(tip.author)}</strong>
          <p style="margin: 0.2rem 0 0; font-size: 0.94rem;">${escapeHtml(tip.text)}</p>
        </div>`;
      })
      .join("");
  }

  function renderChecklist(state) {
    const boxes = document.querySelectorAll("[data-fc-chk]");
    boxes.forEach(function (box) {
      const idx = Number(box.getAttribute("data-fc-chk"));
      box.checked = Boolean(state.checklist && state.checklist[idx]);
    });
  }

  function renderWeeklyChallenge(state, lang) {
    const container = document.getElementById("fcWeeklyList");
    if (!container) return;

    container.innerHTML = weeklyChallenges
      .map(function (ch) {
        const done = (state.completedChallenges || []).indexOf(ch.id) !== -1;
        return `
          <div class="fc-member-row" style="background: ${done ? "#ecfdf5" : "#f8fafc"}; border-color: ${done ? "#10b981" : "var(--border-color)"};">
            <div style="flex: 1 1 280px;">
              <strong style="color: var(--navy-900);">${lang === "kn" ? ch.knTitle : ch.enTitle}</strong>
              <p style="margin: 0.25rem 0 0; font-size: 0.92rem; color: var(--text-muted);">${lang === "kn" ? ch.knDesc : ch.enDesc}</p>
            </div>
            <button type="button" class="btn-kids-done ${done ? "is-done" : ""}" data-fc-week="${ch.id}">
              ${done ? (lang === "kn" ? "✓ ಪೂರ್ಣಗೊಂಡಿದೆ" : "✓ Completed") : (lang === "kn" ? "ಪೂರ್ಣಗೊಳಿಸಿ" : "Mark Complete")}
            </button>
          </div>
        `;
      })
      .join("");

    container.querySelectorAll("[data-fc-week]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-fc-week");
        const st = loadState();
        if (!st) return;
        st.completedChallenges = st.completedChallenges || [];
        const idx = st.completedChallenges.indexOf(id);
        if (idx === -1) {
          st.completedChallenges.push(id);
        } else {
          st.completedChallenges.splice(idx, 1);
        }
        saveState(st);
        renderAll();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    const setupForm = document.getElementById("fcSetupForm");
    const setupError = document.getElementById("fcSetupError");
    const deleteBtn = document.getElementById("fcDeleteGroupBtn");
    const memberForm = document.getElementById("fcInviteForm");
    const memberRole = document.getElementById("fcMemberRole");
    const memberPhone = document.getElementById("fcMemberPhone");
    const memberError = document.getElementById("fcMemberError");
    const tipForm = document.getElementById("fcTipForm");

    if (setupForm) {
      setupForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const groupName = document.getElementById("fcGroupNameInput").value.trim();
        const adultName = document.getElementById("fcAdultNameInput").value.trim();
        const adultConfirm = document.getElementById("fcAdultConfirmBox").checked;
        const lang = getLang();

        if (!groupName || !adultName) {
          setupError.textContent = lang === "kn"
            ? "ದಯವಿಟ್ಟು ಕುಟುಂಬ ಗುಂಪಿನ ಹೆಸರು ಮತ್ತು ವಯಸ್ಕರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ."
            : "Please enter both a family group name and adult organizer name.";
          return;
        }
        if (!adultConfirm) {
          setupError.textContent = lang === "kn"
            ? "ಮುಂದುವರಿಸಲು ದಯವಿಟ್ಟು ವಯಸ್ಕರ ಸಮ್ಮತಿ ಪೆಟ್ಟಿಗೆಯನ್ನು ಟಿಕ್ ಮಾಡಿ."
            : "Please confirm you are an adult (18+) and consent to local storage.";
          return;
        }
        setupError.textContent = "";
        saveState(createInitialGroup(groupName, adultName));
        renderAll();
      });
    }

    if (deleteBtn) {
      deleteBtn.addEventListener("click", function () {
        clearState();
        renderAll();
      });
    }

    // Hide phone field when Child role is selected (Child Privacy Protection)
    if (memberRole && memberPhone) {
      memberRole.addEventListener("change", function () {
        const isChild = memberRole.value === "child";
        memberPhone.style.display = isChild ? "none" : "block";
        if (isChild) memberPhone.value = "";
      });
    }

    if (memberForm) {
      memberForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("fcMemberName").value.trim();
        const role = memberRole ? memberRole.value : "adult";
        const phone = role === "child" ? "" : (memberPhone ? memberPhone.value.trim() : "");
        const consent = document.getElementById("fcMemberConsent").checked;
        const lang = getLang();

        if (!name) {
          memberError.textContent = lang === "kn" ? "ದಯವಿಟ್ಟು ಸದಸ್ಯರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ." : "Please enter a member nickname.";
          return;
        }
        if (!consent) {
          memberError.textContent = lang === "kn"
            ? "ಸದಸ್ಯರನ್ನು ಸೇರಿಸಲು ಸಮ್ಮತಿ ಪೆಟ್ಟಿಗೆಯನ್ನು ಟಿಕ್ ಮಾಡಿ."
            : "Please tick the member consent checkbox first.";
          return;
        }
        memberError.textContent = "";

        const st = loadState();
        if (!st) return;
        st.members.push({
          id: "m_" + Date.now(),
          name: name,
          role: role,
          phone: phone,
          consentProgress: true,
          lessonsDone: 0,
          quizScore: "0/10"
        });
        saveState(st);
        memberForm.reset();
        if (memberPhone) memberPhone.style.display = "block";
        renderAll();
      });
    }

    if (tipForm) {
      tipForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const input = document.getElementById("fcTipInput");
        const text = input ? input.value.trim() : "";
        if (!text) return;
        const st = loadState();
        if (!st) return;
        st.tips = st.tips || [];
        st.tips.unshift({ author: st.adultOrganizer, text: text });
        saveState(st);
        input.value = "";
        renderAll();
      });
    }

    document.querySelectorAll("[data-fc-chk]").forEach(function (box) {
      box.addEventListener("change", function () {
        const idx = Number(box.getAttribute("data-fc-chk"));
        const st = loadState();
        if (!st) return;
        st.checklist = st.checklist || [false, false, false, false];
        st.checklist[idx] = box.checked;
        saveState(st);
        renderDashboardStats(st, getLang());
      });
    });

    renderAll();

    document.addEventListener("cyberSafety:langChange", renderAll);
  });
})();
