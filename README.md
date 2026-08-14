# mfp-show

A small React showcase site for **Move Fat Potato** — the fitness game where your
real-world steps claim territory. It presents the game and the codebase behind it:
the `fatboy-back` API and the `fatboy-front` (iOS / Android) clients.

Single-page, dark, game-y design with a few interactive bits:

- **Live territory war grid** — click/drag to walk tiles for your team (red / blue / yellow); rival bots fight back, and tiles stolen 3× catch 🔥.
- **Season countdown** — ticks down to Season 1 (2026-08-25 14:00 UTC).
- **Cosmetics builder** — mix a profile emoji with an achievement ring, live preview.
- **Achievements gallery** — filterable by Steps / Exploration / War / Hall of Fame.
- **Leaderboard + Hall of Fame** — King of the Week vs. the roasted Fatboy.
- **Tech stack + REST endpoint reference.**

All content mirrors the real backend (`services/*`, `prisma/schema.prisma`) and iOS
models so the showcase stays faithful to what the app actually ships.

## Run

```bash
npm install
npm run dev
```

Then open the printed local URL (default http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Stack

React 18 + Vite 6. No UI framework — hand-written CSS in `src/styles.css`.

```
src/
  App.jsx           # page layout + all sections
  TerritoryDemo.jsx # interactive territory-war grid
  data.js           # game content pulled from the real codebase
  styles.css        # design system
```
