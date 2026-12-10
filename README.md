# FINDLY — Smart Lost & Found Assistant

FINDLY is an AI-assisted Lost & Found web application that connects people who lost belongings with finders using multi-signal matching across item descriptions, category signals, location proximity, timestamps, and local visual color heuristics—paired with private ownership verification.

---

## Key Features

- **Landing Page & Live Match Preview:** Hero showcase (`"Lost Something? Let AI Find It."`), Report Lost / Report Found CTAs, live top-match snapshot connected to active registry data, 4-step workflow, and 4-agent architecture overview.
- **Zero-Config Demo & Auth Modes:** Sign up, login, one-click Demo User (`Alex Rivera`), one-click Demo Admin, Guest Explorer mode, and Reset Demo Data.
- **Lost & Found Intake Forms:** Full item reporting with category, date/time, location suggestions, distinguishing features, private ownership verification question/answer, Quick-Fill Demo Sample button, and image upload with client-side canvas compression & preview.
- **Browse Registry:** Search across titles/descriptions/features, filter by Lost/Found/All tabs, category, and location, and inspect item details without exposing private answers.
- **Transparent AI Matching Engine (0–100):** Scores lost ↔ found pairs across:
  - Text & distinguishing feature similarity (`38%`)
  - Location proximity (`22%`)
  - Category match (`18%`)
  - Timestamp alignment (`12%`)
  - Visual cues (`10%`, clearly labeled **Demo AI Mode** using local Canvas color heuristics when no external Vision API is configured)
- **Private Ownership Verification:** Claimants answer undisclosed identifying questions; expected private answers are never exposed to ordinary users or claimants and are only accessible inside Admin Demo mode.
- **Four-Agent AI Workflow Panel:** Interactive status cards and live event log for:
  1. **Report Analysis Agent**
  2. **Matching Agent**
  3. **Ownership Verification Agent**
  4. **Notification Agent**
- **Notifications & Admin Console:** Filterable alerts with mark-read controls and deep links; Admin Console for reviewing verifications, updating report statuses, confirming/dismissing matches, managing users, and tracking recovered items.

---

## Tech Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS 3, Lucide Icons
- **State & Demo Persistence:** React Context + `localStorage` (`findly_smart_lost_found_v1`)
- **Matching & Visual Heuristics:** Client-side NLP tokenizer/synonym mapper + HTML5 Canvas image compression and dominant color extractor

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build production bundle
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Optional Environment Variables

FINDLY works out-of-the-box with zero API keys in **Demo AI Mode**. If integrating external services in the future, Vite reads:

- `VITE_VISION_API_KEY` — Optional flag/key for external Vision API integration
- `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY` — Optional Supabase configuration
- `VITE_FIREBASE_API_KEY` — Optional Firebase configuration

> **Security Note:** Never store private server secrets in `VITE_*` variables because Vite bundles them into client-side JavaScript.

---

## Demo Limitations

- **Local Browser Storage Only:** Without a configured backend, reports, accounts, verification claims, and notifications are persisted in browser `localStorage` (`findly_smart_lost_found_v1`). Data is local to the current browser and is not shared across devices or multiple real users.
- **Demo AI Simulation:** When `VITE_VISION_API_KEY` is unset, FINDLY runs a transparent rule-based NLP/metadata heuristic and local canvas color extractor rather than cloud computer-vision recognition.
- **Demo Authentication:** Password inputs are validated client-side for demonstration and are not stored or backed by a production identity provider.

---

## Deployment (Vercel)

A pre-configured `vercel.json` is included with SPA fallback rewrites and security headers.

1. Push the `findly` directory to a Git repository (or deploy directly with Vercel CLI).
2. Import the project in Vercel:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Deploy. All routes resolve cleanly via `vercel.json`.
