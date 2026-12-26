/**
 * Cyber Safety & Digital Fraud Awareness App - VTU Community Project (1BCP308)
 * Shared UI interactions: mobile navigation, large-text accessibility toggle,
 * scam category filters, accordions, and local educational password strength demo.
 */

(function () {
  "use strict";

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navList = document.getElementById("navList");

  if (navToggle && navList) {
    navToggle.addEventListener("click", function () {
      const isOpen = navList.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navList.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navList.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navList.classList.contains("open")) {
        navList.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  // 2. Senior-Friendly Large Text Toggle (persisted locally)
  const textSizeBtn = document.getElementById("textSizeBtn");
  const STORAGE_KEY = "cyberSafetyLargeText";

  function applyTextSize(enabled) {
    document.documentElement.classList.toggle("large-text", enabled);
    if (textSizeBtn) {
      textSizeBtn.setAttribute("aria-pressed", String(enabled));
      textSizeBtn.textContent = enabled ? "Standard Text (A)" : "Larger Text (A+)";
    }
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY) === "true";
    applyTextSize(saved);

    if (textSizeBtn) {
      textSizeBtn.addEventListener("click", function () {
        const next = !document.documentElement.classList.contains("large-text");
        localStorage.setItem(STORAGE_KEY, String(next));
        applyTextSize(next);
      });
    }
  } catch (e) {
    // Fallback if localStorage is restricted
    if (textSizeBtn) {
      textSizeBtn.addEventListener("click", function () {
        const next = !document.documentElement.classList.contains("large-text");
        applyTextSize(next);
      });
    }
  }

  // 3. Scam Type Filter Buttons (Types of Online Scams page)
  const filterButtons = document.querySelectorAll("[data-filter]");
  const filterCards = document.querySelectorAll("[data-category]");

  if (filterButtons.length > 0 && filterCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const selected = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        filterCards.forEach(function (card) {
          const categories = (card.getAttribute("data-category") || "").split(" ");
          const visible = selected === "all" || categories.includes(selected);
          card.style.display = visible ? "" : "none";
        });
      });
    });
  }

  // 4. Accessible Accordions
  const accordionTriggers = document.querySelectorAll(".accordion-trigger");
  accordionTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;

      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) {
        panel.classList.toggle("open", !expanded);
      }
    });
  });

  // 5. Local Educational Password Strength Checker (runs 100% in browser)
  const pwdInput = document.getElementById("demoPasswordInput");
  const pwdBar = document.getElementById("pwdStrengthBar");
  const pwdLabel = document.getElementById("pwdStrengthLabel");
  const pwdToggle = document.getElementById("togglePwdVisibility");

  if (pwdToggle && pwdInput) {
    pwdToggle.addEventListener("click", function () {
      const isHidden = pwdInput.type === "password";
      pwdInput.type = isHidden ? "text" : "password";
      pwdToggle.textContent = isHidden ? "Hide" : "Show";
    });
  }

  if (pwdInput && pwdBar && pwdLabel) {
    pwdInput.addEventListener("input", function () {
      const val = pwdInput.value;
      if (!val) {
        pwdBar.style.width = "0%";
        pwdBar.style.backgroundColor = "#e2e8f0";
        pwdLabel.textContent = "Type a sample password above to see how length and variety improve strength.";
        return;
      }

      let score = 0;
      if (val.length >= 8) score += 1;
      if (val.length >= 12) score += 1;
      if (/[a-z]/.test(val) && /[A-Z]/.test(val)) score += 1;
      if (/\d/.test(val)) score += 1;
      if (/[^A-Za-z0-9]/.test(val)) score += 1;

      const levels = [
        { width: "20%", color: "#ef4444", text: "Very Weak — Too short or predictable. Avoid names, birth years, or '123456'." },
        { width: "40%", color: "#f97316", text: "Weak — Add more characters and mix uppercase, numbers, and symbols." },
        { width: "65%", color: "#eab308", text: "Moderate — Better! Try reaching 12+ characters with a memorable passphrase." },
        { width: "85%", color: "#3b82f6", text: "Strong — Good mix of length and character types." },
        { width: "100%", color: "#10b981", text: "Very Strong — Great length and variety! Remember to never reuse it across sites." }
      ];

      const idx = Math.max(0, Math.min(levels.length - 1, score - 1));
      pwdBar.style.width = levels[idx].width;
      pwdBar.style.backgroundColor = levels[idx].color;
      pwdLabel.textContent = levels[idx].text;
    });
  }
})();
