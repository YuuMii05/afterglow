# AFTERGLOW — Project Instructions (CLAUDE.md)

## 0. How to work on this project (READ FIRST)

- Build in PHASES (section 21). **Do one phase at a time.** At the end of each phase: make sure `npm run dev` runs with no console errors, make a git commit with a clear message (e.g. `Phase 2: onboarding + home`), then STOP and summarise what works and what is left. Wait for my "continue".
- Reference files are in the repo:
  - `docs/Afterglow_detailed.pdf` — the product specification. Read it fully before coding. It defines WHAT the app does.
  - `docs/reference.png` — visual inspiration for the 3D/holographic look. It inspires HOW it looks.
- Do not replace the concept with a generic wellness app.
- If a feature cannot be built safely or accurately, say so and explain the limitation. Never fake it.
- Never invent clinical questions, statistics, professionals, organisations, phone numbers or URLs.
- Every button must do something real. No decorative buttons.

---

## 1. Product identity

- **Name:** Afterglow
- **Tagline:** "After the birth. After the loss. There's still light."
- **Category:** emotional well-being companion (not a medical device).
- **Users:** women in the months after childbirth or pregnancy loss.
- **Philosophy:** "Notice. Name. Connect." Afterglow never diagnoses or treats. It helps women recognise their feelings and reach real people and professionals.
- **Two journeys, equally important:**
  - Birth journey — women who recently gave birth.
  - Loss journey — women who experienced miscarriage or pregnancy loss.
- **Personality:** gentle, compassionate, elegant, reassuring, private, modern, hopeful. Never judgmental, childish, clinical or over-cheerful.

---

## 2. Tech stack

- React + Vite + TypeScript
- Tailwind CSS (with design tokens in `tailwind.config`)
- React Router
- Framer Motion (page transitions, micro-interactions)
- Three.js via React Three Fiber + drei (3D orb only)
- Recharts (My Journey chart)
- Lucide React (icons)
- localStorage for the prototype (wrapped in `services/storage.ts` so it can be swapped for IndexedDB later)
- vite-plugin-pwa (installable, offline core)
- Vitest (unit tests for scoring)

Must run with `npm install` then `npm run dev`. Include a README (setup, architecture, sources, features, limitations).

### Project structure

```
docs/                      Afterglow_detailed.pdf, reference.png
src/
  components/  Layout, Sidebar, BottomNav, HelpButton, Button, GlassCard, Orb (3D + CSS fallback),
               MoodSelector, ProgressBar, Modal, ConfirmDialog, Toast
  pages/       Welcome, ChooseStory, PrivacySetup, Home, CheckIn, Result, Safety, Cards, CardDetail,
               SayItForMe, Memory, GetHelp, MyJourney, Settings, Lock
  data/        epds.json, cards.json, messages.json, help.json, prompts.json, demo.json
  services/    storage.ts, scoring.ts, sharing.ts, pin.ts
  hooks/       useJourney, useTheme, useReducedMotion, ...
  context/     AppContext (journey, settings, demo mode)
  styles/
  App.tsx, main.tsx
tests/         scoring.test.ts
```

All content (questions, cards, messages, contacts, prompts) lives in `src/data/` JSON, never hard-coded in components. No giant single component.

---

## 3. Design system

### 3.1 Brand palette (primary — must dominate)

Updated by the team on 2026-11-28 (replaces the peach/coral/cream palette from the PDF).

| Name | Hex | Use |
|---|---|---|
| Lavender | #C8B6E2 | loss-journey light, selected states, night accent |
| Lilac | #A98CC3 | accents, icons, rings, glow (never behind small text: ~3:1 with white) |
| Blush | #F3CBDD | birth-journey warmth, glows |
| Pearl | #F8F4F0 | main background |
| Plum | #624A72 | primary buttons, headings, active nav (white text ≈ 7.7:1) |

Derived for readability: body text deep plum #3F2E4B, muted text #6A5579, night background #221A29.

### 3.2 Atmospheric colours (lighting, glow, reflections only)

Tints of the palette (e.g. #EFE6F5, #F8E3EC, #E2D6F0) plus a faint ice #D5E6F5 inside holographic rims only.

### 3.3 Rules

- Backgrounds: pearl→blush, pearl→lavender, deep plum (night). Subtle radial light behind key elements. No flat white pages.
- Typography: Poppins (headings) + Nunito (body), large comfortable sizes, generous line height, readable for tired eyes. Minimum body 16px on mobile.
- Glassmorphism: semi-transparent surfaces, backdrop blur, thin luminous borders, soft shadows, consistent radius (pick 2 radius values and stick to them). Text must always meet WCAG AA contrast — add a solid-enough backing behind text.
- Consistent spacing scale, one button system (primary plum, secondary glass, ghost, danger), one card system.
- Warm, feminine, peaceful. Not dark sci-fi.

### 3.4 Journey themes (switch smoothly with a soft glow transition)

- **Birth:** pearl warming into blush, plum accents; warm gradients; soft rounded shapes; baby content allowed when relevant, never excessive.
- **Loss:** pearl into lavender, lilac accents; reflective; botanical illustrations (leaves, stars, light). **No baby images or illustrations, no pregnancy countdowns, no congratulatory language.**

### 3.5 Night mode

Deep plum backgrounds, blush (birth) or lavender (loss) accents, dimmed glow. Never pure black.

---

## 4. The Afterglow Orb (signature 3D element)

A floating, luminous, translucent orb representing awareness, healing and the return of light.

- Look: spherical, glass-like, lavender/pink/pearl reflections, soft inner light, thin orbital rings, delicate particles, soft atmospheric glow.
- Motion: slow float and rotation. Reacts gently to pointer/touch (slight brightness increase, rings animate, particles respond). No aggressive motion.
- States: `calm` (default), `progress` (check-in, glows slightly more as questions advance), `low` / `elevated` / `high` result tones (colour/brightness only — never alarming, never suggesting a diagnosis).
- Used on: Welcome (large), Home (small), Check-in (subtle progress), Result (tone), loading (small particles).
- **Not used on the Safety screen.**

### Performance & fallback (mandatory)

- Lazy-load the 3D scene (`React.lazy` + `Suspense`).
- Mobile: fewer particles, no heavy transmission/refraction material, lower DPR.
- If WebGL is unavailable or fails → CSS fallback orb (radial gradients + blur + slow CSS animation). The app must be fully usable without 3D.
- `prefers-reduced-motion` → static orb, no floating/particles.
- 3D never blocks reading or navigation; pause rendering when off-screen/tab hidden.

---

## 5. Screens

### 5.1 Welcome
- Full-screen cream/lavender gradient, Afterglow logo, large orb, soft particles, glass nav.
- Heading: "Some journeys change us. You don't have to go through yours alone."
- Text: "Afterglow is a gentle, private space to understand how you're feeling, find your words, and connect with the support you deserve."
- Buttons: **Begin your journey** (coral → onboarding) · **How Afterglow works** (glass → opens 3 slides: recognise your feelings / your privacy and choices come first / connect with real people and professionals) · **Explore the experience** (→ demo mode, section 17).
- Clear disclaimer: "Afterglow is not a doctor. It cannot diagnose or treat mental-health conditions."
- Should feel like entering a peaceful private space, not a corporate site.

### 5.2 Choose your story
- Heading: "Which journey brings you here?" Text: "There's no right or wrong way to feel. Choose the experience that feels closest to yours."
- Card A — "I recently gave birth" (peach/coral): "A space to understand your emotions and find support after childbirth."
- Card B — "I experienced pregnancy loss" (lavender/mauve, botanical): "A space where your feelings matter, your loss is recognized, and you can take things at your own pace."
- Hover, selection animation, clear selected state, keyboard accessible (focusable, Enter/Space).
- Then ask for the event date (date picker, cannot be in the future). Changeable later in Settings.

### 5.3 Privacy setup
- Heading: "Your space. Your choice."
- Plain-language privacy explanation: no account, no real name, data stays on this device, nothing is sent anywhere, delete everything anytime.
- Options: **Enable PIN** (4–6 digits) / **Skip for now** · **Enable discreet mode** · **Continue**.
- Language: English only in this prototype. Show "More languages coming soon" as text — not a dead dropdown. Keep all strings in data/i18n-ready structure.
- Discreet mode: changes the browser tab title to "Notes", replaces the in-app logo/name with a neutral "Notes" mark, hides journey wording from the header. (A web app cannot change its installed home-screen icon — state this honestly in Settings.)

### 5.4 Home dashboard
- Desktop: sidebar + main area + small orb + floating glass cards. Mobile: compact header, content, bottom nav.
- Greeting based on time of day: "Good morning / Good afternoon / Good evening. You're in your own space."
- Sub: "Take a moment for yourself. There's no pressure to do everything today."
- **A. Today's mood:** "How are you feeling today?" — 5 options (Very difficult, Difficult, Okay, Good, Hopeful), each with soft colour + subtle face icon + clear selected state. Optional tags: Tired, Anxious, Lonely, Okay, Hopeful + "Overwhelmed by the baby" (birth) or "Difficult day" (loss). Button "Save today's mood". One entry per day; saving again updates it (show "Update today's mood").
- **B. Weekly check-in card:** "Your weekly check-in" / "A few minutes to reflect on how you've been feeling over the past seven days." Shows last completed date, next suggested date, progress. Button "Start check-in" (or "Resume check-in" if a draft exists).
- **C. Card of the day:** one card from the journey's library (rotates daily). Button "Read more".
- **D. Get help:** "You don't have to handle everything alone." Button "Find support".
- **E. My journey preview:** mini chart of real stored moods (empty state if none). Button "View my journey".

### 5.5 Navigation
- Desktop sidebar: Home, My journey, Weekly check-in, Supportive cards, Say it for me, Memory space, Get help, Settings.
- Mobile bottom nav: Home, Journey, Check-in, Cards, Settings.
- **A floating "Get help" button is visible on every screen (mobile and desktop)**, except the Safety screen which already shows help actions.
- Back buttons return to the correct previous screen.

---

## 6. Weekly check-in (EPDS) — core feature

### 6.1 Content
- Use the official Edinburgh Postnatal Depression Scale (Cox, J.L., Holden, J.M., Sagovsky, R. 1987. British Journal of Psychiatry, 150, 782–786).
- **I will provide the exact official question and answer wording in `src/data/epds.json`.** Do NOT write, invent or paraphrase the questions. If the file still contains placeholders, render them clearly marked as `[EPDS question N — official wording required]`.
- Create `epds.json` with this shape (placeholders until I fill it):

```json
{
  "source": "Cox, J.L., Holden, J.M., & Sagovsky, R. (1987). Detection of postnatal depression: Development of the 10-item Edinburgh Postnatal Depression Scale. British Journal of Psychiatry, 150, 782-786.",
  "intro": "In the past 7 days:",
  "items": [
    { "id": 1, "text": "PLACEHOLDER", "options": ["A","B","C","D"], "reverse": false },
    ...
  ]
}
```

### 6.2 Scoring (implement exactly, in `services/scoring.ts`)
- Options are stored in the order they appear on the official form (index 0 = first/top answer).
- **Items 1, 2, 4:** score = option index → 0, 1, 2, 3.
- **Items 3, 5, 6, 7, 8, 9, 10:** reverse → score = 3 − option index → 3, 2, 1, 0.
- Drive this from the `reverse` flag in `epds.json` (1, 2, 4 = false; 3, 5–10 = true).
- Total 0–30. Bands: **0–9 low**, **10–12 elevated**, **13–30 high**.
- **Item 10 (self-harm) is checked independently: if its score ≥ 1 → `safetyFlag = true`, whatever the total.**
- Return `{ total, band, safetyFlag, itemScores }`.

### 6.3 Tests (mandatory — `tests/scoring.test.ts`, Vitest)
- All-first-answers, all-last-answers, mixed cases, each band boundary (9/10, 12/13), reverse items, item 10 = 1 with total < 10 → safetyFlag true, item 10 = 0 → false. Add `npm run test`.

### 6.4 UI
- Intro: "Let's take a moment for you." / "This is a gentle check-in about how you've been feeling during the past seven days. There are no wrong answers."
- One question per screen, 4 options, progress bar, "Question 3 of 10".
- Buttons: **Previous** · **Continue** (disabled until answered) · **Save and exit** (saves draft, resumable from Home).
- Answers preserved when going back. On the last question, Continue → "See my result".
- Show the source citation at the bottom of the check-in.
- **Loss journey:** before starting, show: "This check-in was designed for the period after childbirth. Its use after pregnancy loss should be discussed with a professional. It's completely optional." Buttons: "Continue anyway" / "Not now".

### 6.5 Flow after the last answer
1. Compute score, save the check-in.
2. **If `safetyFlag` → go to the Safety screen FIRST.** From there, "Continue to my result" leads to the normal result.
3. Otherwise → Result screen for the band.

---

## 7. Result screens (never diagnostic)

Never say "You have depression" or present bands as diagnoses. Never alarming colours.

- **Low (0–9):** "Thank you for checking in. It sounds like you're coping. Keep being gentle with yourself." Calm orb, supportive card, next check-in in 7 days. Buttons: Explore supportive cards · Return home · View my journey.
- **Elevated (10–12):** "Some of what you're feeling deserves attention. Many women feel this way, and talking helps." Recommend speaking with a midwife or doctor. Offer an earlier follow-up check-in (in 3 days). Buttons: Find someone to talk to (→ Get help, professionals) · Find support (→ Get help) · Find the words (→ Say it for me).
- **High (13–30):** "What you're feeling has a name, and it can be treated. You deserve support." Explain that a professional can assess the situation properly. Buttons: Find professional support · Tell someone how I feel (→ Say it for me) · View my summary (→ summary from My Journey) · Return home.
- Footer on every result: "This check-in is a screening tool, not a diagnosis. Only a professional can assess your situation."

---

## 8. Safety screen (critical)

- Triggered when item 10 score ≥ 1, **before** any result.
- Soft plum or muted lavender background, high-contrast text, **no orb, no particles, no complex animation**, buttons visible without scrolling.
- Heading: "You deserve support right now."
- Text: "Thank you for telling us. You don't have to face difficult thoughts alone. Reaching someone you trust or a healthcare professional can help."
- Buttons:
  1. **Call emergency support** → `tel:` link from `help.json` (country emergency number).
  2. **Call a crisis helpline** → `tel:` from `help.json` if a verified helpline exists; otherwise show "Contact your local emergency services or your doctor."
  3. **Contact someone I trust** → Say it for me with a pre-selected message: "I'm not feeling safe with my thoughts right now. Can you be with me or call me?"
  4. **View ways to stay safe** → short static list: stay with someone, remove things you could use to hurt yourself if you can, call emergency services if you're in danger, it's okay to ask for help now.
  - Then: "Continue to my result".
- Only show contacts marked `"verified": true` in `help.json`. If none: "We haven't set up verified contacts for your country yet. If you're in danger, call your local emergency number now."
- No chatbot. Emergency access never hidden behind menus.

---

## 9. Supportive cards

- Data from `cards.json`: `{ id, title, body (2–3 sentences), journey: "birth"|"loss"|"shared", category: "emotional"|"professional", source: { name, url }, illustration }`.
- Birth: Baby blues vs postpartum depression · When tiredness becomes something more · Scary thoughts: understanding intrusive thoughts · You can love your baby and still struggle · How your partner can help this week.
- Loss: It was not your fault · Grief has no timeline · Early loss is still a loss · When friends announce pregnancies · Getting through the due date.
- Shared: What your check-in score means · Who can help: midwife, doctor, psychologist · Sleep and mood · How to start the conversation · When it's an emergency.
- Write body text in plain language based on WHO and NHS information only; each card shows its source name + link. No invented statistics. Add a top-level note in the README that card content needs professional review.
- Search (title + body) and filters: All · Birth journey · Loss journey · Emotional support · Professional support — both must actually work. Loss-journey users don't see birth-only cards by default (they can via "All").
- Open card (detail page), save as favourite (persisted), back to library.

---

## 10. Say it for me

- Heading: "Sometimes finding the words is the hardest part." Text: "Choose a message that feels right. Change it until it sounds like you."
- Recipient: Partner · Family member · Friend · Someone I trust (adjusts the greeting only).
- Messages from `messages.json`, separate for birth and loss, e.g.:
  - Birth: "I'm not okay. Can you take the baby for two hours so I can rest?" · "I've been feeling overwhelmed lately. I don't need you to fix everything. I just need you to listen."
  - Loss: "Please don't tell me I'll have another one. I just need you to listen." · "I'm having a difficult day. Could you spend some time with me?"
  - Add 4–6 per journey, same tone.
- Select a message → editable textarea → **Copy** (clipboard + toast) · **Share** (Web Share API; fallback: WhatsApp link `https://wa.me/?text=` and `sms:?body=`).
- **Afterglow never sends anything automatically.**

---

## 11. Memory space

- **Birth — private journal:** "A little space for your thoughts." Text editor, date, prompts from `prompts.json` ("One small thing that went okay today...", "What do I wish someone understood?", "What do I need for myself today?"), save, list of past entries, edit, delete (with confirmation).
- **Loss — remembrance space:** "A space for what matters." Optional name, date, a few words, choice of a small symbol (leaf, star, light, flower — custom SVGs, never a baby). Nothing required. Optional reminder before difficult dates, only with explicit consent (in-app reminder, see section 14).

---

## 12. Get help

- Heading: "You deserve support beyond this screen."
- Sections: Midwife · Doctor · Psychologist · Pregnancy-loss support (loss journey first) · Emergency services · Crisis helplines.
- Data from `help.json`, per country:

```json
{
  "country": "XX",
  "contacts": [
    { "name": "", "type": "emergency|crisis|midwife|doctor|psychologist|loss-support",
      "description": "", "phone": "", "website": "", "verified": false }
  ]
}
```

- **I will fill in verified contacts.** Show only `verified: true` entries, with Call (`tel:`) and Visit website buttons. For professional types without verified entries, show guidance text (e.g. "Contact the midwife or doctor who followed your pregnancy, or your local health centre.").
- Never invent names, numbers or URLs.

---

## 13. My journey

- Recharts line chart of real stored data: mood (1–5) and check-in scores (0–30, separate series or toggle). Rounded lines, lavender + coral, soft grid, tooltips, smooth animation.
- Filters: 7 days · 30 days · 3 months · All time.
- Shows weeks since birth / since the loss (according to journey).
- Empty state when no data (no fake data outside demo mode).
- **Export summary:** user ticks what to include (mood history, check-in scores, notes) → printable one-page view (print-to-PDF via `window.print()` with a print stylesheet). Nothing shared automatically.

---

## 14. Settings

- Edit journey · Change event date · Language (English only — informative text) · PIN protection (set / change / remove) · Discreet mode · Light / Night mode (and "follow system") · Reminders (in-app only: check-in reminder on/off, difficult-date reminders on/off) · About Afterglow · About this information (all sources) · Privacy policy (accurate to the implementation) · **Delete all personal data** (confirmation dialog, then clears storage and returns to Welcome).
- Notifications: real push notifications need a server, so this prototype uses **in-app reminders only** (a gentle banner on Home when a check-in or a chosen date is due). State this in Settings.

---

## 15. Privacy & PIN

- No registration, no account, no analytics, no ads, no trackers, no external requests with user data. Fonts self-hosted or bundled (no Google Fonts CDN calls).
- All data in localStorage via `storage.ts`; persists after refresh.
- **PIN:** store only a salted hash (Web Crypto SHA-256 via PBKDF2), never the PIN itself. Show a lock screen on app open when enabled. In Settings, state honestly: "The PIN stops someone casually opening Afterglow on this device. Your data is not encrypted in this prototype." Do not claim encryption.
- "Forgot PIN" → option to delete all data and start again (with confirmation).

---

## 16. Responsive, accessibility, motion

- Works on desktop, laptop, tablet, phone. No horizontal scroll, no overlaps. Test at 375px, 768px, 1280px.
- Touch targets ≥ 44px. Visible focus states. Labels on all inputs. Semantic HTML, aria where needed. AA contrast.
- Framer Motion: page fades, hover lift on cards, gentle button feedback, modal transitions, animated progress bar, chart animation, soft glow when switching journey. No bouncing, flashing or fast motion. Respect `prefers-reduced-motion` everywhere.
- Hover, focus, pressed, disabled and loading states on all interactive elements. Toasts after saving. Confirmation dialogs for destructive actions.

---

## 17. Demo mode (for the hackathon judges)

- Entered from Welcome ("Explore the experience").
- A clear banner on every screen: "Demo mode — fictional data" + **Exit demo** button.
- Two fictional profiles from `demo.json`, switchable from the banner:
  - **Sarah — Birth journey:** gave birth 6 weeks ago, 3 weeks of mood history, a completed check-in in the high band (no safety flag), Say it for me ready, Get help.
  - **Lina — Loss journey:** loss 3 weeks ago, lavender theme, mood history with a "Difficult day" tag, a remembrance entry, loss cards.
- Demo data is kept in a separate storage namespace and never mixes with real user data. Exiting restores the real state.
- Also include a "Try the safety screen" button inside demo mode so judges can see it without answering item 10 themselves.

---

## 18. PWA & offline

- vite-plugin-pwa: manifest (name, short name, theme colours, icons), service worker, works offline after first load (all core features are local). 3D can be skipped offline if assets are missing (CSS fallback).

---

## 19. Quality bar

Looks like a real premium product: consistent spacing, type, radius, shadows, icons. Custom SVG illustrations, no stock photos. Avoid generic dashboard templates, random gradients, tiny text, repeated identical cards, fake charts, fake statistics, placeholder text presented as real content.

---

## 20. Content I (the team) will provide — do not invent

- Official EPDS wording → `src/data/epds.json`
- Verified emergency/helpline/professional contacts → `src/data/help.json`
- (Optional) professional review of `cards.json`

Until provided, use clearly marked placeholders and make the UI handle them gracefully.

---

## 21. Phases (one at a time, commit + stop after each)

**Phase 1 — Foundation**
Vite + React + TS + Tailwind + Router + Framer Motion setup, design tokens, fonts, Button, GlassCard, Modal, ConfirmDialog, Toast, Layout (sidebar, bottom nav, floating Help button), AppContext, storage.ts, theme switching (birth/loss/night), **CSS orb** (fallback version). Empty routed pages.

**Phase 2 — Core demo flow (highest priority)**
Welcome, Choose your story + date, Privacy setup (PIN + discreet mode), Home with mood tracking, **EPDS check-in, scoring.ts + Vitest tests, Safety screen, 3 Result screens**, Get help (with help.json), Say it for me.

**Phase 3 — Support features**
Cards library (search, filters, detail, favourites), Memory space (journal + remembrance), My journey (chart, filters, export summary), Settings (all options, delete data).

**Phase 4 — Signature 3D**
React Three Fiber orb with states, pointer reaction, particles, rings; lazy-loaded; mobile-light version; WebGL detection → CSS fallback; reduced-motion support.

**Phase 5 — Demo & polish**
Demo mode (Sarah & Lina), PWA, responsive pass at 375/768/1280, accessibility pass, README, final checklist.

---

## 22. Final checklist (verify before saying "done")

- [ ] Both journeys work; content and theme change correctly; loss journey has no baby imagery/countdowns/congratulations
- [ ] Mood saves, one per day, editable, persists after refresh
- [ ] Check-in: one question per screen, answers preserved, draft resumable
- [ ] Scoring correct incl. reverse items; `npm run test` passes
- [ ] Item 10 ≥ 1 → Safety screen first, every time
- [ ] No screen claims a diagnosis
- [ ] Only verified contacts shown; no invented numbers
- [ ] Get help reachable from every screen
- [ ] Copy and Share work; nothing sent automatically
- [ ] Journal + remembrance: create, edit, delete with confirmation
- [ ] Chart uses real stored data; filters work; summary prints
- [ ] Search and filters really filter
- [ ] PIN, discreet mode, night mode, delete-all work; privacy text matches the implementation
- [ ] Orb works, falls back to CSS without WebGL, respects reduced motion
- [ ] Demo mode separate from real data, Exit demo works
- [ ] Mobile / tablet / desktop layouts clean; no console errors; no dead buttons

**Remember the purpose:** a woman opening Afterglow after a difficult day should feel welcomed, understood, respected and safe. "You matter. Your feelings matter. You are not alone."
