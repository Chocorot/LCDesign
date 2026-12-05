# Showcase

`showcase/`: a Vite + React site, an npm workspace, not published.

- `npm run dev` from the repo root.
- It imports the package from `../src` through a Vite alias (`showcase/vite.config.ts`) and a tsconfig `paths` entry. The root package cannot be a workspace dependency of its own child, so there is no npm link.
- Each page is one file in `showcase/src/examples/`: the file is both the live demo and the code shown under it (`import.meta.glob` with `?raw`). Add a page = add a file + a line in `showcase/src/examples.ts`.
- The top menu switches theme, mode, pixel size, and "whole page in an LcdScreen" vs standalone.
- Layout helpers for examples (`demo-*`) live in `showcase/src/showcase.css`, not in the package.

## Screenshots
`npm run build:showcase && node scripts/screenshots.mjs <out-dir> themes buttons ...` serves `showcase/dist`, opens each `#hash` at 1440 and 390 wide in light and dark, and fails on any page error or console error. Uses `playwright-core` with an installed Chromium (`npx playwright-core install chromium` if missing).
