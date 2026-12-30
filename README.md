# CyberGuard India 2.0 — Cyber Safety & Digital Fraud Awareness Platform

**VTU Community Project (Course Code: 1BCP308)**

An interactive, bilingual (**English** & **ಕನ್ನಡ**) cyber safety education and fraud protection platform built for **college students, children, parents, and senior citizens** using HTML5, CSS3, Vanilla JavaScript, and a Vercel Serverless API (`/api/analyze-scam`).

## Project Folder Structure

```text
├── index.html                      # Home Page & Navigation Hub
├── pages/
│   ├── scams.html                  # Types of Online Scams (6 categories + filters)
│   ├── payment-safety.html         # Digital Payment Safety (UPI, Net Banking, FAQs)
│   ├── social-media.html           # Social Media Safety & Privacy Checklists
│   ├── safety-tips.html            # Cyber Safety Tips & Local Password Strength Tool
│   ├── quiz.html                   # 10-Question Bilingual Awareness Quiz
│   ├── report.html                 # Cybercrime Reporting Guide (1930 & cybercrime.gov.in)
│   ├── senior-mode.html            # Senior Citizen Protection Mode (Audio + 7 Lessons + Simulator + Family Shortcut)
│   ├── kids-zone.html              # Kids Cyber Safety Zone (Mascots + 7 Lessons + Spot the Scam + Quiz + Badges)
│   ├── scam-detector.html          # AI Scam Detector (Server API + Transparent Rule-Based Fallback)
│   ├── fraud-simulator.html        # Real-Life Cyber Fraud Simulator (10 Scenarios, Adults & Kids Levels)
│   ├── emergency-assistant.html    # Cyber Fraud Emergency Assistant (7 Incidents + Printable Checklist)
│   ├── family-circle.html          # Family Safety Circle (Consent-Based, Local-Only, Child-Safe)
│   └── impact-dashboard.html       # Cyber Safety Impact Dashboard (Charts, Badges, PNG Certificate, Report)
├── api/
│   └── analyze-scam.js             # Vercel Serverless Function (Gemini/OpenAI optional + rule-based fallback)
├── css/
│   └── styles.css                  # Shared responsive cybersecurity theme, Senior/Kids & Print styles
├── js/
│   ├── i18n.js                     # Live English & Kannada translation engine (localStorage persisted)
│   ├── main.js                     # Navigation, Larger Text (A+), filters, accordions, password demo
│   ├── quiz.js                     # Bilingual 10-question quiz engine
│   ├── voice-assistant.js          # Floating bilingual Voice Assistant (Web Speech API + text fallback)
│   ├── senior-mode.js              # Senior Citizen Protection Mode controller
│   ├── kids-zone.js                # Kids Cyber Safety Zone controller
│   ├── scam-engine.js              # Shared transparent rule-based scam detection & input sanitization
│   ├── scam-detector.js            # AI Scam Detector frontend controller
│   ├── fraud-simulator.js          # 10-scenario Real-Life Cyber Fraud Simulator
│   ├── emergency-assistant.js      # Incident-specific Emergency Assistant
│   ├── family-circle.js            # Consent-based Family Safety Circle
│   └── impact-dashboard.js         # Analytics charts, PNG certificate generator & anonymized report
├── tests/
│   ├── scam-detector.test.js       # Unit & API handler tests (13 tests)
│   └── integration.test.js         # Live HTTP & API round-trip tests
├── vercel.json                     # Vercel static + serverless deployment config
├── .env.example                    # Optional GEMINI_API_KEY / OPENAI_API_KEY template
└── README.md
```

## Running Tests & Local Server

```powershell
# Run automated unit, API, and HTTP integration tests
node tests/scam-detector.test.js
node tests/integration.test.js

# Serve locally
python -m http.server 8000
```
