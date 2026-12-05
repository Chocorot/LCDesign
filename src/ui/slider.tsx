"use client"

import { useCallback, useLayoutEffect, useState } from "react"
import type { ComponentProps, ReactElement, Ref } from "react"
import { cn } from "../lib/cn"

/** fader = 1 px track; fill = track filled up to the knob; segments = a row of blocks lit up to the value. */
export type SliderVariant = "fader" | "fill" | "segments"

/** Knob shape. Size is also settable with --lcd-slider-thumb-w / -h (LCD pixels). */
export type SliderThumb = "fader" | "block" | "bar" | "round" | "none"

const defaultThumbs: Record<SliderVariant, SliderThumb> = { fader: "fader", fill: "block", segments: "none" }

export interface SliderProps extends Omit<ComponentProps<"input">, "type"> {
  /** Track style. Default "fader". */
  variant?: SliderVariant
  /** Knob shape. Default: fader for fader, block for fill, none for segments. */
  thumb?: SliderThumb
}

function setRef<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (typeof ref === "function") ref(value)
  else if (ref) ref.current = value
}

/** Where the value sits, 0-1, for the fill and segments tracks. */
function valueRatio(input: HTMLInputElement): number {
  const min = input.min === "" ? 0 : Number(input.min)
  const max = input.max === "" ? 100 : Number(input.max)
  if (max <= min) return 0
  return (Number(input.value) - min) / (max - min)
}

/**
 * Native range input (keyboard and screen readers for free) with a pixel
 * track and knob. fill and segments read the value from a CSS variable that
 * is updated on input, without re-rendering React.
 */
export function Slider({ variant = "fader", thumb, className, ref, ...props }: SliderProps): ReactElement {
  const [input, setInput] = useState<HTMLInputElement | null>(null)
  const needsValue = variant !== "fader"
  const setRefs = useCallback(
    (element: HTMLInputElement | null): void => {
      setInput(element)
      setRef(ref, element)
    },
    [ref],
  )

  useLayoutEffect(() => {
    if (!input || !needsValue) return
    const update = (): void => input.style.setProperty("--lcd-slider-value", String(valueRatio(input)))
    update()
    input.addEventListener("input", update)
    return () => input.removeEventListener("input", update)
  }, [input, needsValue, props.value, props.min, props.max])

  return (
    <input
      ref={setRefs}
      type="range"
      className={cn("lcd-slider", className)}
      data-variant={variant}
      data-thumb={thumb ?? defaultThumbs[variant]}
      {...props}
    />
  )
}
