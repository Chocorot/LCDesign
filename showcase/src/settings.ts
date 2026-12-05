import type { LcdMode, LcdThemeId } from "@chocorot/lcdesign"

export type PixelSizeChoice = "auto" | 2 | 3 | 4

export interface SiteSettings {
  theme: LcdThemeId
  mode: LcdMode
  /** light or dark after resolving "system". */
  isDark: boolean
  pixelSize: PixelSizeChoice
  setTheme: (theme: LcdThemeId) => void
  setMode: (mode: LcdMode) => void
  setPixelSize: (pixelSize: PixelSizeChoice) => void
}

export const modeChoices: readonly LcdMode[] = ["light", "dark", "system"]
export const pixelSizeChoices: readonly PixelSizeChoice[] = ["auto", 2, 3, 4]
