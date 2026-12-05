# Showcase

`showcase/`: a Vite + React site, an npm workspace, not published. Design: the "Showcase site" page of the LCDesign canvas (claude.ai artifact), 2026-12-05.

- `npm run dev` from the repo root.
- It imports the package from `../src` through a Vite alias (`showcase/vite.config.ts`) and a tsconfig `paths` entry. The root package cannot be a workspace dependency of its own child, so there is no npm link.
- Two looks (Display > Look): **Plain** (default): components straight on the page, no dot grid. **LCD screen**: the whole site in one `LcdScreen size="flow"`. Pixel size: 3 at 900px+ wide, else 2, unless set in the Display menu.
- Settings (look, theme, mode, pixel size) are saved in `localStorage` under `lcdesign-showcase:settings` (`showcase/src/settings.ts`). Every field is checked on load; bad JSON or unknown values fall back to the defaults, and blocked storage just means nothing is saved.
- Each example's In screen / Standalone switch starts in the site's look and only changes that example.

## Routes (hash)
- `#/` home (`site/HomePage.tsx`): hero with a 160x144 device, theme cards, why, component gallery, quick start.
- `#/docs/<id>` docs page (`site/DocsPage.tsx`): sidebar with search, example frame (Preview / Code tabs, In screen / Standalone), props tables, notes, previous / next.
- Never use `#anchor` links inside the site: the hash is the router. In-page jumps are buttons that call `scrollIntoView` (the "On this page" rail).

## Nav (`site/SiteNav.tsx`)
One bar on every page, built from the package's `NavBar`, so nothing moves between pages:
- Desktop: brand | Home, Docs, GitHub (current page inverted) | Display menu (look, theme, mode, pixel size), Dark/Light, live resolution (LCD screen look only).
- Phones (<760px): brand | Dark/Light, Menu (pages, look, theme, every docs page).
- Brand logo: `site/SiteLogo.tsx`, a 9x9 smiling face on a small screen (corner pixels cut), lit in `--lcd-on` over `--lcd-ghost-cell` glass, so it follows theme and mode. The same bitmap is in `showcase/public/favicon.svg` (favicon) and `docs/logo.svg` (README), both in fixed Green colours with a dark-mode swap. Change all three together.

## Adding a docs page
1. Add `showcase/src/examples/<id>.tsx` (default export = the live demo; the file itself is shown on the Code tab via `?raw`).
2. Add a line to `catalog` in `showcase/src/catalog.ts` (group, title, description, tags, optional note).
3. Add its props to `showcase/src/api.ts` (keep in step with the component).

## Screenshots
`npm run build:showcase && node scripts/screenshots.mjs <out-dir> / /docs/buttons ...` serves `showcase/dist`, opens each route at 1440 and 390 wide in light and dark, and fails on any page or console error. Uses `playwright-core` with an installed Chromium (`npx playwright-core install chromium` if missing).
