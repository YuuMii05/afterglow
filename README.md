# Afterglow

*After the birth. After the loss. There's still light.*

Afterglow is a gentle, private well-being companion for women in the months after childbirth or pregnancy loss. It helps them **notice** how they feel, **name** it, and **connect** with real people and professionals. It does not diagnose or treat anything.

> **Before real use, a professional must review this content:**
> - The supportive cards (`src/data/cards.json`) and the scripted guide (`src/data/guide.json`) are written in plain language from NHS information, but they have not been reviewed by a clinician.
> - The official EPDS question wording (`src/data/epds.json`) and verified help contacts (`src/data/help.json`) still have to be supplied. Until then the app shows clearly marked placeholders, and it never shows an unverified phone number.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run test       # scoring and cards tests (Vitest)
npm run build      # production build with offline support, in dist/
npm run preview    # serve the production build
```

### Mobile version

A phone-only version lives in a separate project, `afterglow-mobile`, next to this folder. It uses **the same screens and code**. Only its settings differ:

| File (mobile project) | What it does |
|---|---|
| `.env` | `VITE_MOBILE_ONLY=true`: phone layout everywhere; on a computer the app sits in a phone-width column |
| `tailwind.config.js` | Wraps the shared config and switches off every wide-screen breakpoint |
| `package.json` | Its own name, plus `npm run sync` |

After changing this project, run `npm run sync` in `afterglow-mobile` to copy the shared code (`src`, `public`, `tests`, `docs`, `index.html`, Tailwind base config) across.

## Features

- **Two journeys**, birth and loss, each with its own wording, theme and content. The loss journey never shows baby imagery, countdowns or congratulations.
- **Welcome:** the globe at the centre and everything else in a left menu (a slide-in menu on phones).
- **Home:** one-tap daily mood with optional tags (one entry per day, editable), weekly check-in status, card of the day and a mood preview.
- **Weekly check-in (EPDS):** one question per screen, a resumable draft, and correct scoring including reverse-scored items. If item 10 scores 1 or more, **the Safety screen always comes first**. Three result levels, never a diagnosis.
- **Talk it through:** a scripted guide that helps her name what she feels and find a next step (write it down, find the words, read a card, see who can help, take the check-in). **It is not an AI chatbot.** Every message is pre-written in `src/data/guide.json`, nothing is sent anywhere, and the conversation isn't saved. Text she types is saved to her private journal only if she chooses. "Thoughts of hurting myself" goes straight to the Safety screen.
- **Say it for me:** ready-made messages for a partner, family member or friend, which she can edit, copy or share. Nothing is sent automatically.
- **Supportive cards:** search and filters that really filter, favourites, and a source link on every card.
- **Memory space:** private journal, plus a remembrance space on the loss journey.
- **My journey:** mood and check-in chart from real stored data, with filters and a printable summary to show a professional.
- **Get help:** reachable from every screen. Only contacts marked `"verified": true` are shown.
- **Privacy:** no account, no real name, everything stored on the device. Optional PIN (stored as a salted PBKDF2 hash), discreet mode, night mode, delete everything.
- **Demo mode** ("Explore the experience"): two fictional profiles, **Sarah** (birth, 6 weeks) and **Lina** (loss, 3 weeks), with a banner on every screen to switch profile, try the Safety screen, or exit. Demo data lives in its own storage area and never mixes with real data. Exiting deletes it and restores the real app as it was.
- **Installable and offline (PWA):** after the first visit the whole app works without a connection.
- **Signature 3D orb** (React Three Fiber), lazy-loaded, with a CSS fallback when WebGL is unavailable and respect for reduced motion.

## Architecture

React 18 + Vite + TypeScript, Tailwind CSS, React Router, Framer Motion, React Three Fiber (orb only), Recharts (charts), Lucide icons, vite-plugin-pwa, Vitest.

```
src/
  components/  Layout, Sidebar/Drawer, BottomNav, HelpButton, DemoBanner, Orb (3D + CSS fallback), Button, GlassCard, Modal, Toggle, …
  pages/       Welcome, ChooseStory, PrivacySetup, Lock, Home, CheckIn, Result, Safety, Cards, CardDetail,
               Talk, SayItForMe, Memory, GetHelp, MyJourney, Settings
  data/        all wording and content as JSON: strings, epds, cards, messages, help, prompts, mood, guide, demo
  services/    storage (real/demo namespaces), records, scoring, demo, pin, sharing, content, dates, webgl
  hooks/       useJourney, useTheme, useMediaQuery, useReducedMotion, …
  context/     AppContext (profile, settings, PIN lock)
  config.ts    MOBILE_ONLY switch, used by the mobile project
tests/         scoring.test.ts, cards.test.ts
```

- All content lives in `src/data/`, not in components.
- All storage goes through `services/storage.ts`, so `localStorage` can later be swapped for IndexedDB.
- Each screen loads on first use. The Safety screen is always bundled in, so it opens instantly.

## Sources

- **EPDS:** Cox, J.L., Holden, J.M., & Sagovsky, R. (1987). Detection of postnatal depression: Development of the 10-item Edinburgh Postnatal Depression Scale. *British Journal of Psychiatry*, 150, 782–786.
- **Supportive cards:** NHS pages on postnatal depression and miscarriage. Each card links to its source.

## Limitations

- **Not a medical device.** Afterglow cannot diagnose, treat or keep anyone safe. The check-in is a screening questionnaire, and the guide uses only pre-written messages.
- **Placeholders:** the EPDS wording and help contacts are placeholders until the team supplies the official and verified versions (see the note at the top).
- **The PIN is not encryption.** It stops someone casually opening the app on the device. Stored data is not encrypted in this prototype.
- **Data stays on one device.** There is no sync or backup, and clearing the browser's site data deletes everything.
- **Discreet mode** renames the app inside the browser, but an installed home-screen icon keeps the name "Afterglow".
- Reminders are shown inside the app only. There are no push notifications.
- The accessibility check was done with in-browser checks (names, labels, 44px tap targets, headings, landmarks) and manual review. A full automated WCAG contrast audit (for example with axe) is still to do.
