# Components

All exported from `@chocorot/lcdesign`. Live demos and source: the showcase (`npm run dev`).

| Component | Built on | Notes |
| --- | --- | --- |
| `Button`, `IconButton`, `ButtonGroup` | button / Radix Slot | `variant` default/primary/ghost, `size` sm/md/lg, `isDefault` (second ring), `asChild` for links, `square`. `IconButton` requires `label`. |
| `Field` | label | Wraps a control with label, `hint`, `error`. |
| `Input`, `Textarea`, `Select` | native | `aria-invalid` gives a dashed border. Select is native for free keyboard/screen-reader support. |
| `Checkbox`, `Radio`, `RadioGroup`, `Switch` | native input | `indeterminate` on Checkbox. Switch is a checkbox with `role="switch"`. |
| `Slider` | native range | |
| `NumberStepper` | Button group + output | Controlled or uncontrolled; `digits` zero-pads. |
| `Progress` | div role=progressbar | Segmented (`segments`, default 10). |
| `Spinner`, `Skeleton` | | Spinner: 3 blinking pixels, role=status. |
| `Alert` | | `variant` info/warning/error by border + icon. |
| `Card`, `CardBody` | div / Slot | `interactive` (hover lift, press in), `flat`, `asChild`. |
| `Window`, `TitleBar` | section | Striped Mac title bar, close box when `onClose` is set. |
| `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | Radix Tabs | |
| `DropdownMenu*` | Radix DropdownMenu | Item `shortcut`. Content portals into the current screen. |
| `Menubar*` | Radix Menubar | App-style menus (File, Edit). For site links use `NavBar`. |
| `Collapse` | details/summary | Works without JS. Stack for an accordion. |
| `Dialog`, `DialogTrigger`, `DialogContent`, `DialogClose`, `DialogActions` | Radix Dialog | `title` required, optional `description`. |
| `Tooltip` | Radix Tooltip | Needs `LcdProvider` (it mounts the Radix provider). |
| `Toaster`, `toast()`, `dismissToast()` | module store | Mount one `Toaster`; `toast(message, durationMs)`; 0 = sticky. |
| `Badge`, `Tag`, `Kbd` | span / kbd | |
| `Heading`, `Text` | h1-h3 / p | `level` 1 (double), 2 (bold), 3 (muted). |
| `Separator` | hr | `variant` solid/dotted/dither, `orientation`. |
| `Table` | table | Wrapped in a horizontal scroll box. |
| `Breadcrumb`, `Pagination` | nav | Last breadcrumb is the current page. |
| `List`, `ListItem` | ul / button | `isCurrent` = inverted with a `>` cursor. |
| `NavBar`, `NavBrand`, `NavLink` | nav / a | Site navigation in the menubar look: `brand`, links (children), `end` slots, sticky by default. `NavLink isCurrent` = inverted, `aria-current="page"`. Use the same three slots on every page. |
| `Avatar` | span / img | Image shown pixelated and two-tone; else initials. |
| `CodeBlock`, `Code` | figure/pre, code | Line numbers, `highlightLines` (inverted), copy button, `maxHeight` in LCD px. No syntax colours (two-colour rule). |
| `PixelIcon` | svg | 7x7 bitmaps; `pixelIconNames` lists them. Add one as a bitmap in `src/icons/pixel-icon.tsx`. |

## Verified (2026-12-05)
Rendered in headless Chromium (desktop 1440, phone 390, light and dark), no console errors: themes, both screen types, buttons, toggles, code block, standalone mode. Opened and screenshotted: dialog, dropdown (and its toast), menubar, tooltip. Not yet checked in Safari or Firefox.
