/**
 * Built-in themes. Every theme is exactly two colours: the panel and the ink.
 * Light mode draws ink pixels on the panel; dark mode swaps them (a reversed
 * LCD). Every other shade is mixed from these two in tokens.css.
 *
 * tokens.css repeats these values (CSS cannot import TS). test/tokens.test.mjs
 * fails if the two drift apart.
 */

export interface LcdThemeColors {
  /** Background of an unlit panel in light mode. */
  panel: string
  /** Colour of a lit pixel in light mode. */
  ink: string
}

export interface LcdThemeDefinition extends LcdThemeColors {
  id: LcdThemeId
  label: string
}

export type LcdThemeId = "green" | "blue" | "navy" | "amber" | "mono"

export type LcdMode = "light" | "dark" | "system"

export const lcdThemes: readonly LcdThemeDefinition[] = [
  { id: "green", label: "Green", panel: "#a3c4a0", ink: "#0f2616" },
  { id: "blue", label: "Blue", panel: "#eef2ff", ink: "#2448d8" },
  { id: "navy", label: "Navy", panel: "#9fb4ff", ink: "#0c1434" },
  { id: "amber", label: "Amber", panel: "#ffb12e", ink: "#1f1203" },
  { id: "mono", label: "Mono", panel: "#e9e6dc", ink: "#1b1b1b" },
]

export const defaultLcdTheme: LcdThemeId = "green"
