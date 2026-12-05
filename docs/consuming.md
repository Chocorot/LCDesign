# Using the package in an app

Source-only package (TS/TSX + CSS, no build). The app's bundler compiles it.

## Install
1. `.npmrc`: `@chocorot:registry=https://npm.pkg.github.com` plus a read token line (never commit the token).
2. `npm i @chocorot/lcdesign radix-ui` (React 19 is a peer).

## Vite
Works as is:
```ts
import "@chocorot/lcdesign/lcd.css"
import { LCDProvider } from "@chocorot/lcdesign"
```

## Fast first load
- Preload the body font so it arrives with the CSS, not after it (it is ~16 KB; the full Monocraft files only load if a page uses characters outside Latin-1, punctuation, arrows and box drawing):
  - Vite `index.html`: `<link rel="preload" href="<path to>/src/fonts/Monocraft-core.woff2" as="font" type="font/woff2" crossorigin>` (Vite rewrites the href to the hashed file; see `showcase/index.html`).
  - Any bundler: `import fontUrl from "@chocorot/lcdesign/fonts/Monocraft-core.woff2"` then `preload(fontUrl, { as: "font", type: "font/woff2", crossOrigin: "anonymous" })` from `react-dom` in the root layout.
- If the theme is user-chosen and saved, set `data-lcd-theme` and `data-lcd-mode` on `<html>` from a tiny inline script before first paint and give `html[data-lcd-mode]` `background-color: var(--lcd-bg)`, so the page is never drawn in the wrong colours (`showcase/index.html` does this).
- Theme switches are already instant (see design-rules.md, Motion); don't add your own transitions on `.lcd-root` containers.

## Next.js (chocorot-site)
- `next.config.ts`: `transpilePackages: ["@chocorot/lcdesign"]`.
- Import `@chocorot/lcdesign/lcd.css` once in the root layout (or from `globals.css` with `@import`).
- The components are client components (state, Radix). Use them from `"use client"` files or wrap the tree once.
- No Tailwind needed: styles are plain CSS classes prefixed `lcd-`. Tailwind classes for layout can sit next to them.
- next-themes: pass its `resolvedTheme` as `mode` (`"light" | "dark"`), or use `mode="system"`.

## Publishing
- GitHub Packages, scope `@chocorot`. Bump `version`, tag `vX.Y.Z` (must equal the version), CI publishes.
- Not published yet (0.1.0).
