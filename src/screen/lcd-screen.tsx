"use client"

import { useMemo, useState } from "react"
import type { CSSProperties, ReactElement, ReactNode } from "react"
import { cn } from "../lib/cn"
import { resolveGrid } from "../lib/grid"
import { LCDContext, useLCD } from "../lib/context"
import type { LCDContextValue } from "../lib/context"
import { themeAttributes, themeStyle } from "../lib/theme-attributes"
import { themeKeyOf, useInstantThemeSwitch } from "../lib/use-instant-switch"
import { useElementResolution } from "../lib/use-lcd-resolution"
import type { LCDMode, LCDThemeColors, LCDThemeId } from "../lib/themes"

interface LCDScreenBaseProps {
  /** Override the inherited theme. */
  theme?: LCDThemeId
  /** Override with a custom two-colour theme. */
  colors?: LCDThemeColors
  /** Override the inherited mode. */
  mode?: LCDMode
  /** Dot grid and ghost pixels. auto = on when one LCD pixel is 3+ real px. */
  grid?: "auto" | "on" | "off"
  /** Strength of the dot-grid gaps over lit pixels, 0-100. Default 22. */
  gridStrength?: number
  /** Slow pixel response. Default: inherited (on). */
  response?: boolean
  /** Accessible name of the screen region. */
  label?: string
  /**
   * SSR apps whose pre-paint script rewrites the theme attributes before
   * hydration (a saved theme) set this, so React doesn't flag the mismatch.
   */
  suppressHydrationWarning?: boolean
  className?: string
  contentClassName?: string
  style?: CSSProperties
  children?: ReactNode
}

export interface LCDScreenFixedProps extends LCDScreenBaseProps {
  /** A fixed resolution, like a 160x144 handheld. */
  size?: "fixed"
  /** Width in LCD pixels. */
  width: number
  /** Height in LCD pixels. */
  height: number
  /**
   * Real px per LCD pixel, or "fit" (largest whole scale that fits the parent,
   * which needs a height), or "fit-width" (fit the parent's width only).
   */
  scale?: number | "fit" | "fit-width"
}

export interface LCDScreenAutoProps extends LCDScreenBaseProps {
  /**
   * fill = fill the parent (needs a height), flow = full width with height
   * from content (a whole-site screen). Resolution = space / pixel size.
   */
  size: "fill" | "flow"
  /** Real px per LCD pixel. Default: inherited from LCDProvider. */
  pixelSize?: number
}

export type LCDScreenProps = LCDScreenFixedProps | LCDScreenAutoProps

function isAutoSize(props: LCDScreenProps): props is LCDScreenAutoProps {
  return props.size === "fill" || props.size === "flow"
}

function knownPixelSize(props: LCDScreenProps): number | undefined {
  if (isAutoSize(props)) return props.pixelSize
  return typeof props.scale === "number" ? props.scale : undefined
}

function fitMode(props: LCDScreenProps): "both" | "width" | null {
  if (isAutoSize(props)) return null
  if (props.scale === "fit") return "both"
  if (props.scale === "fit-width") return "width"
  return null
}

function screenStyle(props: LCDScreenProps, pixelSize: number | undefined): CSSProperties {
  const style: Record<string, string | number> = { ...themeStyle(props.colors, pixelSize) }
  if (!isAutoSize(props)) {
    style["--lcd-cols"] = props.width
    style["--lcd-rows"] = props.height
  }
  if (props.gridStrength !== undefined) style["--lcd-grid-strength"] = `${props.gridStrength}%`
  return { ...(style as CSSProperties), ...props.style }
}

/**
 * The LCD panel: a pixel grid with ghost pixels and a dot grid. Components
 * inside it are drawn in its pixels (they read --lcd-px). A screen inside
 * another screen is flattened into it: one glass on top (the outer dot grid),
 * no second grid layer, no measuring, and no theme-switch work unless it sets
 * its own theme, colours or mode.
 */
export function LCDScreen(props: LCDScreenProps): ReactElement {
  const inherited = useLCD()
  const [screenElement, setScreenElement] = useState<HTMLDivElement | null>(null)
  // Nested in another screen: flattened into it. The outer glass (dot grid)
  // covers it, so it needs no grid of its own and nothing to measure for one.
  const isNested = inherited.screen !== null
  const needsMeasure = !isNested && (props.grid === "auto" || props.grid === undefined)
  const measured = useElementResolution(needsMeasure ? screenElement : null)
  // Only a screen that sets its own theme, colours or mode switches on its own;
  // otherwise the provider or outer screen freezes transitions for it.
  const hasOwnTheme = props.theme !== undefined || props.colors !== undefined || props.mode !== undefined

  const themeId = props.colors ? null : (props.theme ?? inherited.theme)
  const mode = props.mode ?? inherited.mode
  const pixelSize = knownPixelSize(props)
  const fit = fitMode(props)
  const size = props.size ?? "fixed"
  const grid = resolveGrid(props.grid ?? "auto", pixelSize ?? measured?.pixelSize)
  useInstantThemeSwitch(hasOwnTheme ? screenElement : null, themeKeyOf(themeId, props.colors), mode)

  const contextValue = useMemo<LCDContextValue>(
    () => ({ theme: themeId, mode, portalContainer: screenElement, screen: screenElement }),
    [themeId, mode, screenElement],
  )

  const responseAttribute = props.response === undefined ? undefined : props.response ? "on" : "off"

  const screen = (
    <div
      ref={setScreenElement}
      role="region"
      aria-label={props.label}
      className={cn("lcd-root lcd-screen", props.className)}
      data-lcd-size={size}
      data-lcd-grid={isNested ? undefined : grid}
      data-lcd-nested={isNested || undefined}
      data-lcd-response={responseAttribute}
      {...themeAttributes(themeId, mode)}
      style={screenStyle(props, pixelSize)}
      suppressHydrationWarning={props.suppressHydrationWarning}
    >
      <LCDContext.Provider value={contextValue}>
        <div className={cn("lcd-screen__content", props.contentClassName)}>{props.children}</div>
      </LCDContext.Provider>
    </div>
  )

  if (fit === null) return screen
  return (
    <div className="lcd-screen-fit" data-lcd-fit={fit}>
      {screen}
    </div>
  )
}
