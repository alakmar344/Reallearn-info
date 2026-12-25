# RealLearn — Info & Landing Page

> **The public landing page for RealLearn AI** (`https://www.reallearn.site`), the adaptive learning platform in the [esamz.me](https://esamz.me) portfolio.
> **Live:** [reallearn-info.vercel.app](https://reallearn-info.vercel.app)

---

## What this repository is — and isn't

**This repo contains the marketing/informational landing page only.** The active page served today is the standalone [`index.html`](index.html) (designed in the **Midnight · Cobalt · Acid** palette); an earlier React + Vite implementation (15 components under `src/components/`, **Blueprint Volt** styling) remains archived in `src/`.

The **full RealLearn learning platform** runs as a separate **private, proprietary codebase** (`alakmar344/Real-learn`). This README summarizes the current platform so visitors understand what the landing page points to; it does not claim the platform code lives in this repo.

---

## The RealLearn product (current state)

RealLearn turns any question into a structured, quiz-verified lesson — presented through its satirical **B#$%*! University** experience — with **zero ads, zero trackers, and zero paywalls**.

- **Two modes (and credentials)**:
  - **Fast Mode** — 1 direct round + 1 quiz (2 questions) → earns an **Official Diploma**
  - **Explain Mode** — 3 short parts (**Foundation → Mechanism → Real World**) + 3 quizzes (2 questions each) → earns a **Master's Degree**
- **Quiz-gated mastery + smart retry**: 100% score required to advance; missed questions are re-queued and reshuffled while correct answers stay banked (no quiz hints — wrong answers show the explanation directly)
- **Confidence Calibration**: before locking in every quiz answer, learners bet how sure they are (*Guessing* ~30%, *Fairly sure* ~70%, *Certain* ~95%), producing an on-device 0–100 know-what-you-know score (`100 × (1 − ECE)`), over/under-confidence bias, 20-answer trend, **Blind Spots**, and **Lucky Guesses** (first encounter only, capped at 600 records)
- **Hall of Fame & Hall of Shame** (`/progress`):
  - **Hall of Fame** — earned Master's Degrees and Official Diplomas grouped across 5 faculties (`Science`, `Arts`, `Tech & Math`, `Economics`, `General B#$%*!`), with framed certificates
  - **Hall of Shame** — unfinished lessons, confidently-wrong blunders, wrong quiz attempts, and broken streaks
  - **XP & 7 academic titles**: *Certified Clueless* → *Professional Yapper* → *Wikipedia Skimmer* → *Armchair Expert* → *Head of B#$%*!* → *Grandmaster of Nonsense* → *Chancellor of B#$%*!* (legacy badge grid & unlock popups were retired)
  - **Habits**: daily streaks with up to 2 streak freezes (replenished by consecutive goal days), daily goal rings (1, 3, 5, or 8 parts), and a 14-week activity heatmap
- **Instagram-ready Certificates**: live framed preview, editable recipient name or `@handle`, **Story 9:16** and **Post 4:5** formats, **Porcelain** (light) and **Sapphire** (dark) PNG export, honors stamp (`SUMMA CUM B#$%*!` / `MAGNA CUM GUESSING` / `PASSED BY PURE VIBES`), serial number, and copyable caption
- **63 global languages**, generated natively (never machine-translated), with RTL support for Urdu, Arabic, Hebrew, and Persian, across 3 difficulty levels (**Class 6–8**, **Class 9–10**, **College / Advanced**)
- **Live news grounding & honest sources**: Part 3 weaves in live news via Serper API labelled *"From today's news"*; model-written links are explicitly labelled *"Further reading (AI-suggested, check before you rely on it)"*
- **Browser voice**: voice input uses the browser's `SpeechRecognition` API, and read-aloud (`window.speechSynthesis` W3C Web Speech API) runs on-device — zero lesson text or audio transmitted to Microsoft or external voice providers
- **Public Knowledge Hub** (`/topics`): 10 subject pillars and 31 canonical concept deep-dives, open without login — plus live backend liveness check at `/status`
- **Admissions Desk gate**: signed-out visitors see a locked diploma preview on the home page and enroll via `/onboarding` (mandatory age check for 13+, parental acknowledgment for 13–17, legal consent, and Google OAuth via Clerk)
- **Privacy & zero tracking**: no ads, no analytics, and no tracking pixels (Google Analytics removed). Lesson history, preferences, and calibration data stay in browser storage (`localStorage` / IndexedDB). Backend caches lessons via LRU + Upstash Redis + MongoDB and keeps minimal account/consent metadata.
- **Cobalt Pulse Design System** (main app): two themes — **Light** (porcelain `#F4F7FC` / `#FFFFFF`, royal cobalt `#1D4ED8`, electric sky `#38BDF8`, teal `#0D9488`) and **Dark** (midnight navy `#0B1220` / `#15223B`, electric blue `#60A5FA`, electric sky `#38BDF8`, teal `#2DD4BF`). Zero pink, zero purple/violet, zero gold.

### Main platform stack (separate private repo)

- **Frontend**: Next.js 16 (App Router, Turbopack), React 19, TypeScript, custom CSS design system, Clerk Auth, Zustand 5
- **Backend**: Node.js 22/24, Fastify 5, SSE streaming, multi-provider AI engine (Groq LPU primary hedged with Mistral AI, NVIDIA NIM, and Cloudflare Workers AI), Serper API live news grounding, three-tier caching (in-memory LRU + Upstash Redis + MongoDB)

## The landing page (what's in this repo)

- **Active landing page**: standalone [`index.html`](index.html) styled in **Midnight · Cobalt · Acid** (kinetic variable typography, scroll-driven sticky slabs, horizontal card rail, interactive quiz-gate demo, SEO/AEO/GEO metadata & JSON-LD)
- **Archived React app (`src/`)**: 15 components under `src/components/` (`Hero`, `Demo`, `FeatureTour`, `HowItWorks`, `Method`, `ComparisonFAQ`, `Book3D`, `StickyScene3D`, `Ticker`, `Reveal`, …), kept up to date with current product facts
- **SEO + AI discovery assets (`public/`)**: `sitemap.xml`, `robots.txt`, `og-image.svg`, `favicon.svg`, `apple-touch-icon.svg`, `llms.txt`, `llms-full.txt`, `site.webmanifest`

## Development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # → dist/
```

Deployed on Vercel.

---

**Built by [Al-Aqmar Tinwala](https://esamz.me)**.
