# Kuch Toh Hai

A calm, private space to release what's weighing on your mind — no advice, no feed, no judgment.

## Tech stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4

## Getting started

### Prerequisites

- Node.js 18.18+
- npm

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

## Deploy to Vercel

This app is a standard Next.js project with static pages. No environment variables are required (data stays in the browser via `localStorage`).

### Option A — Import from GitHub (recommended)

1. Push `main` to [github.com/Jay-Lokhande/burden](https://github.com/Jay-Lokhande/burden) if it is not already there.
2. Open [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
3. Import the **burden** repository.
4. Keep the defaults:
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Install Command:** `npm install`
   - **Root Directory:** `.` (repo root)
5. Click **Deploy**.

Vercel assigns an `*.vercel.app` URL. Voice input works on the deployed HTTPS URL (Chrome or Edge recommended).

### Option B — Vercel CLI

```bash
npx vercel login
npx vercel          # preview deployment
npx vercel --prod   # production
```

Run these from the project root after dependencies are installed.

## Project structure

```
src/
├── app/
│   ├── globals.css          # Theme tokens, animations
│   ├── layout.tsx             # Root layout & fonts
│   ├── page.tsx               # Homepage
│   └── my-space/
│       └── page.tsx           # Private archive
├── components/my-space/
│   ├── MySpaceContent.tsx
│   ├── VentCard.tsx
│   ├── VentSearch.tsx
│   ├── VentFilters.tsx
│   ├── EditVentModal.tsx
│   └── EmptyState.tsx
├── components/
│   ├── home/
│   │   ├── VoiceInput.tsx
│   │   ├── VoiceListeningModal.tsx
│   │   ├── VoiceWaveform.tsx
│   │   ├── Hero.tsx
│   │   ├── VentBox.tsx
│   │   ├── VentExperience.tsx
│   │   ├── ActionButton.tsx
│   │   ├── ActionButtons.tsx
│   │   ├── SupportiveText.tsx
│   │   └── HowItWorks.tsx
│   └── layout/
│       ├── Logo.tsx
│       ├── Navbar.tsx
│       └── Footer.tsx
├── hooks/
│   ├── useToast.ts
│   ├── useVentExperience.ts
│   └── useSpeechRecognition.ts
├── lib/
│   ├── speech-utils.ts
│   ├── constants.ts
│   ├── storage.ts           # localStorage CRUD
│   ├── vent-actions.ts      # Save private / save for later
│   └── vent-validation.ts
└── types/
    └── vent.ts
```

## My Space

`/my-space` lists saved vents from localStorage with search, filters (All / Private / Saved for later), edit, delete, and mark resolved.

## Local storage

Vents are saved in `localStorage` under the key `kuch_vents`. Each entry has:

- `id`, `text`, `createdAt`, `actionType` (`"private"` | `"saved"`), optional `mood`

**Keep Private** → `actionType: "private"`  
**Save for Later** → `actionType: "saved"`

Utilities live in `src/lib/storage.ts`: `saveVent`, `getVents`, `deleteVent`, `updateVent`.

## Conversation rooms

Persistent private rooms per person (`kuch_rooms` in localStorage):

- **Homepage** — Pick an existing room or create a new one (“To: Boss”, “To: Dad”, …)
- **Inside a room** — Journal of your past thoughts (oldest first) + composer with dynamic prompts
- **My Space** — Thoughts grouped by room
- Each saved vent stores `roomId`, `personType`, `personName`, `inputMethod`

Legacy vents without a room are migrated automatically on first load.

## Voice venting

- Microphone button (bottom-right of textarea) opens a listening modal
- Browser **Web Speech API** only — no recordings saved, speech → text only
- Languages: English (India) default, English, Hindi, Hinglish (`kuch_speech_lang`)
- Works best in Chrome / Edge; Safari support varies

## Release room

Symbolic private space at `/release-room` — abstract only, never realistic violence or harm:

- **Moods:** Sad, Frustrated, Angry, Numb — each adjusts release intensity
- Choose abstract **male / female / neutral** silhouette and name it (Boss, Dad, Priya, Myself…)
- **Stress release meter** drops as you release; **90 second** session cap
- **Angry mode:** harder word slings, rage scribble, stronger symbolic taps, more bubbles — still abstract
- All modes: words on screen, throwable notes, bubble bursts, gentle silhouette taps
- Session ends in calm state: *“That’s enough for today.”*

## Unsent letters

Inside each conversation room:

- **Turn into Letter** — formats your own words as a private letter (`Dear …`, body, `— Unsaid`). No AI.
- **Journal entries** — compact **Letter** button on each past thought
- **Actions** — Save privately (`kuch_letters`), burn letter, export via print-to-PDF, copy text

## Private mode

Instantly hide sensitive content if someone is nearby:

- **Navbar** — Toggle **Private Mode** (or press **Esc** anywhere)
- **Quick exit** — Opens Google in a new tab (decoy screen)
- **When on** — Vent text, room names, moods, insights, and voice live preview are blurred or hidden
- **Preference** — Stored in `kuch_privacy_mode` (localStorage)

## Retention features

- **Daily check-in** — 1–5 scale on homepage, stored in `kuch_checkins`, 7-day trend in My Space
- **Patterns** — simple stats from saved vents (weekly count, time of day, keyword themes) — no AI
- **Onboarding** — first-visit modal (`kuch_onboarding_seen`)
- **Page transitions** — subtle fade between routes

## Burn It

Clicking **Burn It** runs a calm dissolve animation with subtle ember particles, then shows “It's gone.” Sound is **off by default**. To enable in the browser console:

```js
localStorage.setItem('kuch_burn_sound', 'true')
```

Respects `prefers-reduced-motion` (simple fade, no particles).

## Design principles

- Dark mode by default
- No AI, advice, social features, or bright accents
- Subtle animations with `prefers-reduced-motion` support
- Private-first emotional UX
