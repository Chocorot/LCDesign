// Props tables for the docs pages. Keep in step with the components in ../../src.

export interface PropRow {
  name: string
  type: string
  defaultValue: string
  description: string
}

export interface ComponentApi {
  component: string
  props: readonly PropRow[]
}

const lcdScreenShared: readonly PropRow[] = [
  { name: "theme / colors / mode", type: "theme id / {panel, ink} / mode", defaultValue: "inherited", description: "Override the provider's theme for this screen." },
  { name: "grid", type: '"auto" | "on" | "off"', defaultValue: '"auto"', description: "Dot grid; auto = on at 3+ real px per pixel." },
  { name: "gridStrength", type: "number", defaultValue: "22", description: "Gap strength over lit pixels, 0-100." },
  { name: "label", type: "string", defaultValue: "-", description: "Accessible name of the screen region." },
  { name: "suppressHydrationWarning", type: "boolean", defaultValue: "false", description: "SSR: a pre-paint script rewrites the theme attributes." },
]

export const apiByPage: Readonly<Record<string, readonly ComponentApi[]>> = {
  themes: [
    {
      component: "LCDProvider",
      props: [
        { name: "theme", type: '"green" | "blue" | "navy" | "amber" | "mono"', defaultValue: '"green"', description: "Built-in theme." },
        { name: "colors", type: "{ panel: string; ink: string }", defaultValue: "-", description: "Custom two-colour theme." },
        { name: "mode", type: '"light" | "dark" | "system"', defaultValue: '"system"', description: "Dark swaps the two colours." },
        { name: "pixelSize", type: "number", defaultValue: "2", description: "Real px per LCD pixel outside screens." },
        { name: "response", type: "boolean", defaultValue: "true", description: "Slow stepped colour changes." },
      ],
    },
  ],
  icons: [
    {
      component: "PixelIcon",
      props: [
        { name: "name", type: "PixelIconName", defaultValue: "-", description: "One of pixelIconNames." },
        { name: "label", type: "string", defaultValue: "-", description: "Accessible name; without it the icon is decorative." },
      ],
    },
  ],
  "screen-fixed": [
    {
      component: "LCDScreen (fixed)",
      props: [
        { name: "width / height", type: "number", defaultValue: "-", description: "Resolution in LCD pixels." },
        { name: "scale", type: 'number | "fit" | "fit-width"', defaultValue: "inherited", description: "Real px per pixel, or the largest whole scale that fits." },
        ...lcdScreenShared,
      ],
    },
  ],
  "screen-auto": [
    {
      component: "LCDScreen (auto)",
      props: [
        { name: "size", type: '"fill" | "flow"', defaultValue: "-", description: "fill = parent box; flow = full width, height from content." },
        { name: "pixelSize", type: "number", defaultValue: "inherited", description: "Real px per LCD pixel." },
        ...lcdScreenShared,
      ],
    },
    { component: "useLCDResolution()", props: [{ name: "returns", type: "{ cols, rows, pixelSize } | null", defaultValue: "-", description: "Live size of the nearest screen." }] },
  ],
  buttons: [
    {
      component: "Button",
      props: [
        { name: "variant", type: '"default" | "primary" | "ghost"', defaultValue: '"default"', description: "Primary is inverted; ghost has no border." },
        { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Height 12 / 16 / 20 LCD px." },
        { name: "isDefault", type: "boolean", defaultValue: "false", description: "Second ring: the default action." },
        { name: "asChild", type: "boolean", defaultValue: "false", description: "Style the child (a link) as a button." },
        { name: "square", type: "boolean", defaultValue: "false", description: "Keep the corner pixels." },
      ],
    },
    { component: "IconButton", props: [{ name: "label", type: "string", defaultValue: "required", description: "aria-label and title." }] },
  ],
  inputs: [
    {
      component: "Field",
      props: [
        { name: "label", type: "ReactNode", defaultValue: "required", description: "Label text." },
        { name: "hint", type: "ReactNode", defaultValue: "-", description: "Muted help text." },
        { name: "error", type: "ReactNode", defaultValue: "-", description: "Error text, announced with role=alert." },
      ],
    },
    { component: "Input / Textarea / Select", props: [{ name: "...", type: "native props", defaultValue: "-", description: "aria-invalid draws a dashed border." }] },
  ],
  toggles: [
    {
      component: "Checkbox / Radio / Switch",
      props: [
        { name: "label", type: "ReactNode", defaultValue: "-", description: "Text next to the control." },
        { name: "indeterminate", type: "boolean", defaultValue: "false", description: "Checkbox only." },
        { name: "mark", type: '"fill" | "check" | "cross"', defaultValue: '"fill"', description: "Checkbox only: inner square, tick, or Mac-style X." },
        { name: "...", type: "native input props", defaultValue: "-", description: "Use defaultChecked unless you control it." },
      ],
    },
  ],
  slider: [
    {
      component: "Slider",
      props: [
        { name: "variant", type: '"fader" | "fill" | "segments"', defaultValue: '"fader"', description: "Track style: plain line, filled up to the knob, or lit blocks." },
        { name: "thumb", type: '"fader" | "block" | "bar" | "round" | "none"', defaultValue: "per variant", description: "Knob shape (fader / block / none by variant)." },
        { name: "--lcd-slider-thumb-w / -h", type: "CSS var, LCD px", defaultValue: "by thumb", description: "Custom knob size via style or class." },
        { name: "...", type: "native range props", defaultValue: "-", description: "min, max, step, value / defaultValue." },
      ],
    },
    {
      component: "NumberStepper",
      props: [
        { name: "label", type: "string", defaultValue: "required", description: "Names the group and both buttons." },
        { name: "value / defaultValue", type: "number", defaultValue: "0", description: "Controlled or uncontrolled." },
        { name: "min / max / step", type: "number", defaultValue: "-", description: "Range and step." },
        { name: "digits", type: "number", defaultValue: "2", description: "Zero-pad the shown value." },
      ],
    },
  ],
  dialog: [
    {
      component: "DialogContent",
      props: [
        { name: "title", type: "ReactNode", defaultValue: "required", description: "Title bar text." },
        { name: "description", type: "ReactNode", defaultValue: "-", description: "First line of the body; read by screen readers." },
        { name: "closeLabel", type: "string", defaultValue: '"Close"', description: "Close box label." },
      ],
    },
  ],
  dropdown: [
    {
      component: "DropdownMenuItem",
      props: [
        { name: "shortcut", type: "ReactNode", defaultValue: "-", description: "Right-aligned hint." },
        { name: "onSelect", type: "(event) => void", defaultValue: "-", description: "Runs on click or Enter." },
        { name: "disabled", type: "boolean", defaultValue: "false", description: "Greyed and skipped." },
      ],
    },
  ],
  menubar: [
    {
      component: "Menubar / NavBar",
      props: [
        { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Item height: 10, 16 or 20 LCD pixels. Finer: --lcd-menubar-pad-y / -x." },
        { name: "variant", type: '"line" | "box" | "inverted"', defaultValue: '"line"', description: "Rule under the bar, framed with a shadow, or an ink bar." },
        { name: "openOn", type: '"click" | "hover"', defaultValue: '"click"', description: "Menubar only. hover: menus open on mouse hover; a trigger's onClick runs on click and closes the menu." },
      ],
    },
    { component: "MenubarItem", props: [{ name: "shortcut", type: "ReactNode", defaultValue: "-", description: "Right-aligned hint." }] },
  ],
  tooltip: [
    {
      component: "Tooltip",
      props: [
        { name: "content", type: "ReactNode", defaultValue: "required", description: "Tooltip text." },
        { name: "side", type: '"top" | "right" | "bottom" | "left"', defaultValue: '"top"', description: "Preferred side." },
      ],
    },
  ],
  toast: [
    {
      component: "toast(message, options)",
      props: [
        { name: "message", type: "ReactNode", defaultValue: "required", description: "What to show." },
        { name: "options.duration", type: "number", defaultValue: "4000", description: "ms; 0 = stays until dismissed." },
        { name: "options.position", type: "ToastPosition", defaultValue: "Toaster's", description: "Show this toast somewhere else." },
      ],
    },
    {
      component: "Toaster",
      props: [
        { name: "position", type: '"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"', defaultValue: '"bottom-right"', description: "Default position. Newest toast is nearest the edge." },
        { name: "label / closeLabel", type: "string", defaultValue: '"Notifications" / "Dismiss"', description: "Region name and close button label." },
      ],
    },
  ],
  tabs: [
    {
      component: "Tabs",
      props: [
        { name: "defaultValue / value", type: "string", defaultValue: "-", description: "Active tab." },
        { name: "onValueChange", type: "(value) => void", defaultValue: "-", description: "Controlled mode." },
      ],
    },
  ],
  navbar: [
    {
      component: "NavBar",
      props: [
        { name: "brand / children / end", type: "ReactNode", defaultValue: "-", description: "Left, middle (NavLinks) and right slots." },
        { name: "collapse", type: '"auto" | "never"', defaultValue: '"auto"', description: "auto: under 32em (256 LCD px) of bar width the links move into a Menu button. Follows the bar's width, not the window's." },
        { name: "menuLabel", type: "string", defaultValue: '"Menu"', description: "Text of the Menu button." },
        { name: "sticky", type: "boolean", defaultValue: "true", description: "Stick to the top while the page scrolls." },
        { name: "size / variant", type: "as Menubar", defaultValue: '"md" / "line"', description: "Same look options as Menubar." },
      ],
    },
    { component: "NavLink", props: [{ name: "isCurrent", type: "boolean", defaultValue: "false", description: "Inverted, aria-current=\"page\"." }, { name: "asChild", type: "boolean", defaultValue: "false", description: "Wrap a router link (Next.js Link)." }] },
  ],
  navigation: [
    {
      component: "Pagination",
      props: [
        { name: "page / pageCount", type: "number", defaultValue: "required", description: "Current page and total." },
        { name: "onPageChange", type: "(page) => void", defaultValue: "required", description: "Called with the new page." },
        { name: "siblings", type: "number", defaultValue: "1", description: "Pages shown each side." },
      ],
    },
    { component: "Breadcrumb", props: [{ name: "items", type: "{ label, href? }[]", defaultValue: "required", description: "Last item is the current page." }] },
  ],
  collapse: [{ component: "Collapse", props: [{ name: "title", type: "ReactNode", defaultValue: "required", description: "Summary line." }, { name: "open", type: "boolean", defaultValue: "false", description: "Start open." }] }],
  cards: [
    {
      component: "Card",
      props: [
        { name: "interactive", type: "boolean", defaultValue: "false", description: "Lift on hover, press in on click." },
        { name: "flat", type: "boolean", defaultValue: "false", description: "No pixel shadow." },
        { name: "asChild", type: "boolean", defaultValue: "false", description: "Render a link or button as the card." },
      ],
    },
    { component: "Window", props: [{ name: "title", type: "ReactNode", defaultValue: "required", description: "Title bar text." }, { name: "onClose", type: "() => void", defaultValue: "-", description: "Shows a close box." }] },
  ],
  feedback: [
    {
      component: "Progress",
      props: [
        { name: "value / max", type: "number", defaultValue: "- / 100", description: "Progress." },
        { name: "segments", type: "number", defaultValue: "10", description: "Number of LCD segments." },
        { name: "label", type: "string", defaultValue: "required", description: "Accessible name." },
      ],
    },
    { component: "Alert", props: [{ name: "variant", type: '"info" | "warning" | "error"', defaultValue: '"info"', description: "Border weight and icon, not colour." }] },
  ],
  image: [
    {
      component: "LCDImage",
      props: [
        { name: "src / alt", type: "string", defaultValue: "-", description: 'Image and its text. alt="" = decorative.' },
        { name: "mode", type: '"direct" | "color" | "mono"', defaultValue: '"direct"', description: "direct: as is (screen pixels inside a screen). color / mono: a colour or two-colour LCD, everywhere." },
        { name: "width", type: 'number | "fill"', defaultValue: "-", description: "LCD pixels, or the parent's width in whole LCD pixels." },
        { name: "height / aspectRatio", type: "number", defaultValue: "-", description: "One of them; sizes the box before load (no layout shift)." },
        { name: "fit", type: '"cover" | "contain"', defaultValue: '"cover"', description: "Like object-fit, in every mode." },
        { name: "dither", type: '"atkinson" | "bayer" | "none"', defaultValue: '"atkinson"', description: "mono: how greys become ink and panel." },
        { name: "threshold", type: "number", defaultValue: "0.5", description: "mono: brightness split 0-1; higher = more ink." },
      ],
    },
  ],
  typography: [
    { component: "Heading", props: [{ name: "level", type: "1 | 2 | 3", defaultValue: "1", description: "Double size / bold / muted." }] },
    { component: "Separator", props: [{ name: "variant", type: '"solid" | "dotted" | "dither"', defaultValue: '"solid"', description: "Line style." }] },
  ],
  code: [
    {
      component: "CodeBlock",
      props: [
        { name: "code", type: "string", defaultValue: "required", description: "The code." },
        { name: "language / title", type: "string", defaultValue: "-", description: "Header text." },
        { name: "highlightLines", type: "number[]", defaultValue: "[]", description: "1-based lines drawn inverted." },
        { name: "showLineNumbers", type: "boolean", defaultValue: "true", description: "Gutter." },
        { name: "maxHeight", type: "number", defaultValue: "-", description: "Scroll after this many LCD px." },
      ],
    },
  ],
}
