# Using the package in an app

Source-only package (TS/TSX + CSS, no build). The app's bundler compiles it.

## Install
`npm i @chocorot/lcdesign radix-ui` (React 19 is a peer). Public on npmjs, no `.npmrc` or token needed.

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
Verified 2026-12-05 with Next 16.2 (Turbopack), App Router, linked as `file:../LCDesign`.
- `next.config.ts`: `transpilePackages: ["@chocorot/lcdesign"]`.
- Linked package (`file:` / `npm link`): set `turbopack.root` to the folder that holds both repos, or Turbopack won't resolve files outside the app. No React aliases are needed: the App Router bundles its own React, so LCDesign's `node_modules/react` is never loaded.
- Import `@chocorot/lcdesign/lcd.css` once in the root layout, from TS (not with `@import` in a Tailwind CSS file, which doesn't rebase the font urls).
- Server components can import the package. Modules with hooks, context or internal handlers carry `"use client"` (provider, screen, menus, dialog, toast, tooltip, choice, slider, image, code block, number stepper, `useLCD`); pure ones (`Heading`, `Text`, `Card`, `Window`, `Button`, `PixelIcon`, ...) render on the server with no JS. Keep that split when adding a component.
- Font preload: `import fontUrl from "@chocorot/lcdesign/fonts/Monocraft-core.woff2"` works without config (Turbopack treats `.woff2` as an asset; declare `*.woff2` as a `string` module for TS). **Don't** add a `turbopack.rules` `'*.woff2': { type: 'asset' }` rule: it makes the CSS font urls 404.
- Saved theme with SSR: the provider and screen are server-rendered with the default theme, so a script on `<html>` alone is not enough. Render an inline script as the screen's first child that sets `data-lcd-theme` / `data-lcd-mode` on `<html>`, the screen and the provider, and pass `suppressHydrationWarning` to `LCDProvider` (spread to its div) and `LCDScreen`. chocorot-site: `src/lib/display-settings.ts`.
- Tailwind v4: `@theme inline { --spacing: var(--lcd-px); }` makes `p-4` four LCD pixels. lcd.css is unlayered, so it beats Tailwind utilities on the same element.
- Not using next-themes: theme and mode are LCD settings, not a `.dark` class.

## Publishing
- npmjs.com, public, scope `@chocorot` (the npm user `chocorot` owns it; no org).
- Release: `npm version patch|minor|major` (bumps and tags `vX.Y.Z`), then `git push && git push --tags`. CI checks that the tag equals the version and runs `npm stage publish`.
- Staged, not direct: the trusted publisher on npmjs.com (package Settings > Trusted Publisher: repo `Chocorot/LCDesign`, workflow `ci.yml`) only allows staging, so CI can never put a version live on its own. Approve it with 2FA in the Staged Packages tab on npmjs.com, or `npm stage list` then `npm stage approve <stage-id>` (these need a human login, not OIDC). No `NPM_TOKEN` secret. Needs npm >= 11.15.0, so the job runs Node 24 and updates npm.
- `npm publish` from CI fails with `403 OIDC permission denied`: the trusted publisher has no direct-publish permission (by design). A connection can't be edited; to allow direct publish, delete and recreate it.
- `0.0.0-stage` on the registry is npm's placeholder from the first staging of a new package.
- `publishConfig.provenance` is on: provenance is only generated from a public repo in CI. A local `npm publish` must pass `--provenance=false`.
- A trusted publisher can only be attached to a package that exists, so the very first version was published by hand: `npm login`, then `npm publish --provenance=false` from a clean working tree (a local publish packs uncommitted edits too).
- `prepublishOnly` runs `npm run check`.
