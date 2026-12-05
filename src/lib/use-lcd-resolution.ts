"use client"

import { useEffect, useState } from "react"
import { useLCD } from "./context"

export interface LCDResolution {
  /** Screen width in LCD pixels. */
  cols: number
  /** Screen height in LCD pixels. */
  rows: number
  /** One LCD pixel in real px. */
  pixelSize: number
}

/** Read an element's resolved --lcd-px and size, in LCD pixels. */
function measure(element: HTMLElement): LCDResolution | null {
  const pixelSize = parseFloat(getComputedStyle(element).getPropertyValue("--lcd-px"))
  if (!pixelSize) return null
  return {
    cols: Math.round(element.clientWidth / pixelSize),
    rows: Math.round(element.clientHeight / pixelSize),
    pixelSize,
  }
}

function isSameResolution(a: LCDResolution | null, b: LCDResolution | null): boolean {
  if (a === null || b === null) return a === b
  return a.cols === b.cols && a.rows === b.rows && a.pixelSize === b.pixelSize
}

/** Live resolution of `element`; null until measured (and on the server). */
export function useElementResolution(element: HTMLElement | null): LCDResolution | null {
  const [resolution, setResolution] = useState<LCDResolution | null>(null)

  useEffect(() => {
    if (!element) return
    const update = (): void => {
      const next = measure(element)
      setResolution((previous) => (isSameResolution(previous, next) ? previous : next))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [element])

  return resolution
}

/** Live resolution of the nearest LCDScreen (null outside a screen). */
export function useLCDResolution(): LCDResolution | null {
  return useElementResolution(useLCD().screen)
}
