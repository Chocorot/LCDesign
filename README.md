<img src="docs/logo.svg" width="72" height="72" alt="LCDesign logo: a smiling face on a small LCD screen" />

# LCDesign (`@chocorot/lcdesign`)

A React UI kit that looks like an STN LCD panel: a 1602 character display, a
Game Boy, a classic 1-bit Macintosh. Two-colour themes, a real pixel grid,
Monocraft type.

- **Themes:** Green, Blue, Navy, Amber, Mono, or your own two colours. Dark
  mode swaps the two colours, like a reversed LCD.
- **Two ways to use it:** components straight on a page (the "standalone"
  LCD look), or inside an `LCDScreen`: a panel with a dot grid and unlit
  ghost pixels, either a fixed resolution (160x144) or auto-sized to the
  device.
- **Components:** buttons, inputs, select, checkbox, radio, switch, slider,
  stepper, tabs, dropdown, menubar, collapse, cards, window, dialog, tooltip,
  toast, alert, progress, spinner, skeleton, badge, tag, kbd, table,
  breadcrumb, pagination, list, nav bar, avatar, image (direct, colour LCD, dithered mono), separator, code block, pixel
  icons.

```tsx
import { LCDProvider, LCDScreen, Button } from "@chocorot/lcdesign"
import "@chocorot/lcdesign/lcd.css"

<LCDProvider theme="green" mode="system">
  <LCDScreen width={160} height={144} scale="fit-width">
    <Button isDefault>Start</Button>
  </LCDScreen>
</LCDProvider>
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Showcase site: home page plus a docs page per component, with live demo, code and props (Vite). |
| `npm run check` | Contrast of every theme, tests, typecheck. Must stay green. |
| `npm run build:showcase` | Production build of the showcase into `showcase/dist`. |
| `node scripts/screenshots.mjs <dir> [route ...]` | Screenshots of the built showcase, light + dark, desktop + phone. |
| `node scripts/favicon-png.mjs` | Regenerates the showcase PNG favicon and iOS touch icon from `showcase/public/favicon.svg`. |
| `node scripts/og-image.mjs` | Regenerates the 1200x630 Open Graph preview image (`showcase/public/og-image.png`). |

Docs: [`docs/README.md`](docs/README.md). Rules first: [`docs/design-rules.md`](docs/design-rules.md).

Install: `npm i @chocorot/lcdesign radix-ui` (React 19). Source-only package (no build step); see [`docs/consuming.md`](docs/consuming.md).

Showcase: https://lcdesign.chocorot.net/

License: code MIT ([`LICENSE`](LICENSE)); Monocraft fonts SIL OFL 1.1 ([`src/fonts/FONT-LICENSE.md`](src/fonts/FONT-LICENSE.md)).
