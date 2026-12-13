# Showcase

`showcase/`: a Vite + React site, an npm workspace, not published to npm (deployed to GitHub Pages, see Deploy). Design: the "Showcase site" page of the LCDesign canvas (claude.ai artifact), 2026-12-05.

- `npm run dev` from the repo root.
- It imports the package from `../src` through a Vite alias (`showcase/vite.config.ts`) and a tsconfig `paths` entry. The root package cannot be a workspace dependency of its own child, so there is no npm link.
- Two looks (Display > Look): **Plain** (default): components straight on the page, no dot grid. **LCD screen**: the whole site in one `LCDScreen size="flow"`. Pixel size: 3 at 900px+ wide, else 2, unless set in the Display menu.
- The home page shows the package version (`packageVersion` in `routes.ts`), injected from the root `package.json` by `define` in `vite.config.ts`, so it never needs a manual edit.
- Settings (look, theme, mode, pixel size) are saved in `localStorage` under `lcdesign-showcase:settings` (`showcase/src/settings.ts`). Every field is checked on load; bad JSON or unknown values fall back to the defaults, and blocked storage just means nothing is saved.
- Each example's In screen / Standalone switch starts in the site's look and only changes that example.
- Each example also has a Desktop / Phone width switch (desktop only; hidden on phones, which already are one). Phone = 195 LCD px between dashed edges, the width of a 390 CSS px phone at 2 px per LCD pixel, with the phone's stage padding. It narrows the box only: `@media` rules still follow the real window.
- Props tables stack on phones (<760px): one block per prop with "Type:", "Default:", "What it does:" labels from `data-label`, instead of four columns cut off at the edge (`.site-api` in `showcase.css`).
- Site name is "LCDesign" (`<title>` in `index.html`, updated per page by `showcase/src/seo.ts`).

## Deploy & SEO
- GitHub Pages, https://lcdesign.chocorot.net/ (custom domain; https://chocorot.github.io/LCDesign/ redirects there). The `check` job in `.github/workflows/ci.yml` builds `showcase/dist` and, on a push to `main`, uploads it; the `pages` job deploys it. Repo setting: Settings > Pages > Source: GitHub Actions.
- Custom domain: set in Settings > Pages > Custom domain, with Enforce HTTPS on. DNS is on Cloudflare: `CNAME lcdesign -> chocorot.github.io`, **DNS only** (grey cloud). Proxied hides GitHub's IPs, so the domain check and the HTTPS certificate fail. With Actions deploys no `CNAME` file is needed in the build. The Cloudflare warning icon on the record only means "not proxied".
- `vite.config.ts` uses `base: "/"` so nested static docs pages (`/docs/<id>/index.html`) resolve `/assets/*` and public files cleanly on the custom domain.
- Build-time SEO (`showcase/seo-plugin.ts`, sharing metadata builders in `showcase/src/seo.ts`) runs automatically on `npm run build:showcase` and writes into `showcase/dist/`:
  - Static HTML for every docs page (`docs/<id>/index.html` and `docs/index.html`) with unique `<title>`, `description`, `canonical`, Open Graph, Twitter Card, JSON-LD (`TechArticle` + `BreadcrumbList`), and `<noscript>` content so crawlers and social link previews see real per-page metadata without executing JS.
  - `404.html` (`noindex, follow`) as the GitHub Pages SPA fallback.
  - `robots.txt`, `sitemap.xml` (all 26 canonical URLs from `catalog.ts`), and `llms.txt` (Markdown index for AI/LLM tools).
- Social preview card: `showcase/public/og-image.png` (1200×630), regenerated with `node scripts/og-image.mjs`. Web app manifest: `showcase/public/manifest.webmanifest`.

## First load
- `index.html` has a small inline script that reads the saved settings and puts `data-lcd-theme` / `data-lcd-mode` on `<html>` before first paint; `html[data-lcd-mode]` in `showcase.css` paints the theme background, so there is no white flash before React. `App` keeps those attributes in sync. Its theme ids and defaults must match `settings.ts` (`test/showcase.test.mjs`).
- `index.html` preloads `Monocraft-core.woff2` so the font arrives with the CSS, not after it.
- `catalog.ts` is page metadata only (the nav needs it everywhere). Example components, props tables and sources are in `examples.ts`, imported only by `DocsPage`, which `App` loads with `React.lazy` and prefetches when the browser is idle. Each example's source (`?raw`) is its own chunk, fetched when its Code tab opens.
- `DocsPage` is memoised: a theme change re-renders the nav and provider; CSS repaints the rest.
- Measured 2026-12-05 (4x CPU, ~1.6 Mbps, 150 ms): home JS 400 KB to 354 KB (react-dom alone is ~200 KB of it), fonts 103 KB to 32 KB, layout shift 0.15-0.2 to 0.

## Routes
- `/` home (`site/HomePage.tsx`): hero with a 160x144 device, theme cards, why, component gallery, quick start.
- `/docs/<id>/` docs page (`site/DocsPage.tsx`): sidebar with search (the sidebar is pinned at `--site-docs-top`, its own scroll area with `overscroll-behavior: contain`, and the search box sticks to its top; the "On this page" rail is pinned the same way, so neither shifts while the page scrolls; change `--site-docs-top` if the nav height changes), example frame (Preview / Code tabs, In screen / Standalone), props tables, notes, previous / next.
- Client-side navigation (`showcase/src/use-route.ts`) uses `history.pushState` on plain left-clicks so links remain real `<a href="/docs/<id>/">` tags for crawlers and new-tab clicks. Legacy `#/docs/<id>` hashes are still parsed and upgraded via `replaceState`, so old links and demo examples keep working.
- In-page jumps on docs pages are buttons that call `scrollIntoView` (the "On this page" rail).

## Nav (`site/SiteNav.tsx`)
One bar on every page, built from the package's `NavBar`, so nothing moves between pages:
- Desktop: brand | Home, Docs, GitHub, npm (current page inverted; GitHub and npm open a new tab and carry an "external" icon labelled for screen readers) | Display menu (look, theme, mode, pixel size), live resolution (LCD screen look only).
- Narrow (bar under 32em = 256 LCD px, i.e. phones): brand | Display | Menu. The Menu button is the package NavBar's own collapse (container query on the bar), not showcase code, so the Phone preview on the Nav bar docs page shows exactly what a phone shows. Display stays in the bar on phones (look, theme, mode, pixel size); the live resolution badge is desktop only. The docs page list is not in the Menu: docs pages show a "Contents" collapse under the breadcrumb instead (the sidebar is hidden on phones).
- Home footer brand uses its own class (`site-foot__brand`), not `lcd-menubar__brand`: that class takes its padding from the menubar size vars.
- The home "Menus" preview is a static `.lcd-menu`; it needs `z-index: auto` (`.site-static-menu`), or the menu's z-index 60 lifts it over the sticky nav (flex items honour z-index without `position`).
- No separate Dark/Light button: mode lives in Display (and the phone Menu) with the other display settings.
- Brand logo: `site/SiteLogo.tsx`, a 9x9 smiling face on a small screen (corner pixels cut), lit in `--lcd-on` over `--lcd-ghost-cell` glass, so it follows theme and mode. The same bitmap is in `showcase/public/favicon.svg` (favicon) and `docs/logo.svg` (README), both in fixed Green colours with a dark-mode swap. Change all three together, then run `node scripts/favicon-png.mjs` to regenerate `favicon.png` (36px, for browsers without SVG favicons, e.g. older Safari) and `apple-touch-icon.png` (180px, opaque) from `favicon.svg`. `index.html` links all three; without those `<link>` tags browsers ask for `/favicon.ico` and show a letter placeholder.

## Adding a docs page
1. Add `showcase/src/examples/<id>.tsx` (default export = the live demo; the file itself is shown on the Code tab via `?raw`, loaded through `examples.ts`).
2. Add a line to `catalog` in `showcase/src/catalog.ts` (group, title, description, tags, optional note).
3. Add its props to `showcase/src/api.ts` (keep in step with the component).

## Screenshots
`npm run build:showcase && node scripts/screenshots.mjs <out-dir> / /docs/buttons ...` serves `showcase/dist`, opens each route at 1440 and 390 wide in light and dark, and fails on any page or console error. Uses `playwright-core` with an installed Chromium (`npx playwright-core install chromium` if missing).
