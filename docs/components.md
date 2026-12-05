# Components

All exported from `@chocorot/lcdesign`. Live demos and source: the showcase (`npm run dev`).

| Component | Built on | Notes |
| --- | --- | --- |
| `Button`, `IconButton`, `ButtonGroup` | button / Radix Slot | `variant` default/primary/ghost, `size` sm/md/lg, `isDefault` (second ring), `asChild` for links, `square`. `IconButton` requires `label`. |
| `Field` | label | Wraps a control with label, `hint`, `error`. |
| `Input`, `Textarea`, `Select` | native | `aria-invalid` gives a dashed border. Select is native for free keyboard/screen-reader support. |
| `Checkbox`, `Radio`, `RadioGroup`, `Switch` | native input | Checkbox: `indeterminate`, `mark` fill (inner square, default) / check / cross (classic Mac X), drawn with the 7x7 `check` / `close` bitmaps over the box. Switch is a checkbox with `role="switch"`. |
| `Slider` | native range | `variant` fader (1 px track, default) / fill (track filled up to the knob) / segments (blocks lit up to the value, snapped to whole blocks). `thumb` fader / block / bar / round (13x13 pixel ring with a dot and a 1 px gap so it sits cleanly on a filled track) / none; default by variant. Custom knob size: `--lcd-slider-thumb-w` / `-h` in LCD px. fill and segments read `--lcd-slider-value`, which the component updates on input without a React render. |
| `NumberStepper` | Button group + output | Controlled or uncontrolled; `digits` zero-pads. |
| `Progress` | div role=progressbar | Segmented (`segments`, default 10). |
| `Spinner`, `Skeleton` | | Spinner: 3 blinking pixels, role=status. |
| `Alert` | | `variant` info/warning/error by border + icon. |
| `Card`, `CardBody` | div / Slot | `interactive` (hover lift, press in), `flat`, `asChild`. |
| `Window`, `TitleBar` | section | Striped Mac title bar, close box when `onClose` is set. |
| `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | Radix Tabs | |
| `DropdownMenu*` | Radix DropdownMenu | Item `shortcut`. Content portals into the current screen. |
| `Menubar*` | Radix Menubar | App-style menus (File, Edit). For site links use `NavBar`. `size` sm / md / lg = 10 / 16 / 20 px tall items (default md, the height of a md Button); finer with `--lcd-menubar-pad-y` / `-x` in LCD pixels. `variant` line (default) / box / inverted. `openOn` click (default) / hover: in hover mode menus open on mouse hover (150 ms grace to cross to the menu), a trigger's `onClick` runs on click and closes the menu, and touch and keyboard behave as in click mode. `MenubarMenu` gets a generated `value` when none is given. |
| `Collapse` | details/summary | Works without JS. Stack for an accordion. |
| `Dialog`, `DialogTrigger`, `DialogContent`, `DialogClose`, `DialogActions` | Radix Dialog | `title` required, optional `description`. |
| `Tooltip` | Radix Tooltip | Needs `LCDProvider` (it mounts the Radix provider). |
| `Toaster`, `toast()`, `dismissToast()` | module store | Mount one `Toaster` (`position`: top/bottom + left/center/right, default bottom-right). `toast(message, { duration, position })`; `duration: 0` = sticky; `position` overrides the Toaster for one toast. Newest is nearest the edge. |
| `Badge`, `Tag`, `Kbd` | span / kbd | |
| `Heading`, `Text` | h1-h3 / p | `level` 1 (double), 2 (bold), 3 (muted). |
| `Separator` | hr | `variant` solid/dotted/dither, `orientation`. |
| `Table` | table | Wrapped in a horizontal scroll box. |
| `Breadcrumb`, `Pagination` | nav | Last breadcrumb is the current page. |
| `List`, `ListItem` | ul / button | `isCurrent` = inverted with a `>` cursor. |
| `NavBar`, `NavBrand`, `NavLink` | nav / a / Radix Slot | Site navigation in the menubar look: `brand`, links (children), `end` slots, sticky by default, same `size` and `variant` as `Menubar`. `collapse="auto"` (default): under 32em of bar width (256 LCD px at the default text size) the links fold into a Menu button (native `<details>`, `menuLabel` sets its text); the `end` slot stays in the bar. It is a container query on the `<nav>`, so it follows the bar's width, not the window: a narrow column or a phone-width preview collapses too. A picked link or Esc closes the menu. `collapse="never"` keeps the links. `Menubar` never collapses (app menus). `NavLink isCurrent` = inverted, `aria-current="page"`. `asChild` on `NavBrand` / `NavLink` wraps a router link (Next.js `Link`) instead of a bare `<a>`. Use the same three slots on every page. |
| `Avatar` | span / img | Image shown pixelated and two-tone; else initials. |
| `LCDImage` | span + img / canvas / CSS mask | `mode` direct/color/mono. See below. |
| `CodeBlock`, `Code` | figure/pre, code | Line numbers, `highlightLines` (inverted), copy button, `maxHeight` in LCD px. No syntax colours (two-colour rule). |
| `PixelIcon` | svg | 7x7 bitmaps; `pixelIconNames` lists them (UI: caret, check, close, plus, minus, gear, alert, info, copy, menu, search, arrows, user, heart, sun, moon, home, external, refresh, globe, star, play, trash, sound, download, upload, code). No brand logos: name the service in text. Add one as a bitmap in `src/icons/pixel-icon.tsx`. |

## LCDImage
```tsx
<LCDImage src={url} alt="Sunset" width={96} height={64} mode="mono" />
<LCDImage src={url} alt="" width="fill" aspectRatio={3} mode="color" />
```
- **Modes** (decided 2026-12-05):
  - `direct`: the picture as is when standalone (a lazy `<img>`). Inside an `LCDScreen` it is drawn on the screen's pixels, the same as `color`, because a screen can only show its own pixels.
  - `color`: a colour LCD. Always drawn in LCD cells: redrawn at `width` x `height` LCD pixels on a small canvas, scaled up with `image-rendering: pixelated`. It looks the same standalone and in a screen.
  - `mono`: a two-colour LCD, also always in LCD cells. Greys become a dither pattern: `dither` `atkinson` (default, classic 1-bit Mac), `bayer` (ordered 4x4), or `none` (plain threshold). `threshold` (0-1, default 0.5) moves the split; higher means more ink.
- **Dot grid.** Outside a screen, `color` and `mono` draw their own dot grid with the screen's rule (on at 3+ real px per LCD pixel, `src/lib/grid.ts`), so they match a screen. Inside a screen, the screen's grid covers them.
- **Mono stays a positive in dark mode.** It is painted as `--lcd-panel` with `--lcd-ink` through a 1-bit CSS mask, so dark parts of the photo stay dark (no hardware-style negative). In dark mode it shows as a light picture on the dark page.
- **Size.** `width` is LCD pixels or `"fill"` (the parent's width, rounded down to whole LCD pixels). Give `height` or `aspectRatio` (the types require one). The box has its size before the image loads, so there is no layout shift. `fit` cover/contain works like `object-fit` in every mode.
- **Performance.**
  - LCD cells start only when the image is within 200 px of the viewport.
  - The work is one `drawImage` at the LCD size, plus the dither for mono: under 1 ms per canvas step at 4x CPU throttle for 96x64.
  - Results are cached per src, size, mode and dither (32 entries), so going back to a page is instant.
  - Theme and mode switches run no JS: the mask is recoloured by CSS.
  - Processing is capped at 640x480 LCD pixels.
- **Cross-origin images** are read with `crossOrigin="anonymous"`, so the server must send CORS headers. If the image cannot be loaded or read, the cells fall back to the plain `<img>` and set `data-lcd-image-fallback="error"`; a new `src` tries again.
- **Accessibility.** `alt` is required; `""` marks a decorative image (`aria-hidden`). LCD cells render `role="img"` with `aria-label`.
- **Code.** `src/ui/image.tsx` (component), `src/lib/image-pipeline.ts` (load, crop, cache), `src/lib/dither.ts` (pure maths, tested by `test/dither.test.mjs`).
- **Avatar vs LCDImage.** Avatar's two-tone look is a CSS filter: fine for a small face, but greys are not dithered. Use LCDImage for real pictures.

## Verified (2026-12-05)
Rendered in headless Chromium (desktop 1440, phone 390, light and dark), no console errors: themes, both screen types, buttons, toggles, code block, standalone mode. Opened and screenshotted: dialog, dropdown (and its toast), menubar, tooltip. Not yet checked in Safari or Firefox.
