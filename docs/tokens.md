# Tokens

All in `src/styles/tokens.css`. Themes are repeated in `src/lib/themes.ts` (for the theme picker and types); `test/tokens.test.mjs` fails if the two differ.

## Themes (two colours each)

| Theme | Panel | Ink | Light mode | Dark mode |
| --- | --- | --- | --- | --- |
| green | `#9bbc0f` | `#222b18` | dark olive-black on olive green (classic pocket handheld) | olive green on dark olive |
| blue | `#e6f4ff` | `#0a3d91` | cobalt on white-blue | white-blue on deep cobalt (classic 16x2 backlit module) |
| navy | `#9fb4ff` | `#0c1434` | navy on light blue | light blue on navy |
| amber | `#ffb12e` | `#1f1203` | brown on amber | amber on brown |
| mono | `#e9e6dc` | `#1b1b1b` | black on paper (classic Mac) | paper on black |

Decided 2026-12-05: green less yellow than the first prototype; dark mode = swap, not a separate palette; the old "blue dark" became Navy.

Custom theme: `<LCDProvider colors={{ panel: "#f2d7ee", ink: "#5b1048" }}>` (or on an `LCDScreen`). Run it through the same contrast rule.

## Attributes
- `data-lcd-theme="green|blue|navy|amber|mono"` sets `--lcd-panel`, `--lcd-ink`.
- `data-lcd-mode="light|dark|system"` sets `--lcd-bg`, `--lcd-on` from them. `system` follows `prefers-color-scheme`.
- Every element with a theme also carries a mode attribute (the components write both), because custom properties are resolved where they are declared.

## Derived shades (on `[data-lcd-mode]`)

| Token | Value | Use |
| --- | --- | --- |
| `--lcd-bg` / `--lcd-on` | panel / ink (swapped in dark) | background / lit pixels |
| `--lcd-mid` | 65% on | muted and disabled text. 55% failed 3:1 on green and blue. |
| `--lcd-hover` | 12% on | hover background |
| `--lcd-ghost` | 7% on | unlit pixels on a screen |
| `--lcd-ghost-cell` | 16% on | off segments, skeletons |
| `--lcd-scrim` | 45% on, transparent | dialog dither |
| `--lcd-grid-strength` | 22% | dot-grid gaps over lit pixels. 55% turned dark pixels grey when zoomed out. |

`--lcd-bg`, `--lcd-on`, `--lcd-mid`, `--lcd-hover`, `--lcd-ghost`, `--lcd-ghost-cell` and `--lcd-grid` are registered with `@property` (`<color>`, inherits). Each `color-mix()` is then computed once on the `[data-lcd-mode]` element and children inherit a plain colour, instead of every `var()` use re-resolving the mix. A value that is not a colour is ignored (the property falls back to the inherited value).

## Size
- `--lcd-px`: one LCD pixel in real px. Registered with `@property` (`<length>`, inherits), so `round()` and container units resolve where it is set and children inherit plain px.
- `--lcd-text` = 8 LCD px, `--lcd-line` = 10 LCD px.
- `--lcd-response` = `160ms steps(3)`.

## Font
Monocraft regular and bold, `src/fonts/` (OFL 1.1, see `FONT-LICENSE.md`), loaded by `tokens.css` with relative urls. Bundlers (Vite, Next) copy them.

- Two files per weight. `Monocraft-core.woff2` / `Monocraft-Bold-core.woff2` (~16 KB each: Latin-1, punctuation, arrows, box drawing) are what a page normally downloads. The full files (~53 KB) carry the rest and are fetched only when a character outside the core range is on the page (`unicode-range`).
- Regenerate the core files with `scripts/subset-fonts.sh` (needs fonttools + brotli; see the script). `test/fonts.test.mjs` checks the script's range matches the `unicode-range` in `tokens.css`.
- `font-display: fallback`: if the font is slow, the system monospace stays instead of the text reflowing seconds later.
- Apps should preload the regular core file (`<link rel="preload" as="font" type="font/woff2" crossorigin>`); see `consuming.md`.
- `code`, `kbd`, `pre`, `samp` inside `.lcd-root` inherit the font (browsers default them to `monospace`, which showed code blocks in Courier).
