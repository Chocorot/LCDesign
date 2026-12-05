# Using the package in an app

Source-only package (TS/TSX + CSS, no build). The app's bundler compiles it.

## Install
1. `.npmrc`: `@chocorot:registry=https://npm.pkg.github.com` plus a read token line (never commit the token).
2. `npm i @chocorot/lcdesign radix-ui` (React 19 is a peer).

## Vite
Works as is:
```ts
import "@chocorot/lcdesign/lcd.css"
import { LcdProvider } from "@chocorot/lcdesign"
```

## Next.js (chocorot-site)
- `next.config.ts`: `transpilePackages: ["@chocorot/lcdesign"]`.
- Import `@chocorot/lcdesign/lcd.css` once in the root layout (or from `globals.css` with `@import`).
- The components are client components (state, Radix). Use them from `"use client"` files or wrap the tree once.
- No Tailwind needed: styles are plain CSS classes prefixed `lcd-`. Tailwind classes for layout can sit next to them.
- next-themes: pass its `resolvedTheme` as `mode` (`"light" | "dark"`), or use `mode="system"`.

## Publishing
- GitHub Packages, scope `@chocorot`. Bump `version`, tag `vX.Y.Z` (must equal the version), CI publishes.
- Not published yet (0.1.0).
