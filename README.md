<a id="top"></a>

<h1 align="center">Afterglow</h1>

<p align="center">
  <b>After the birth. After the loss. There's still light.</b>
</p>

<h3 align="center">
  🌐 <a href="https://yuumii05.github.io/afterglow/">Open Afterglow: yuumii05.github.io/afterglow</a>
</h3>

<p align="center"><i>Works in any browser, on a computer or a phone. Nothing to install.</i></p>

<p align="center">
  <b>Daily Mood • Weekly EPDS Check-in • Talk it Through • Say it for Me • Supportive Cards • Memory Space • Get Help</b>
</p>

<p align="center">
  <i>A gentle, private well-being companion for women in the months after childbirth or pregnancy loss.
  It helps them notice how they feel, put a name to it, and reach real people and professionals.
  Everything stays on the device: no account, no server, nothing sent anywhere.</i>
</p>

<p align="center">
  <img src="docs/screenshots/welcome-desktop.jpg" alt="Afterglow welcome page: a glowing globe at the centre and a menu on the left" width="820" />
</p>

<br>

<div align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white" />
</div>

<br>

<div align="center">
  <img src="https://img.shields.io/badge/Data-On--device%20only-blueviolet?style=flat-square" />
  <img src="https://img.shields.io/badge/Offline-Works%20after%20first%20visit-green?style=flat-square" />
  <img src="https://img.shields.io/badge/Screening-EPDS%20(Cox%20et%20al.%201987)-orange?style=flat-square" />
  <img src="https://img.shields.io/badge/Guide-Scripted%2C%20no%20AI-informational?style=flat-square" />
  <img src="https://img.shields.io/badge/Tests-Vitest-yellow?style=flat-square" />
</div>

<br><br>

<p align="center">
  <a href="#about">About</a> •
  <a href="#features">Features</a> •
  <a href="#screens">Screenshots</a> •
  <a href="#archi">Architecture</a> •
  <a href="#install">Installation</a> •
  <a href="#mobile">Mobile version</a> •
  <a href="#workflow">User guide</a> •
  <a href="#structure">Project structure</a> •
  <a href="#privacy">Privacy &amp; safety</a> •
  <a href="#limits">Limitations</a> •
  <a href="#conclusion">Conclusion</a> •
  <a href="#contacts">Contact</a>
</p>

<br>

> [!IMPORTANT]
> **Afterglow is not a doctor and not a medical device.** It cannot diagnose, treat or keep anyone safe.
> Before real use, a professional must review the following, which are still to come:
> - **Supportive cards** (`src/data/cards.json`) and the **scripted guide** (`src/data/guide.json`). They are written in plain language from NHS information but have not been clinically reviewed.
> - **Official EPDS wording** (`src/data/epds.json`). The team still has to supply it. Until then the app shows clearly marked placeholders.
> - **Verified help contacts** (`src/data/help.json`). The team still has to supply them. The app never shows a contact that isn't marked `"verified": true`.

---

<div id="about"></div>

> ### About

#### Welcome to Afterglow.

The months after a birth, or after a pregnancy loss, can be some of the hardest of a woman's life. Many women don't recognise what they are feeling, don't have the words for it, or don't know who to turn to. Afterglow is built around three steps:

1. **Notice.** A one-tap daily mood and a short weekly check-in help her see how she has really been.
2. **Name.** A gentle guide, supportive cards and a clear check-in result help her put a name to it, without ever being given a diagnosis.
3. **Connect.** Ready-made messages help her tell someone close to her, and a help page shows who she can reach, from her midwife or doctor to emergency services.

Afterglow has **two journeys of equal importance**:

| Journey | For | Look and feel |
|---|---|---|
| **Birth** | Women who recently gave birth | Warm blush tones |
| **Loss** | Women who experienced miscarriage or pregnancy loss | Pearl into lavender, botanical symbols. **No baby images, no countdowns, no congratulations.** |

---

<div id="features"></div>

> ### Features

| Feature | What it does |
|---|---|
| **Welcome** | The spinning globe alone at the centre, with everything else in a menu on the left (a slide-in menu on phones): *Begin your journey*, *How Afterglow works* (3 slides) and *Explore the experience* (demo mode). |
| **Onboarding** | Choose a journey and its date, then privacy setup (optional PIN and discreet mode). No account and no real name. |
| **Home** | Greeting, one-tap **daily mood** (5 levels and optional tags, one entry per day, editable), weekly check-in status, **card of the day**, a mood preview chart, and shortcuts to *Talk it through* and *Find support*. |
| **Weekly check-in (EPDS)** | The 10-item Edinburgh Postnatal Depression Scale, one question per screen. Answers are kept, and an unfinished check-in can be resumed later. Reverse-scored items are scored correctly. |
| **Safety screen** | Shown **first, every time** item 10 (thoughts of self-harm) scores 1 or more. Calm plum background, no animation, buttons to call verified emergency or crisis numbers, ask someone she trusts to be with her, and read ways to stay safe. |
| **Results** | Three levels: low (0–9), elevated (10–12) and high (13–30), each with gentle wording, a suggested next check-in (3 days for elevated, 7 otherwise) and next steps. Never a diagnosis. |
| **Talk it through** | A **scripted guide**: she picks how she feels (sad, anxious, exhausted, alone, angry, numb, okay) and gets short, gentle replies worded for her journey. It then offers a next step: write it down, find the words, read a card, see who can help, or take the check-in. The anxious path includes a short breathing exercise. "Thoughts of hurting myself" goes straight to the Safety screen. |
| **Say it for me** | Ready-made messages (6 per journey) for a partner, family member, friend or someone she trusts. She can edit them, then copy or share them by SMS, WhatsApp or the phone's share menu. Nothing is sent automatically. |
| **Supportive cards** | 15 cards (5 birth, 5 loss, 5 shared), each with a source link. Search across titles and text, filters (All, Birth, Loss, Emotional, Professional, Saved) and favourites. |
| **Memory space** | Private journal with writing prompts. On the loss journey, a **remembrance space** (name, date, a few words, a symbol: leaf, star, light or flower) with an optional yearly in-app reminder. |
| **My journey** | Mood and check-in charts from her real stored data, with time filters (7 days, 30 days, 3 months, all time) and a **printable summary** she can choose to show a professional. |
| **Get help** | Reachable from every screen. Shows only verified contacts: emergency, crisis line, midwife, doctor, psychologist, loss support. |
| **Settings** | Night mode (light, night or follow system), discreet mode, PIN, in-app reminders, sources, and *Delete all personal data*. |
| **Demo mode** | Two fictional profiles, **Sarah** (birth, 6 weeks) and **Lina** (loss, 3 weeks). A banner on every screen lets you switch profile, try the Safety screen or exit. The demo data never mixes with real data. |
| **Installable & offline** | A Progressive Web App: add it to the home screen, and after the first visit everything works with no connection. |
| **Signature 3D globe** | React Three Fiber scene, loaded only when needed, with a CSS version when WebGL isn't available. It respects the system's reduced-motion setting. |

---

<div id="screens"></div>

> ### Screenshots

*Every screenshot uses the fictional demo profiles. None of it is real data.*

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/home-desktop.jpg" alt="Home page on the birth journey" /><br><sub><b>Home</b> (birth journey)</sub></td>
    <td align="center"><img src="docs/screenshots/home-loss-desktop.jpg" alt="Home page on the loss journey" /><br><sub><b>Home</b> (loss journey)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/talk-desktop.jpg" alt="Talk it through guide" /><br><sub><b>Talk it through</b>: the scripted guide</sub></td>
    <td align="center"><img src="docs/screenshots/result-desktop.jpg" alt="Check-in result" /><br><sub><b>Check-in result</b> (high band)</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/journey-desktop.jpg" alt="My journey chart" /><br><sub><b>My journey</b>: mood history</sub></td>
    <td align="center"><img src="docs/screenshots/memory-loss-desktop.jpg" alt="Remembrance space" /><br><sub><b>Memory space</b>: remembrance</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/sayit-desktop.jpg" alt="Say it for me" /><br><sub><b>Say it for me</b></sub></td>
    <td align="center"><img src="docs/screenshots/safety-desktop.jpg" alt="Safety screen" /><br><sub><b>Safety screen</b></sub></td>
  </tr>
</table>

**Mobile version**

<p align="center">
  <img src="docs/screenshots/welcome-mobile.jpg" alt="Welcome on a phone" width="190" />
  <img src="docs/screenshots/menu-mobile.jpg" alt="Slide-in menu on a phone" width="190" />
  <img src="docs/screenshots/home-mobile.jpg" alt="Home on a phone" width="190" />
  <img src="docs/screenshots/talk-mobile.jpg" alt="Talk it through on a phone" width="190" />
</p>

---

<div id="archi"></div>

> ### Architecture and technical design

Afterglow is a **front-end-only** application. There is no backend, no database server and no API: everything runs in the browser and is stored on the device. This is a deliberate privacy choice.

```
┌──────────────────────────────────────────────────────────────────────────┐
│                       Browser (phone or computer)                        │
│                                                                          │
│   ┌──────────────┐    ┌──────────────────┐    ┌───────────────────────┐  │
│   │    Pages     │───►│     Services     │───►│  storage.ts           │  │
│   │  (React +    │    │ scoring, records │    │  localStorage         │  │
│   │   Router)    │    │ demo, pin, share │    │  "afterglow:"   real  │  │
│   └──────┬───────┘    └────────┬─────────┘    │  "afterglow-demo:"    │  │
│          │                     │              └───────────────────────┘  │
│          ▼                     ▼                                         │
│   ┌──────────────┐    ┌──────────────────┐    ┌───────────────────────┐  │
│   │  src/data/   │    │   Web Crypto     │    │  Service worker       │  │
│   │  all wording │    │  PBKDF2 PIN hash │    │  (offline cache)      │  │
│   │  as JSON     │    └──────────────────┘    └───────────────────────┘  │
│   └──────────────┘                                                       │
└──────────────────────────────────────────────────────────────────────────┘
              No account · No server · Nothing sent anywhere
```

**Key design decisions**
* **All content in JSON.** Questions, cards, messages, guide script, help contacts, prompts and every piece of interface text live in `src/data/`, never in components. The team can review or translate the content without touching code.
* **One storage layer.** Every read and write goes through `services/storage.ts`, so `localStorage` can later be swapped for IndexedDB in one place. Real and demo data use separate prefixes and never mix.
* **Safety first in the code.** The check-in checks item 10 separately from the total, and a high total can never hide it. The Safety screen is bundled into the main file instead of loading on demand, so it opens instantly even on a slow connection.
* **Light first load.** Each screen loads the first time it's opened. This cut the main download from 854 KB to 352 KB. The 3D globe and the charts load only where they're used.
* **One codebase, two apps.** The phone-only version shares every screen with this project. A single switch (`VITE_MOBILE_ONLY`) makes it use the phone layout everywhere (see [Mobile version](#mobile)).

**EPDS scoring** (`src/services/scoring.ts`, tested in `tests/scoring.test.ts`)

| Item(s) | Scoring | Notes |
|---|---|---|
| 1, 2, 4 | Direct: option index 0–3 → 0–3 | |
| 3, 5–10 | Reverse: option index 0–3 → 3–0 | |
| Total | Sum of the 10 items (0–30) | **Low** 0–9 · **Elevated** 10–12 · **High** 13–30 |
| Item 10 | Score ≥ 1 sets the safety flag | Checked on its own, whatever the total |

**What is stored on the device**

| Key (after the `afterglow:` prefix) | Contents |
|---|---|
| `profile` | Journey (birth or loss), its date, onboarding status, discreet mode |
| `settings` | Theme mode, reminder preferences |
| `moods` | One entry per day: level 1–5, tags |
| `checkins` | Each completed check-in: answers, item scores, total, band, safety flag, next suggested date |
| `checkinDraft` | An unfinished check-in, so it can be resumed |
| `favourites` | Saved card IDs |
| `journal` | Private journal entries |
| `remembrance` | Remembrance entries (loss journey) |
| `pin` | Salt and PBKDF2-SHA-256 hash only, never the PIN itself |

**Tech stack**

| Layer | Technology |
|---|---|
| **UI** | React 18 · TypeScript · React Router 6 |
| **Build** | Vite 5 |
| **Styling** | Tailwind CSS 3 (design tokens) · glassmorphism · Poppins & Nunito |
| **Motion** | Framer Motion (page transitions and micro-interactions) |
| **3D** | Three.js · React Three Fiber · drei (globe only, with a CSS fallback) |
| **Charts** | Recharts (My journey) |
| **Icons** | Lucide React |
| **Offline / install** | vite-plugin-pwa (Workbox service worker + web app manifest) |
| **Security** | Web Crypto API: PBKDF2-SHA-256, 150,000 iterations, random salt |
| **Tests** | Vitest |

**Colour palette**

| Name | Hex | Used for |
|---|---|---|
| Lavender | `#C8B6E2` | Loss-journey light, selected states, night accent |
| Lilac | `#A98CC3` | Accents, icons, rings, glow |
| Blush | `#F3CBDD` | Birth-journey warmth, glows |
| Pearl | `#F8F4F0` | Main background |
| Plum | `#624A72` | Primary buttons, headings, active navigation, Safety screen |

---

<div id="install"></div>

> ### Installation and setup

> **Just want to try it?** Open **https://yuumii05.github.io/afterglow/**, on a computer or a phone. No installation needed. On a phone, use your browser's *Add to Home screen* to install it like an app; it then works offline too.

To run or change the code yourself:

**Prerequisites:** **Node.js 18+** and **npm**. There is no database, API key or `.env` file to set up.

1. **Clone the project**
   ```bash
   git clone https://github.com/YuuMii05/afterglow.git
   cd afterglow
   ```

2. **Install the dependencies**
   ```bash
   npm install
   ```

3. **Start the app for development**
   ```bash
   npm run dev
   ```
   Open the address Vite prints in the terminal. Changes appear live as you edit.

4. **Other commands**
   ```bash
   npm run test        # EPDS scoring and card filter tests (Vitest)
   npm run typecheck   # TypeScript check
   npm run build       # production build with the offline service worker, in dist/
   npm run preview     # serve the production build (test offline mode here)
   ```

5. **Publishing:** every push to `main` builds the app and publishes it to GitHub Pages automatically (`.github/workflows/deploy.yml`). The live site updates about a minute later.

---

<div id="mobile"></div>

> ### Mobile version

A **phone-only version** lives in a separate project, `afterglow-mobile`, placed next to this folder. On a phone it fills the screen. On a computer it shows as a phone-width column in the middle of the screen, with the sides dimmed.

It uses **exactly the same screens and code** as this project. Only these files differ:

| File (mobile project) | What it does |
|---|---|
| `.env` | `VITE_MOBILE_ONLY=true`: the phone layout everywhere, and installs as "Afterglow Mobile" |
| `tailwind.config.js` | Wraps the shared Tailwind config and switches off every wide-screen breakpoint |
| `package.json` | Its own name, plus `npm run sync` |

**Keeping the two in sync:** make changes in this project, then in `afterglow-mobile` run:
```bash
npm run sync      # copies src, public, tests, docs, index.html and configs from ../afterglow
npm install       # only if the sync says the dependencies changed
```
Restart the mobile dev server after a sync that changes the Tailwind config, because Vite keeps the old one in memory.

---

<div id="workflow"></div>

> ### User guide (workflow)

**First visit**
1. On the welcome page, choose **Begin your journey** (or **How Afterglow works** to read 3 short slides first).
2. Choose the journey that feels closest: *I recently gave birth* or *I experienced pregnancy loss*, and its date.
3. Choose privacy options: an optional PIN and discreet mode. Both can be changed later in Settings.

**Every day**
1. On **Home**, tap how you feel today, add tags if you like, and save. Saving again the same day updates the entry.
2. Read the **card of the day**, or open **Talk it through** if you want help naming what you feel.

**Every week**
1. Open **Weekly check-in** and answer the 10 questions, one at a time. You can stop and come back later.
2. Read your result and the suggested next steps. If you answered that you've had thoughts of harming yourself, the Safety screen comes first.

**When you need someone**
1. **Say it for me**: pick a message, change it until it sounds like you, then copy or share it.
2. **Get help**: see who you can contact, from your midwife or doctor to emergency services.
3. **My journey**: print a summary of your moods and check-ins to show a professional.

**Showing the app (judges, testers)**
1. On the welcome page, choose **Explore the experience**.
2. Use the banner to switch between **Sarah** and **Lina**, open **Try the safety screen**, or **Exit demo**. Exiting deletes all demo data and leaves real data as it was.

---

<div id="structure"></div>

> ### Project structure

```text
.
├── index.html                  # App shell; applies the theme before first paint (no colour flash)
├── vite.config.ts              # Vite + PWA config (manifest, offline caching)
├── tailwind.config.js          # Design tokens: palette, radii, shadows, fonts
├── INSTRUCTIONS.md             # Project rules and build phases
├── docs/
│   ├── Afterglow_detailed.pdf  # Product specification
│   └── screenshots/            # Images used in this README
├── public/                     # Favicon and app icons (192, 512, maskable, Apple)
├── tests/
│   ├── scoring.test.ts         # EPDS scoring, bands and item-10 safety flag
│   └── cards.test.ts           # Card content, filters, search and favourites
└── src/
    ├── main.tsx                # Entry point (mobile-only switch)
    ├── App.tsx                 # Routes; screens load on demand, Safety is always bundled
    ├── config.ts               # MOBILE_ONLY flag
    ├── navigation.ts           # Routes, menu groups, bottom bar
    ├── components/             # Layout, Sidebar/Drawer, BottomNav, HelpButton, DemoBanner,
    │                           # Orb (3D + CSS fallback), Button, GlassCard, Modal, Toggle, Toast…
    ├── pages/                  # Welcome, ChooseStory, PrivacySetup, Lock, Home, CheckIn, Result,
    │                           # Safety, Talk, SayItForMe, Cards, CardDetail, Memory, MyJourney,
    │                           # GetHelp, Settings
    ├── data/                   # strings, epds, cards, messages, guide, help, prompts, mood, demo, about
    ├── services/               # storage, records, scoring, demo, pin, sharing, content, dates, scroll, webgl
    ├── hooks/                  # useJourney, useTheme, useMediaQuery, useReducedMotion…
    ├── context/                # AppContext: profile, settings, PIN lock, delete all
    └── styles/                 # Global styles, glass surfaces, orb fallback
```

---

<div id="privacy"></div>

> ### Privacy & safety

* **No account, no real name, no server.** Afterglow makes no network calls with user data. Everything is stored in the browser on her device.
* **Delete everything at any time** from Settings. Journey, moods, check-ins, saved cards, memory space and PIN are all removed.
* **The PIN is hashed, never stored.** Only a random salt and a PBKDF2-SHA-256 hash (150,000 iterations) are kept. The Settings page says honestly that the PIN stops casual access and does *not* encrypt the data.
* **Discreet mode** shows "Notes" as the tab title and logo and hides journey wording.
* **Sharing is always her choice.** *Say it for me* only opens her own SMS, WhatsApp or share menu. Nothing is sent automatically.
* **Demo data is kept apart** in its own storage area (`afterglow-demo:`), and exiting the demo deletes it.
* **Safety cannot be skipped.** Item 10 of the check-in is checked on its own and always leads to the Safety screen first. *Talk it through* sends "thoughts of hurting myself" straight there. Get help is one tap away on every screen.
* **No invented facts.** No invented statistics, professionals, organisations, phone numbers or links. Only contacts marked `"verified": true` are shown, and every card names its source.
* **Accessible by design.** Every tap target is at least 44 px, focus outlines are visible, every input has a label, the HTML is semantic with landmarks, and reduced motion is respected. The Safety screen has no animation at all.

---

<div id="limits"></div>

> ### Limitations

* **Not a medical device.** Afterglow cannot diagnose, treat or keep anyone safe. The check-in is a screening questionnaire, and the guide uses only pre-written messages.
* **Content still to come:** the official EPDS wording, verified help contacts, and a professional review of the cards and guide (see the note at the top).
* **The PIN is not encryption.** Stored data is not encrypted in this prototype.
* **Data lives on one device.** There is no sync or backup, and clearing the browser's site data deletes everything.
* **Discreet mode** renames the app inside the browser, but an installed home-screen icon keeps the name "Afterglow".
* **Reminders are in-app only** (a note on Home). Push notifications would need a server, and Afterglow doesn't use one.
* **Accessibility testing** was done with in-browser checks (names, labels, tap targets, headings, landmarks) and manual review. A full automated WCAG colour-contrast audit (for example with axe) is still to do.
* **English only** for now. All text is in `src/data/strings.json`, ready for translation.

---

<div id="conclusion"></div>

> ### Conclusion

Afterglow shows that a well-being companion can be warm, beautiful and genuinely useful **without collecting anyone's data**. It follows women through the two journeys after pregnancy, birth and loss, with equal care. It helps them **notice** how they feel, **name** it with a validated screening tool and a gentle scripted guide, and **connect** with the people and professionals who can help. Throughout, it keeps the essentials in place: safety first, no diagnosis, no invented facts, and every piece of data on the user's own device.

*"You matter. Your feelings matter. You are not alone."*

---

<div id="contacts"></div>

> ### Contact

* **YuuMii05** – [GitHub](https://github.com/YuuMii05)
* **fetenlachheb2006-ops** – [GitHub](https://github.com/fetenlachheb2006-ops)
* **mayhfaidhia-lang** – [GitHub](https://github.com/mayhfaidhia-lang)

Built for the **Midnight Minds 2026** hackathon.

---

<p align="right"><a href="#top">Back to top</a></p>
