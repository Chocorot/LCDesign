import { createContext, useContext } from "react"
import type { LcdMode, LcdThemeId } from "./themes"

export interface LcdContextValue {
  /** Theme id, or null when custom colours are set. */
  theme: LcdThemeId | null
  mode: LcdMode
  /** Where overlays (dialog, menus, tooltip, toast) portal to. */
  portalContainer: HTMLElement | null
  /** The nearest LcdScreen element, or null outside a screen. */
  screen: HTMLElement | null
}

export const LcdContext = createContext<LcdContextValue>({
  theme: null,
  mode: "light",
  portalContainer: null,
  screen: null,
})

/** Theme, mode and portal target of the nearest LcdProvider or LcdScreen. */
export function useLcd(): LcdContextValue {
  return useContext(LcdContext)
}
