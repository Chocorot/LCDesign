# LCDProvider and LCDScreen

## LCDProvider
Root of every LCD UI. Writes `data-lcd-theme`, `data-lcd-mode`, `--lcd-px` (default 2px) and is the portal target for overlays used outside a screen. Also mounts the Radix tooltip provider.

```tsx
<LCDProvider theme="green" mode="system" pixelSize={2}>...</LCDProvider>
```

Components directly inside it are the **standalone** LCD look: LCD colours and borders, no dot grid.

## LCDScreen
The panel: ghost pixels plus a dot grid, and its own `--lcd-px`. Components inside draw in its pixels. Inherits theme and mode; can override either (`theme`, `mode`, `colors`).

| size | Props | Resolution | Use |
| --- | --- | --- | --- |
| `fixed` (default) | `width`, `height`, `scale` (number) | fixed | a 160x144 handheld at a known scale |
| `fixed` | `scale="fit"` | fixed, largest whole scale that fits the parent (parent needs a height) | a device mockup in a box |
| `fixed` | `scale="fit-width"` | fixed, fits the parent's width | a device mockup in a column |
| `fill` | `pixelSize` | parent size / pixel size, rounded down | a panel filling a sized box |
| `flow` | `pixelSize` | width / pixel size; height from content | a whole-site LCD (page scrolls) |

### How sizing works (no JS)
- Fit modes: the screen sits in `.lcd-screen-fit` (`container-type`, `min-width: 0`), and sets `--lcd-px: round(down, min(100cqw / cols, 100cqh / rows), 1px)`.
- fill/flow: `width: round(down, 100%, var(--lcd-px))` inside `@supports (width: round(down, 100%, 1px))` (so browsers without mixed `%`/length `round()` keep `width: 100%` instead of treating `var(--lcd-px)` as IACVT `auto`), so the right edge lands on a whole pixel.
- flow screens set `min-width: 0` and `max-width: 100%` (and `min-width: 0` on `.lcd-screen__content`): `overflow: clip` keeps sticky nav working, but unlike `overflow: hidden` it does not zero out a grid/flex item's automatic minimum size, so without `min-width: 0` wide children (like `CodeBlock`) blew the screen out past the phone viewport and kept `NavBar` wider than its `32em` collapse breakpoint.
- All of this is correct on first paint and on the server. The first prototype measured with JS and rendered empty where scripts did not run.

### Dot grid
- `grid="auto"` (default): on when one LCD pixel is 3+ real px. Smaller than that, a 1 px gap is a third or more of each pixel and the colours go grey. Fit modes measure the pixel size after mount (on during SSR).
- `grid="on" | "off"`, `gridStrength` (0-100, default 22).
- The grid sits above everything in the screen (z-index 100), overlays included: it is part of the glass.
- Each screen is its own stacking context (`isolation: isolate`), so the glass and overlays portaled into it (z-index 60) stack above the screen's content only, never above the page around it. Before this, a screen scrolling under a sticky nav (z-index 40) drew its dot grid on top of the nav (seen with the showcase theme cards in Plain look, 2026-12-05). A menu that overflows a screen therefore stacks with the screen, not the page: positioned page elements later in the DOM with z-index above 0 can cover it.

### Nested screens (flattened)
A screen inside another screen (a handheld on an LCD-look site, a themed preview card) is drawn on the outer screen's glass, not with a second glass of its own:
- No own dot grid: `.lcd-screen .lcd-screen::after { content: none }`. The outer grid (z-index 100) already covers it; a second one darkened the gaps twice and added a full-size paint layer per screen (measured 2026-12-05: 14 of 14 nested screens on the showcase home drew their own grid, now 0). Under a grid-off outer screen the inner one is flat too, so the outer `grid` decides for everything inside. CSS only, so it is right on the first frame.
- Its own `grid` prop is ignored while nested (no `data-lcd-grid`, `data-lcd-nested` instead), and it does not measure itself for `grid="auto"` (no ResizeObserver).
- Theme-switch work (`.lcd-switching` freeze, the OS dark-mode listener) runs only in screens that set their own `theme`, `colors` or `mode`; others are covered by the provider or outer screen (showcase home: 13 dark-mode listeners down to 3). Switching still runs 0 transitions.
- It keeps its own ghost pixels, theme, `--lcd-px` and portal target (a dialog in a fixed inner screen stays inside it).

### SSR with a saved theme
`suppressHydrationWarning` on `LCDScreen` (and on `LCDProvider`, which spreads it to its div) is for apps whose pre-paint script rewrites `data-lcd-theme` / `data-lcd-mode` before hydration; see `consuming.md`, Next.js.

### Overlays inside a screen
- Dialog and toast stay inside `fixed` and `fill` screens (`position: absolute`). In `flow` screens and outside screens they cover the viewport.
- Menus and tooltips portal into the screen and are positioned against the viewport (they can overflow the panel).

## useLCD / useLCDResolution
- `useLCD()`: `{ theme, mode, portalContainer, screen }` of the nearest provider or screen.
- `useLCDResolution()`: live `{ cols, rows, pixelSize }` of the nearest screen (ResizeObserver), null until measured.
