# QA Automation Portfolio: Playwright tests for my 3D portfolio site

[![Playwright Tests](https://github.com/moussasg/My3DPortfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/moussasg/My3DPortfolio/actions/workflows/playwright.yml)

**Moussa, Software Engineer** (Moussa Software) · 3 years in software (QA Automation · Frontend · SEO)
🌐 [Live site](https://moussasg.vercel.app/) · ✔ [Proofs (PDF)](https://drive.google.com/file/d/1eNst07bEEWhML7bP7p0_VqyDNj2nngit/view) · 📄 CV on request · 💼 [LinkedIn](https://www.linkedin.com/in/moussasouag) · 🐞 [Bug reports](docs/BUG_REPORTS.md)

This repository contains my portfolio website **and a Playwright test suite** (TypeScript) that checks it on desktop browsers and on iOS and Android phones. GitHub Actions runs the tests automatically.

**Testing found 16 real bugs in this site, and all of them are fixed.** Each one is written up in [docs/BUG_REPORTS.md](docs/BUG_REPORTS.md) with steps to reproduce, expected vs actual result, root cause and fix.

## 🧪 Automated Tests

### What is tested

| Test file | What it checks |
|---|---|
| `e2e/home.spec.ts` | Page title, my name and role, every section is on the page, "Download CV" link |
| `e2e/navigation.spec.ts` | Navbar links scroll to their sections (desktop), hamburger menu works (phones) |
| `e2e/contact.spec.ts` | Contact opens WhatsApp and email with the message already written: a CV request for the picked role by default, another text per topic |
| `e2e/responsive.spec.ts` | No sideways scrolling, name and "Download CV" visible on the first screen |
| `e2e/accessibility.spec.ts` | WCAG 2.1 AA scan with axe-core |
| `api/api.spec.ts` | HTTP checks without a browser: home page, CV PDF, 3D model files |

### Where it runs

| Desktop browsers | iOS phones (WebKit) | Android phones (Chromium) |
|---|---|---|
| Chromium, Microsoft Edge, Firefox, WebKit (Safari engine) | iPhone SE (small), iPhone 14 (medium), iPhone 15 Pro Max (large) | Galaxy S24 (small), Pixel 7 (medium), Pixel 9 Pro XL (large) |

The devices are listed in `playwright.config.ts`. Each one is a Playwright "project", so every test runs on every device.

### How it is built

- **Page Object Model:** all locators are in `tests/pages/PortfolioPage.ts`, so the tests read like plain steps.
- **Custom fixture** (`tests/fixtures.ts`): gives each test a ready `portfolio` page object, blocks analytics (test runs never count as visits) and blocks the heavy 3D files (faster tests).
- **User-facing locators:** `getByRole`, `getByLabel` and `getByText`, the way a visitor finds things.
- **Network blocking:** `page.route()` blocks analytics and the heavy 3D files, so tests are fast and never count as real visits.
- **CI:** `.github/workflows/playwright.yml` runs the whole suite on every pull request and push to `main`, and keeps the HTML report.

### Run the tests

```bash
npm install
npx playwright install          # first time only: downloads the browsers

npm test                        # everything: all browsers and phones + API
npm run test:ui                 # Playwright UI mode: watch and debug tests step by step
npm run test:headed             # see the browsers while the tests run
npm run test:chromium           # one browser only (fastest)
npm run test:desktop            # Chromium, Edge, Firefox, WebKit
npm run test:mobile             # the 6 phones
npm run test:api                # HTTP checks only
npm run test:report             # open the last HTML report
```

### Test project structure

```text
tests/
├── fixtures.ts               # custom `test`: page object + blocked analytics and 3D files
├── pages/
│   └── PortfolioPage.ts      # Page Object Model
├── e2e/                      # browser tests (desktop and phones)
└── api/                      # HTTP tests (no browser)
```

## 📌 About the Project

This project is a personal 3D portfolio designed to present my professional experience and projects through an interactive and modern web experience.

The portfolio combines 3D elements, animations, responsive layouts, and modern front-end technologies to create an engaging experience for visitors and recruiters.

## ✨ Key Features

- **Interactive 3D Experience:** Immersive 3D elements and visual interactions.
- **Responsive Design:** Layout adapted to desktop, tablet, and mobile screens.
- **Smooth Animations:** Animated transitions and interactive UI elements.
- **Project Showcase:** Presentation of selected professional and personal projects.
- **Professional Background:** Overview of experience, skills, and technical expertise.
- **Contact Section:** A dedicated section for professional inquiries.
- **Modern UI:** Clean design with interactive components.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | UI development |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| Three.js | 3D graphics |
| React Three Fiber | 3D rendering in React |
| Spline | Interactive 3D elements |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| `wa.me` and `mailto:` links | Contact opens WhatsApp or the visitor's email app with the message already written (no email service needed) |
| Vercel | Deployment |

## 📂 Project Structure

```text
My3DPortfolio/
│
├── public/              # Static assets
│
├── src/
│   ├── assets/          # Images and visual assets
│   ├── components/      # Reusable UI components
│   ├── constants/       # Static data and configuration
│   ├── hoc/             # Higher-order components
│   ├── utils/           # Utility functions
│   ├── styles/          # Styling
│   └── App.tsx          # Main application
│
├── index.html
├── package.json
├── tailwind.config.cjs
├── tsconfig.json
└── vite.config.js
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/moussasg/My3DPortfolio.git
```

### 2. Navigate to the project directory

```bash
cd My3DPortfolio
```

### 3. Install dependencies

```bash
npm install
```

The Contact section needs no email service, key or `.env` file: the visitor picks a topic, then WhatsApp or their own email app opens with the message ready to send.

### 4. Start the development server

```bash
npm run dev
```

The application will be available at the local URL displayed in your terminal (usually `http://localhost:5173`).

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production application |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run ts:check` | Check TypeScript types |

## 🚀 Deployment

The portfolio is deployed using **Vercel**.

Live website: https://moussasg.vercel.app/

## 👨‍💻 About Me

I'm Moussa, a **Software Engineer** (QA automation, frontend, SEO) looking for my next role (remote worldwide & on-site: UAE, GCC). I have:

- **1.5+ years of hands-on QA** on a media platform with 6 billion views in its first year: 5,000+ verified defects across web, mobile and TV
- **Test automation** with Playwright and TypeScript: Page Object Model, API tests, multi-browser runs and GitHub Actions CI/CD
- **Front-end development** experience (React, Next.js), which helps me write stable locators and understand what I test

## 📫 Connect With Me

- **Portfolio:** https://moussasg.vercel.app/
- **CVs:** [Software Engineer](https://moussasg.vercel.app/Software_Engineer_CV.pdf) · [QA Automation](https://moussasg.vercel.app/QA_Automation_CV.pdf) · [Frontend](https://moussasg.vercel.app/Frontend_Developer_CV.pdf) · [SEO](https://moussasg.vercel.app/SEO_Specialist_CV.pdf)
- **GitHub:** https://github.com/moussasg
- **LinkedIn:** https://www.linkedin.com/in/moussasouag

---

<p align="center">
  ⭐ If you find this project interesting, feel free to explore the repository!
</p>
