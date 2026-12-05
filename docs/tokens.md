# Tokens

All in `src/styles/tokens.css`. Themes are repeated in `src/lib/themes.ts` (for the theme picker and types); `test/tokens.test.mjs` fails if the two differ.

## Themes (two colours each)

| Theme | Panel | Ink | Light mode | Dark mode |
| --- | --- | --- | --- | --- |
| green | `#a3c4a0` | `#0f2616` | dark green on pale green | pale green on dark green |
| blue | `#eef2ff` | `#2448d8` | blue on white | white on blue (classic 1602) |
| navy | `#9fb4ff` | `#0c1434` | navy on light blue | light blue on navy |
| amber | `#ffb12e` | `#1f1203` | brown on amber | amber on brown |
| mono | `#e9e6dc` | `#1b1b1b` | black on paper (classic Mac) | paper on black |

Decided 2026-12-05: green less yellow than the first prototype; dark mode = swap, not a separate palette; the old "blue dark" became Navy.

Custom theme: `<LcdProvider colors={{ panel: "#f2d7ee", ink: "#5b1048" }}>` (or on an `LcdScreen`). Run it through the same contrast rule.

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

## Size
- `--lcd-px`: one LCD pixel in real px. Registered with `@property` (`<length>`, inherits), so `round()` and container units resolve where it is set and children inherit plain px.
- `--lcd-text` = 8 LCD px, `--lcd-line` = 10 LCD px.
- `--lcd-response` = `160ms steps(3)`.

## Font
Monocraft regular and bold, `src/fonts/` (OFL 1.1, see `FONT-LICENSE.md`), loaded by `tokens.css` with relative urls. Bundlers (Vite, Next) copy them.
