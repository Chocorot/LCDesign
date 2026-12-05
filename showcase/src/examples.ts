import type { ComponentType } from "react"

export interface ExampleEntry {
  id: string
  title: string
  description: string
  Component: ComponentType
  /** The example file's own source, shown under the live demo. */
  source: string
}

interface CatalogEntry {
  id: string
  title: string
  description: string
}

// Order of the sidebar. id = file name in ./examples.
const catalog: readonly CatalogEntry[] = [
  { id: "themes", title: "Themes", description: "Two colours per theme. Dark mode swaps them, like a reversed LCD." },
  { id: "screen-fixed", title: "Screen: fixed", description: "A fixed resolution (160x144 here), scaled by whole numbers." },
  { id: "screen-auto", title: "Screen: auto", description: "Fixed pixel size; the resolution comes from the space. Drag the corner." },
  { id: "buttons", title: "Buttons", description: "Default, primary, ghost, sizes, icon buttons, groups, links." },
  { id: "inputs", title: "Inputs", description: "Text, select, textarea, with labels, hints and errors." },
  { id: "toggles", title: "Toggles", description: "Checkbox, radio and switch." },
  { id: "slider", title: "Slider & stepper", description: "Range input and a number stepper." },
  { id: "tabs", title: "Tabs", description: "Keyboard-friendly tabs (arrow keys move between them)." },
  { id: "dropdown", title: "Dropdown", description: "A menu on a button." },
  { id: "menubar", title: "Menubar", description: "Classic Mac menu bar." },
  { id: "collapse", title: "Collapse", description: "Expandable sections; stack them for an accordion." },
  { id: "cards", title: "Cards & window", description: "Cards lift on hover. A window is a card with a title bar." },
  { id: "dialog", title: "Dialog", description: "Modal window over a dithered scrim." },
  { id: "tooltip", title: "Tooltip", description: "Inverted label on hover or focus." },
  { id: "toast", title: "Toast", description: "Short messages in the corner." },
  { id: "feedback", title: "Feedback", description: "Alerts, segmented progress, spinner, skeleton." },
  { id: "labels", title: "Badges & keys", description: "Badge, tag and keyboard key." },
  { id: "table", title: "Table", description: "Pixel borders and an inverted header." },
  { id: "navigation", title: "Navigation", description: "Breadcrumb, pagination and a selectable list." },
  { id: "typography", title: "Typography", description: "Headings, text, separators, avatars." },
  { id: "code", title: "Code block", description: "Line numbers, highlighted lines, copy button." },
  { id: "icons", title: "Pixel icons", description: "7x7 bitmaps that sit on the pixel grid." },
]

const modules = import.meta.glob<{ default: ComponentType }>("./examples/*.tsx", { eager: true })
const sources = import.meta.glob<string>("./examples/*.tsx", { eager: true, query: "?raw", import: "default" })

export const examples: readonly ExampleEntry[] = catalog.map((entry) => {
  const path = `./examples/${entry.id}.tsx`
  const exampleModule = modules[path]
  const source = sources[path]
  if (!exampleModule || source === undefined) throw new Error(`Missing example file ${path}`)
  return { ...entry, Component: exampleModule.default, source }
})
