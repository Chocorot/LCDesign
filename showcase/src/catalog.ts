// Page metadata only: the nav and sidebar need it on every page, so it must
// not import the examples (those live in examples.ts, in the docs chunk).

export type GroupName = "Start" | "Screens" | "Inputs" | "Overlays" | "Navigation" | "Display"

export const groupOrder: readonly GroupName[] = ["Start", "Screens", "Inputs", "Overlays", "Navigation", "Display"]

export interface DocPage {
  id: string
  group: GroupName
  title: string
  description: string
  tags: readonly string[]
  /** Accessibility or usage note, shown as an alert. */
  note?: string
  /** Show the Code tab (off for pages whose demo is code already). */
  showCode: boolean
}

interface CatalogEntry {
  id: string
  group: GroupName
  title: string
  description: string
  tags?: readonly string[]
  note?: string
  showCode?: boolean
}

// Sidebar order. id = file name in ./examples.
const catalog: readonly CatalogEntry[] = [
  { id: "install", group: "Start", title: "Install", description: "Add the package, import the CSS, wrap the app.", showCode: false },
  { id: "themes", group: "Start", title: "Themes", description: "Two colours per theme. Dark mode swaps them, like a reversed LCD.", tags: ["5 built in", "custom"] },
  { id: "icons", group: "Start", title: "Pixel icons", description: "7x7 bitmaps that sit on the pixel grid.", tags: ["svg"], note: "An icon without a label is hidden from screen readers. Pass label when the icon is the only content." },
  { id: "screen-fixed", group: "Screens", title: "Fixed screen", description: "A fixed resolution (160x144 here), scaled by whole numbers.", tags: ["CSS only", "fit"] },
  { id: "screen-auto", group: "Screens", title: "Auto screen", description: "Fixed pixel size; the resolution comes from the space. Drag the corner.", tags: ["fill", "flow"] },
  { id: "buttons", group: "Inputs", title: "Button", description: "Default, primary and ghost. The default action gets a second ring, like the classic Mac OK button.", tags: ["Radix Slot", "asChild", "3 sizes"], note: "Icon-only buttons need a label: IconButton requires one and uses it as aria-label and title." },
  { id: "inputs", group: "Inputs", title: "Input & select", description: "Text, select and textarea, with labels, hints and errors.", tags: ["native"], note: "Field wraps the control in its label, so clicking the label focuses it." },
  { id: "toggles", group: "Inputs", title: "Toggles", description: "Checkbox, radio and switch.", tags: ["native"] },
  { id: "slider", group: "Inputs", title: "Slider & stepper", description: "Three track styles, five knobs, and a number stepper.", tags: ["native", "fader", "fill", "segments"] },
  { id: "dialog", group: "Overlays", title: "Dialog", description: "A modal window over a dithered scrim.", tags: ["Radix Dialog"], note: "Focus moves into the dialog and back to the trigger on close. Esc closes it." },
  { id: "dropdown", group: "Overlays", title: "Dropdown", description: "A menu on a button.", tags: ["Radix"] },
  { id: "menubar", group: "Overlays", title: "Menubar", description: "Classic Mac menu bar.", tags: ["Radix"] },
  { id: "tooltip", group: "Overlays", title: "Tooltip", description: "Inverted label on hover or focus.", tags: ["Radix"] },
  { id: "toast", group: "Overlays", title: "Toast", description: "Short messages at any edge: 6 positions, set on the Toaster or per toast.", tags: ["aria-live", "6 positions"] },
  { id: "navbar", group: "Navigation", title: "Nav bar", description: "Site navigation in the menubar look. Narrow bars fold the links into a Menu button: switch the preview to Phone.", tags: ["container query", "no JS menu"] },
  { id: "tabs", group: "Navigation", title: "Tabs", description: "Arrow keys move between tabs.", tags: ["Radix Tabs"] },
  { id: "navigation", group: "Navigation", title: "Breadcrumb", description: "Breadcrumb, pagination and a selectable list.", tags: ["nav"] },
  { id: "collapse", group: "Navigation", title: "Collapse", description: "Expandable sections; stack them for an accordion.", tags: ["no JS"] },
  { id: "cards", group: "Display", title: "Card & window", description: "Cards lift on hover. A window is a card with a title bar.", tags: ["asChild"] },
  { id: "table", group: "Display", title: "Table", description: "Pixel borders and an inverted header.", tags: ["scrolls"] },
  { id: "feedback", group: "Display", title: "Feedback", description: "Alerts, segmented progress, spinner, skeleton.", tags: ["role=status"] },
  { id: "labels", group: "Display", title: "Badge & key", description: "Badge, tag and keyboard key.", tags: [] },
  { id: "image", group: "Display", title: "Image", description: "Direct, or as a colour or two-colour LCD would show it. Switch to In screen: direct turns into screen pixels.", tags: ["canvas", "lazy", "cached"], note: "alt is required; pass \"\" for a decorative image. Cross-origin images need CORS headers for color and mono (and direct in a screen), or they fall back to direct." },
  { id: "typography", group: "Display", title: "Typography", description: "Headings, text, separators, avatars.", tags: ["Monocraft"] },
  { id: "code", group: "Display", title: "Code block", description: "Line numbers, highlighted lines, copy button.", tags: ["copy"] },
]

export const docPages: readonly DocPage[] = catalog.map((entry) => ({
  ...entry,
  tags: entry.tags ?? [],
  showCode: entry.showCode ?? true,
}))

export function findDocPage(id: string | undefined): DocPage {
  return docPages.find((page) => page.id === id) ?? docPages[0]
}
