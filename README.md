# mfp-show

The website of **Move Fat Potato** and **Fat Potator Board** (Potator): https://louisnot.github.io/mfp/. Both store
listings point to https://louisnot.github.io/, which forwards here (repo `louisnot/louisnot.github.io`, which also holds
`app-ads.txt`). A push to `main` publishes the site.

- **Season countdown**: to the end of the running season, or the start of the next. The dates are `SEASONS` in
  `src/App.jsx`: add the next season there. Past the last one, no countdown shows.
- **Map demo**: click or drag to take squares; two made-up rivals take them back.
- **Potator**: moves, ways to play, store links, privacy, support and account deletion.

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
  styles.css        # design system
```
