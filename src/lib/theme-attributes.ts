import type { CSSProperties } from "react"
import type { LCDMode, LCDThemeColors, LCDThemeId } from "./themes"

export interface LCDThemeAttributes {
  "data-lcd-theme"?: LCDThemeId
  "data-lcd-mode": LCDMode
}

/** The data attributes every themed root writes (tokens.css reads both). */
export function themeAttributes(theme: LCDThemeId | null, mode: LCDMode): LCDThemeAttributes {
  if (theme === null) return { "data-lcd-mode": mode }
  return { "data-lcd-theme": theme, "data-lcd-mode": mode }
}

/** Inline custom properties for custom colours and pixel size. */
export function themeStyle(colors: LCDThemeColors | undefined, pixelSize: number | undefined): CSSProperties {
  const style: Record<string, string> = {}
  if (colors) {
    style["--lcd-panel"] = colors.panel
    style["--lcd-ink"] = colors.ink
  }
  if (pixelSize !== undefined) style["--lcd-px"] = `${pixelSize}px`
  return style as CSSProperties
}
