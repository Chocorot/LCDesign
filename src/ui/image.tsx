"use client"

import { useEffect, useLayoutEffect, useState } from "react"
import type { CSSProperties, ReactElement } from "react"
import { cn } from "../lib/cn"
import { useLCD } from "../lib/context"
import { resolveGrid } from "../lib/grid"
import type { LCDDither } from "../lib/dither"
import { processLCDImage } from "../lib/image-pipeline"
import type { LCDImageFit, LCDImageResult } from "../lib/image-pipeline"
import { useElementResolution } from "../lib/use-lcd-resolution"

/**
 * direct = as is standalone, on the screen's pixels inside an LCDScreen.
 * color = a colour LCD: always drawn in LCD cells. mono = a two-colour LCD:
 * always in LCD cells, dithered. color and mono look the same standalone
 * and in a screen.
 */
export type LCDImageMode = "direct" | "color" | "mono"

interface LCDImageBaseProps {
  src: string
  /** Required. "" for a decorative image. */
  alt: string
  /** Default "direct". */
  mode?: LCDImageMode
  /** Width in LCD pixels, or "fill" = the parent's width in whole LCD pixels. */
  width: number | "fill"
  /** Like object-fit. Default "cover". */
  fit?: LCDImageFit
  /** mono only. Default "atkinson". */
  dither?: LCDDither
  /** mono only: brightness split, 0-1. Higher = more ink. Default 0.5. */
  threshold?: number
  className?: string
  style?: CSSProperties
}

interface LCDImageHeightProps {
  /** Height in LCD pixels. */
  height: number
  aspectRatio?: never
}

interface LCDImageAspectProps {
  /** width / height. Sizes the box before the image loads (no layout shift). */
  aspectRatio: number
  height?: never
}

export type LCDImageProps = LCDImageBaseProps & (LCDImageHeightProps | LCDImageAspectProps)

/** Images start their work once within this distance of the viewport. */
const NEAR_VIEWPORT_MARGIN = "200px"

/** True once `element` has come near the viewport (and stays true). */
function useNearViewport(element: HTMLElement | null): boolean {
  const [isNear, setIsNear] = useState<boolean>(false)
  useEffect(() => {
    if (!element || isNear) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setIsNear(true)
      },
      { rootMargin: NEAR_VIEWPORT_MARGIN },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [element, isNear])
  return isNear
}

function rowsFor(props: LCDImageProps, cols: number | undefined): number | undefined {
  if (props.height !== undefined) return props.height
  if (cols === undefined) return undefined
  return Math.max(1, Math.round(cols / props.aspectRatio))
}

function boxStyle(props: LCDImageProps, rows: number | undefined, result: LCDImageResult | null): CSSProperties {
  const style: Record<string, string | number> = {}
  if (props.width !== "fill") style["--lcd-image-cols"] = props.width
  if (rows !== undefined) style["--lcd-image-rows"] = rows
  else if (props.aspectRatio !== undefined) style.aspectRatio = String(props.aspectRatio)
  if (result?.kind === "mask") style["--lcd-image-mask"] = `url("${result.maskUrl}")`
  return { ...(style as CSSProperties), ...props.style }
}

/** direct inside a screen is shown on the screen's pixels, like color. */
function renderedMode(mode: LCDImageMode, isInScreen: boolean, hasFailed: boolean): LCDImageMode {
  if (hasFailed) return "direct"
  if (mode === "direct") return isInScreen ? "color" : "direct"
  return mode
}

/**
 * An image on the LCD. color and mono (and direct inside a screen) are
 * computed once per image and size, only when the image is near the
 * viewport, and cached. mono is a
 * 1-bit mask painted by CSS in the theme's ink over its panel, so theme and
 * mode changes need no JS. It stays a positive in dark mode.
 */
export function LCDImage(props: LCDImageProps): ReactElement {
  const { src, alt, mode = "direct", width, fit = "cover", dither = "atkinson", threshold = 0.5, className } = props
  const [boxElement, setBoxElement] = useState<HTMLSpanElement | null>(null)
  const [canvasElement, setCanvasElement] = useState<HTMLCanvasElement | null>(null)
  const [result, setResult] = useState<LCDImageResult | null>(null)
  const [hasFailed, setHasFailed] = useState<boolean>(false)

  // A new src gets a fresh try after a failure.
  useEffect(() => setHasFailed(false), [src])

  const isInScreen = useLCD().screen !== null
  const shownMode = renderedMode(mode, isInScreen, hasFailed)
  const isCells = shownMode !== "direct"
  const isNear = useNearViewport(isCells ? boxElement : null)
  const measured = useElementResolution(isCells || width === "fill" ? boxElement : null)
  const cols = width === "fill" ? measured?.cols : width
  const rows = rowsFor(props, cols)

  useEffect(() => {
    if (shownMode === "direct" || !isNear || !cols || !rows) return
    let isCurrent = true
    processLCDImage({ src, cols, rows, mode: shownMode, fit, dither, threshold }).then(
      (next) => {
        if (isCurrent) setResult(next)
      },
      () => {
        // Failed to load, or a cross-origin image without CORS headers: show it directly.
        if (isCurrent) setHasFailed(true)
      },
    )
    return () => {
      isCurrent = false
    }
  }, [shownMode, isNear, src, cols, rows, fit, dither, threshold])

  useLayoutEffect(() => {
    if (!canvasElement || result?.kind !== "pixels") return
    canvasElement.getContext("2d")?.putImageData(result.pixels, 0, 0)
  }, [canvasElement, result])

  // Only show a result made for this mode (a stale one is fine while a new size computes).
  const shownResult = result && (result.kind === "pixels") === (shownMode === "color") ? result : null
  const isReady = shownMode === "direct" || shownResult !== null
  const label = shownMode === "direct" ? {} : alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true }
  // Outside a screen, LCD cells get their own dot grid (same rule as LCDScreen); inside, the screen's grid covers them.
  const hasOwnGrid = isCells && !isInScreen && resolveGrid("auto", measured?.pixelSize) === "on"

  return (
    <span
      ref={setBoxElement}
      className={cn("lcd-image", className)}
      data-mode={shownMode}
      data-lcd-grid={hasOwnGrid ? "on" : undefined}
      data-fit={fit}
      data-width={width === "fill" ? "fill" : undefined}
      data-ready={isReady || undefined}
      data-lcd-image-fallback={hasFailed ? "error" : undefined}
      style={boxStyle(props, rows, shownMode === "mono" ? shownResult : null)}
      {...label}
    >
      {shownMode === "direct" && <img src={src} alt={alt} loading="lazy" decoding="async" />}
      {shownMode === "color" && shownResult?.kind === "pixels" && (
        <canvas ref={setCanvasElement} width={shownResult.pixels.width} height={shownResult.pixels.height} />
      )}
    </span>
  )
}
