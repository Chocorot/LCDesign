# Working on LCDesign (`@chocorot/lcdesign`)

## Documentation rule
- Docs live in `docs/`, split by area. Index: [`docs/README.md`](docs/README.md).
- Read the doc for the area before changing it. Update it in the same change.

## What this repo is
- The LCD / STN design for chocorot-site and anything else that wants the look.
- One React package (`src/`) plus a showcase site (`showcase/`, Vite, not published).
- No app logic, no app names in components.

## Rules that bite
- **Two colours per theme.** Every shade is mixed from `--lcd-bg` / `--lcd-on`. Never add a third colour.
- **Whole LCD pixels only.** Sizes are `calc(var(--lcd-px) * n)`. `test/sizes.test.mjs` fails on raw px in `components.css`.
- **Themes live twice** (`src/styles/tokens.css` and `src/lib/themes.ts`). `test/tokens.test.mjs` fails if they drift.
- **No transitions on containers or text.** Slow response is only for the interactive classes listed in `base.css`; theme and mode changes must stay instant (`use-instant-switch.ts`). See `docs/design-rules.md`, Motion.
- **Naming.** Public names spell it `LCD` (`LCDScreen`, `LCDThemeId`, `useLCD`); camelCase values start lowercase (`lcdThemes`). CSS classes, attributes and variables stay `lcd-` / `data-lcd-*` / `--lcd-*`.
- **Fonts are subset.** Change the core range in `scripts/subset-fonts.sh` and `tokens.css` together (`test/fonts.test.mjs`).
- **Overlays portal into `useLCD().portalContainer`**, never `document.body`, or they lose the theme and pixel size.
- **Form inputs are uncontrolled unless the app controls them.** Never pass `value`/`checked` without `onChange`: React locks them.
- `npm run check` must stay green. Before finishing UI work, also `npm run build:showcase` and look at screenshots (`scripts/screenshots.mjs`).

## Committing
Never run `git commit` or push. Stage the change, write the commit message in chat, and ask whether it was committed.

## Code style
- TypeScript strict, no `any`, explicit return types, interfaces for objects.
- Small single-purpose functions, early returns, no dead code.
