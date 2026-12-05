"use client"

import { createContext, useContext } from "react"
import type { LCDMode, LCDThemeId } from "./themes"

export interface LCDContextValue {
  /** Theme id, or null when custom colours are set. */
  theme: LCDThemeId | null
  mode: LCDMode
  /** Where overlays (dialog, menus, tooltip, toast) portal to. */
  portalContainer: HTMLElement | null
  /** The nearest LCDScreen element, or null outside a screen. */
  screen: HTMLElement | null
}

export const LCDContext = createContext<LCDContextValue>({
  theme: null,
  mode: "light",
  portalContainer: null,
  screen: null,
})

/** Theme, mode and portal target of the nearest LCDProvider or LCDScreen. */
export function useLCD(): LCDContextValue {
  return useContext(LCDContext)
}
