# Afterglow

> After the birth. After the loss. There's still light.

A gentle, private companion for women in the months after childbirth or pregnancy loss.
Afterglow notices, names and connects. It is **not a medical device** and never diagnoses or treats.

Built for Midnight Minds 2026 (Direction 01: Mental health and well-being).
Product specification: [`docs/Afterglow_detailed.pdf`](docs/Afterglow_detailed.pdf). Build instructions: [`INSTRUCTIONS.md`](INSTRUCTIONS.md).

## Run it

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # typecheck + production build
npm run test    # scoring unit tests (from Phase 2)
```

## Status

Built in phases (see `INSTRUCTIONS.md` §21).

- [x] **Phase 1, Foundation:** Vite + React + TS + Tailwind, design tokens, self-hosted fonts, theme switching (birth / loss / night, with a soft glow transition), UI kit (Button, GlassCard, Modal, ConfirmDialog, Toast, SegmentedControl, Toggle), app shell (sidebar, bottom nav, floating Get help), AppContext, `storage.ts`, CSS orb.
- [x] **Phase 2, Core demo flow:** Welcome (+ "How it works"), Choose your story + date, Privacy setup (PBKDF2-hashed PIN, discreet mode), Lock screen, Home (mood tracking, check-in card, card of the day, journey preview, in-app reminder), EPDS check-in (draft/resume, loss-journey notice), `scoring.ts` + 21 Vitest tests, Safety screen (shown first when item 10 ≥ 1), 3 result screens, Get help (verified contacts only), Say it for me (copy / share / WhatsApp / SMS). Glassmorphism with iridescent rims, holographic sheen and aurora background.
- [x] **Phase 3, Support features:** Cards library (search, filters, favourites, detail), Memory space (journal; remembrance with opt-in difficult-date reminders), My journey (mood / score chart, 7d–all filters, weeks since, printable summary), full Settings (journey, date, PIN set/change/remove, discreet, theme, in-app reminders, about / sources / privacy policy, delete all). Also: scrollable landing page, grouped sidebar with breadcrumbs, mobile menu drawer, onboarding stepper, new Lavender / Lilac / Blush / Pearl / Plum palette, and rendering performance work (static aurora, lighter blur, no exit-wait page transitions).
- [x] **Phase 4, Signature 3D orb:** React Three Fiber orb (iridescent pearl glass, soft inner light, orbital rings, drei Sparkles particles, procedural studio lighting with no downloaded assets). States `calm / progress / low / elevated / high` change colour and brightness only; dimmed at night. Slow float and rotation, gentle tilt and brightening on hover, a short pulse on tap. Lazy-loaded chunk with the CSS orb shown while loading; CSS orb whenever WebGL is missing, fails or loses its context, and for orbs under 100px. Phone version: lower DPR, fewer segments and particles, no antialiasing. Reduced motion: a single static frame, no particles. Rendering pauses when off-screen or the tab is hidden.
- [ ] Phase 5, Demo mode & polish

The full README (architecture, sources, features, limitations) is written in Phase 5.

## Content the team must provide

- **`src/data/epds.json`**: the official EPDS question and answer wording. Until then, questions render as clearly marked placeholders; scoring already works from the `reverse` flags.
- **`src/data/help.json`**: verified emergency, crisis and professional contacts. Only entries with `"verified": true` are ever shown.
- **`src/data/cards.json`**: plain-language summaries of NHS/WHO pages. **They need review by a midwife or psychologist before any real launch.**

## Privacy

No account, no analytics, no external requests. Fonts are bundled. All data stays in this browser's `localStorage`.
