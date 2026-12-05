import { lcdThemes } from "@chocorot/lcdesign"
import type { LcdMode, LcdThemeId } from "@chocorot/lcdesign"

export type PixelSizeChoice = "auto" | 2 | 3 | 4

/** plain = components straight on the page; screen = whole site in an LcdScreen. */
export type SiteLook = "plain" | "screen"

export interface StoredSettings {
  theme: LcdThemeId
  mode: LcdMode
  pixelSize: PixelSizeChoice
  look: SiteLook
}

export interface SiteSettings extends StoredSettings {
  /** light or dark after resolving "system". */
  isDark: boolean
  setTheme: (theme: LcdThemeId) => void
  setMode: (mode: LcdMode) => void
  setPixelSize: (pixelSize: PixelSizeChoice) => void
  setLook: (look: SiteLook) => void
}

export const modeChoices: readonly LcdMode[] = ["light", "dark", "system"]
export const pixelSizeChoices: readonly PixelSizeChoice[] = ["auto", 2, 3, 4]
export const lookChoices: readonly { id: SiteLook; label: string }[] = [
  { id: "plain", label: "Plain" },
  { id: "screen", label: "LCD screen" },
]

export const defaultSettings: StoredSettings = { theme: "green", mode: "system", pixelSize: "auto", look: "plain" }

const STORAGE_KEY = "lcdesign-showcase:settings"

function pick<T>(value: unknown, allowed: readonly T[], fallback: T): T {
  return allowed.includes(value as T) ? (value as T) : fallback
}

/** Saved settings, each field checked; anything unknown falls back to the default. */
export function loadSettings(): StoredSettings {
  try {
    const raw: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}")
    const saved = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>
    return {
      theme: pick(saved.theme, lcdThemes.map((theme) => theme.id), defaultSettings.theme),
      mode: pick(saved.mode, modeChoices, defaultSettings.mode),
      pixelSize: pick(saved.pixelSize, pixelSizeChoices, defaultSettings.pixelSize),
      look: pick(saved.look, lookChoices.map((choice) => choice.id), defaultSettings.look),
    }
  } catch {
    // Bad JSON or storage blocked (private mode): start from the defaults.
    return defaultSettings
  }
}

export function saveSettings(settings: StoredSettings): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch {
    // Storage blocked: settings just won't survive a reload.
  }
}
