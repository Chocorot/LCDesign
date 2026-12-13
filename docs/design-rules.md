# Design rules

The look: an STN LCD panel (1602, Game Boy) drawn with classic 1-bit Mac UI
(pixel borders, corner pixels removed, striped title bars, dithering), in
Monocraft.

## Colour
- **A theme is two colours: panel and ink.** Light mode = ink pixels on the panel. Dark mode swaps them (a reversed LCD). There is no third colour.
- Every other shade is mixed from the two (`tokens.md`): muted text, hover, ghost pixels, scrim.
- Meaning never comes from colour (there is none to spare). Use shape: border weight, dashed border, icon, inversion.
  - Selected / active / pressed = inverted (ink background, panel text).
  - Alert variants: info = 1 px border, warning = 2 px, error = 2 px dashed, each with its own icon.
  - Invalid input = dashed border.
- Contrast: ink vs panel at least 4.5:1, muted at least 3:1, in both modes. `npm run contrast` checks every theme.

## Pixels
- Everything sits on the LCD pixel grid: sizes are whole multiples of `--lcd-px`.
- Borders are 1 LCD pixel. Shadows are hard, 2 LCD pixels down-right, no blur.
- Buttons lose their 4 corner pixels (`.lcd-corners`). The default button gets a second ring instead and stays square (clip-path would cut the ring off).
- Pictures use `LCDImage`: `mono` (two colours, dithered) or `color` (colour LCD cells) look the same everywhere; `direct` is only a plain picture outside a screen. Never smooth-scale a picture inside a screen.
- No smooth icons (lucide etc.). Use `PixelIcon` (7x7 bitmaps) or draw a new bitmap.
- An icon next to text is centred on it: its container is `inline-flex` + `align-items: center` with a 2-3 LCD px gap (buttons, menubar / NavBar triggers, menu summary). Inline, a `PixelIcon` sits on the text baseline and looks too high.
- Text: Monocraft 8 LCD px on a 10 px line. Heading 1 is double size; heading 2 is bold; heading 3 is muted. No other sizes (non-integer scaling blurs the glyphs).

## Motion
- Only one motion: **slow pixel response** (colour changes in 3 steps over 160 ms), plus the blinking spinner.
- Slow response is only on controls that change state under the pointer (button, check, radio, tab, menu and list items, menubar trigger, close box, copy, collapse summary, interactive card), listed in `base.css`. Never put it on containers or text: inherited colour restarts every child's transition, so a theme change runs hundreds of them and text lags behind backgrounds (measured 2026-12-05: 465-607 transitions per switch).
- Theme and mode changes are **instant and whole-panel**, like a real LCD. `LCDProvider` and `LCDScreen` add `.lcd-switching` (all transitions off) for one frame when theme, mode or colours change, or the OS flips dark mode under `mode="system"` (`src/lib/use-instant-switch.ts`). A new themed root must call `useInstantThemeSwitch` too.
- Hover lift on interactive cards moves 1 LCD pixel; press moves 2. No easing curves, no springs.
- `prefers-reduced-motion` turns all of it off. `response={false}` on a provider or screen turns it off locally.

## Accessibility
- Real elements: `<button>`, `<input>`, native `<select>`, `<details>`. Menus, tabs, dialog and tooltip use Radix for keyboard and ARIA.
- Focus ring: 1 LCD px dashed outline, everywhere.
- Icon-only buttons need a label (`IconButton` requires one).
- Touch targets: on `pointer: coarse` menu and list rows and menubar / NavBar items grow to 22 LCD px (44 CSS px on a phone, the usual finger minimum); 32 CSS px was still too small to hit on the site's phone nav. Desktop keeps 10-16 LCD px. Menus cap at Radix's available height and scroll, so a long menu with tall rows stays on screen.
- `size="flow"` screens use `overflow: clip`, not `hidden`: hidden makes the screen a scroll container, and a sticky NavBar inside then sticks to the screen and scrolls away with the page. Pair `overflow: clip` with `min-width: 0` and `max-width: 100%` so a flow screen inside a grid or flex parent cannot expand past the viewport to its `min-content` width.
- Nested screens are flattened into the outer one (one glass, one grid; see `screen.md`). Don't give a nested screen its own grid layer or measuring.
- Screens isolate their stacking (`isolation: isolate` on `.lcd-screen`). Never let a screen's glass or z-indexes reach outside it; anything a screen draws must stay inside its own box.
