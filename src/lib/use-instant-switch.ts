import { useEffect, useLayoutEffect, useRef } from "react"
import type { LCDMode, LCDThemeColors } from "./themes"

const SWITCHING_CLASS = "lcd-switching"
const DARK_QUERY = "(prefers-color-scheme: dark)"

/** Pending "unfreeze" frame per element, so quick repeat switches don't unfreeze early. */
const pendingFrames = new WeakMap<HTMLElement, number>()

/**
 * Turn all transitions off inside `element` until one frame has been drawn
 * with the new colours. A real LCD repaints the whole panel at once; without
 * this, controls with slow response would fade after the rest switched.
 */
function freezeTransitions(element: HTMLElement): void {
  const pending = pendingFrames.get(element)
  if (pending !== undefined) cancelAnimationFrame(pending)
  element.classList.add(SWITCHING_CLASS)
  // Frame 1 draws the new theme with transitions off; remove the class after it.
  const frame = requestAnimationFrame(() => {
    pendingFrames.set(element, requestAnimationFrame(() => {
      element.classList.remove(SWITCHING_CLASS)
      pendingFrames.delete(element)
    }))
  })
  pendingFrames.set(element, frame)
}

/**
 * Make theme and mode changes on a themed root instant: when `themeKey` or
 * `mode` changes (or the OS flips dark mode while mode is "system"), the
 * element gets .lcd-switching for one frame. Runs in a layout effect, so the
 * class is on before the browser recalculates styles for the new theme.
 */
export function useInstantThemeSwitch(element: HTMLElement | null, themeKey: string, mode: LCDMode): void {
  const previousKey = useRef<string | null>(null)
  const key = `${themeKey}|${mode}`

  useLayoutEffect(() => {
    const previous = previousKey.current
    previousKey.current = key
    if (previous === null || previous === key || element === null) return
    freezeTransitions(element)
  }, [element, key])

  useEffect(() => {
    if (mode !== "system" || element === null) return
    const query = window.matchMedia(DARK_QUERY)
    const onChange = (): void => freezeTransitions(element)
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [element, mode])
}

/** Stable key for a theme: the built-in id, or the two custom colours. */
export function themeKeyOf(theme: string | null, colors: LCDThemeColors | undefined): string {
  if (colors) return `${colors.panel}/${colors.ink}`
  return theme ?? ""
}
