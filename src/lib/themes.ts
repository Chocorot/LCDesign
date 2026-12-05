/**
 * Built-in themes. Every theme is exactly two colours: the panel and the ink.
 * Light mode draws ink pixels on the panel; dark mode swaps them (a reversed
 * LCD). Every other shade is mixed from these two in tokens.css.
 *
 * tokens.css repeats these values (CSS cannot import TS). test/tokens.test.mjs
 * fails if the two drift apart.
 */

export interface LCDThemeColors {
  /** Background of an unlit panel in light mode. */
  panel: string
  /** Colour of a lit pixel in light mode. */
  ink: string
}

export interface LCDThemeDefinition extends LCDThemeColors {
  id: LCDThemeId
  label: string
}

export type LCDThemeId = "green" | "blue" | "navy" | "amber" | "mono"

export type LCDMode = "light" | "dark" | "system"

export const lcdThemes: readonly LCDThemeDefinition[] = [
  { id: "green", label: "Green", panel: "#9bbc0f", ink: "#222b18" },
  { id: "blue", label: "Blue", panel: "#e6f4ff", ink: "#0a3d91" },
  { id: "navy", label: "Navy", panel: "#9fb4ff", ink: "#0c1434" },
  { id: "amber", label: "Amber", panel: "#ffb12e", ink: "#1f1203" },
  { id: "mono", label: "Mono", panel: "#e9e6dc", ink: "#1b1b1b" },
]

export const defaultLCDTheme: LCDThemeId = "green"
