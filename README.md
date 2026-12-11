# ZTF Awards — Your Suggestions (Votre Voix Compte)

Official event feedback and Q&A web application for the **ZTF Awards (Prix d'Excellence Zacharias Tanee Fomum)**.  
Participants scan a QR code during the event to ask questions, propose suggestions, or share general feedback directly with the organizing committee via a prefilled WhatsApp message.

---

## Key Features

- **Bilingual (French & English)**:
  - Automatically detects the user's browser default language (`fr` or `en`) on first visit.
  - Supports manual switching anytime via the `FR | EN` toggle in the header or the link in the footer, as well as `?lang=fr` / `?lang=en` query parameters.
  - Dynamically updates the page title, form labels, validation errors, confirmation instructions, and the generated WhatsApp message template.
- **Official Brand Identity**:
  - Displays the official ZTF Awards logo (`/assets/aistudio/logo_ZTF_Award_52de66d6.jpeg`) in its original proportions with a high-contrast black, gold, and warm alabaster palette.
- **Structured Feedback Form**:
  - Selectable category cards: **Question**, **Suggestion**, and **General Feedback / Avis général**.
  - Optional full name field (defaults to `Anonymous` / `Anonyme` when left blank).
  - Required message field with client-side validation (blocks empty/whitespace-only submissions) and a live `0 / 1500` character counter.
- **Safe WhatsApp Handoff (`+237 670 973 535`)**:
  - Builds a formatted message preserving accents, special characters, and line breaks via `encodeURIComponent()`.
  - Explains clearly before and during redirection that WhatsApp will open prefilled and that the participant must press **Send** inside WhatsApp.
  - Zero backend, zero database, and zero authentication required.
- **Mobile-First Responsive Design**:
  - Optimized for smartphone QR-code scanning (`390px` viewports and up) as well as tablets and desktops, with accessible labels, focus states, and touch-friendly targets.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons**: `lucide-react`
- **Tests**: Node.js built-in test runner (`node:test`) via `tsx`

> **Why React + Vite instead of Next.js?**  
> This application is a pure client-side static single-page app with no server-side rendering, API routes, or database requirements, and was configured on the Vite + React TypeScript stack for ultra-fast builds and instant static hosting on Vercel.

---

## Project Structure

```text
├── index.html                        # Entry HTML, SEO metadata, Google Fonts, SVG favicon
├── package.json                      # Dependencies & scripts
├── vercel.json                       # Vercel static Vite deployment configuration
├── vite.config.ts                    # Vite + Tailwind v4 configuration
├── public/
│   └── assets/aistudio/
│       └── logo_ZTF_Award_52de66d6.jpeg  # Official ZTF Awards logo
└── src/
    ├── App.tsx                       # Root component & bilingual state initialization
    ├── index.css                     # Tailwind CSS v4 & custom theme tokens
    ├── main.tsx                      # React entry point
    ├── components/
    │   ├── ZtfLogo.tsx               # Official logo presentation & fallback
    │   ├── HeroSection.tsx           # Top FR/EN switcher, logo, headline & CTA
    │   ├── FeedbackFormSection.tsx   # Category cards, validation, WhatsApp handoff UI
    │   └── Footer.tsx                # Minimalist footer with quick links & WhatsApp access
    └── utils/
        ├── feedback.ts               # Pure validation, template formatting & URL encoding
        ├── feedback.test.ts          # Unit tests for feedback logic
        ├── i18n.ts                   # French/English translations & browser lang detection
        └── i18n.test.ts              # Unit tests for language detection
```

---

## Local Development

### Prerequisites

- **Node.js** `>= 20.19.0` (or `>= 22.12.0` recommended)
- **npm** `>= 10`

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### 3. Run unit tests & type checks

```bash
npx tsx --test src/utils/feedback.test.ts src/utils/i18n.test.ts
npm run lint
```

### 4. Build for production

```bash
npm run build
```

The production-ready static bundle is output to `dist/`.

---

## Deploying to Vercel

This repository includes `vercel.json` preconfigured for Vite:

- **Framework Preset**: `Vite`
- **Install Command**: `npm install`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

### Troubleshooting `ERESOLVE` on `esbuild`

If deploying an earlier commit failed on Vercel with `ERESOLVE could not resolve peerOptional esbuild@"^0.27.0 || ^0.28.0" from vite@8.3.0`, ensure `devDependencies.esbuild` in `package.json` is set to `"^0.28.0"` (already fixed in the current `package.json`).
