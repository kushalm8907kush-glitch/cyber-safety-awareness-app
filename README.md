# Cyber Safety and Digital Fraud Awareness App

**VTU Community Project (Course Code: 1BCP308)**

An educational web application built with pure **HTML, CSS, and JavaScript** to help **college students** and **senior citizens** understand common online scams, protect digital payments, secure social media accounts, and know how to report cybercrime in India.

## Project Folder Structure

```text
├── index.html                  # Module 1: Home Page
├── pages/
│   ├── scams.html              # Module 2: Types of Online Scams
│   ├── payment-safety.html     # Module 3: Digital Payment Safety
│   ├── social-media.html       # Module 4: Social Media Safety
│   ├── safety-tips.html        # Module 5: Cyber Safety Tips
│   ├── quiz.html               # Module 6: Awareness Quiz
│   └── report.html             # Module 7: Cybercrime Reporting
├── css/
│   └── styles.css              # Shared cybersecurity theme, layout & accessibility styles
├── js/
│   ├── main.js                 # Navigation, Larger Text (A+) toggle, filters, accordions & local password demo
│   └── quiz.js                 # Interactive 10-question Awareness Quiz & scoring engine
└── README.md                   # Project documentation
```

## Implemented Modules

1. **Home Page (`index.html`)** — Landing page, project introduction, navigation to all modules, and key cyber safety messages.
2. **Types of Online Scams (`pages/scams.html`)** — Phishing attacks, OTP fraud, UPI fraud, fake phone calls, impersonation scams, and fake scholarship/internship messages with audience filters.
3. **Digital Payment Safety (`pages/payment-safety.html`)** — UPI safety, online banking precautions, safe transaction practices, Do's & Don'ts, and FAQ accordions.
4. **Social Media Safety (`pages/social-media.html`)** — Identifying fake profiles, protecting personal information, avoiding suspicious links, and platform privacy checklists.
5. **Cyber Safety Tips (`pages/safety-tips.html`)** — Strong password practices, never sharing OTPs or PINs, safe browsing, account security (2FA), and a local educational password strength demonstrator.
6. **Awareness Quiz (`pages/quiz.html`)** — 10 multiple-choice questions with interactive answer selection, score calculation, explanations, and a final result summary with answer review.
7. **Cybercrime Reporting (`pages/report.html`)** — Step-by-step reporting guide, evidence checklist, the **1930** cyber financial fraud helpline, and a direct link to [https://cybercrime.gov.in/](https://cybercrime.gov.in/).

## Running Locally

- Open `index.html` directly in any modern web browser, **or**
- Serve locally using Python:
  ```powershell
  python -m http.server 8000
  ```
  and visit `http://localhost:8000`.
