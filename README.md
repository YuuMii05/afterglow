# Afterglow

> After the birth. After the loss. There's still light.

A gentle, private companion for women in the months after childbirth or pregnancy loss.
Afterglow notices, names and connects. It is **not a medical device** and never diagnoses or treats.

Built for Midnight Minds 2026 (Direction 01: Mental health and well-being).
Product specification: [`docs/Afterglow_detailed.pdf`](docs/Afterglow_detailed.pdf). Build instructions: [`CLAUDE.md`](CLAUDE.md).

## Run it

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # typecheck + production build
npm run test    # scoring unit tests (from Phase 2)
```

## Status

Built in phases (see `CLAUDE.md` §21).

- [x] **Phase 1, Foundation:** Vite + React + TS + Tailwind, design tokens, self-hosted fonts, theme switching (birth / loss / night, with a soft glow transition), UI kit (Button, GlassCard, Modal, ConfirmDialog, Toast, SegmentedControl, Toggle), app shell (sidebar, bottom nav, floating Get help), AppContext, `storage.ts`, CSS orb.
- [ ] Phase 2, Core demo flow
- [ ] Phase 3, Support features
- [ ] Phase 4, Signature 3D orb
- [ ] Phase 5, Demo mode & polish

The full README (architecture, sources, features, limitations) is written in Phase 5.

## Privacy

No account, no analytics, no external requests. Fonts are bundled. All data stays in this browser's `localStorage`.
