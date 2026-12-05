import { useMemo, useState } from "react"
import type { CSSProperties, ReactElement, ReactNode } from "react"
import { cn } from "../lib/cn"
import { LcdContext, useLcd } from "../lib/context"
import type { LcdContextValue } from "../lib/context"
import { themeAttributes, themeStyle } from "../lib/theme-attributes"
import { themeKeyOf, useInstantThemeSwitch } from "../lib/use-instant-switch"
import { useElementResolution } from "../lib/use-lcd-resolution"
import type { LcdMode, LcdThemeColors, LcdThemeId } from "../lib/themes"

/** Below this many real px per LCD pixel the dot grid only greys the colours. */
const MIN_GRID_PIXEL_SIZE = 3

interface LcdScreenBaseProps {
  /** Override the inherited theme. */
  theme?: LcdThemeId
  /** Override with a custom two-colour theme. */
  colors?: LcdThemeColors
  /** Override the inherited mode. */
  mode?: LcdMode
  /** Dot grid and ghost pixels. auto = on when one LCD pixel is 3+ real px. */
  grid?: "auto" | "on" | "off"
  /** Strength of the dot-grid gaps over lit pixels, 0-100. Default 22. */
  gridStrength?: number
  /** Slow pixel response. Default: inherited (on). */
  response?: boolean
  /** Accessible name of the screen region. */
  label?: string
  className?: string
  contentClassName?: string
  style?: CSSProperties
  children?: ReactNode
}

export interface LcdScreenFixedProps extends LcdScreenBaseProps {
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

export interface LcdScreenAutoProps extends LcdScreenBaseProps {
  /**
   * fill = fill the parent (needs a height), flow = full width with height
   * from content (a whole-site screen). Resolution = space / pixel size.
   */
  size: "fill" | "flow"
  /** Real px per LCD pixel. Default: inherited from LcdProvider. */
  pixelSize?: number
}

export type LcdScreenProps = LcdScreenFixedProps | LcdScreenAutoProps

function isAutoSize(props: LcdScreenProps): props is LcdScreenAutoProps {
  return props.size === "fill" || props.size === "flow"
}

function knownPixelSize(props: LcdScreenProps): number | undefined {
  if (isAutoSize(props)) return props.pixelSize
  return typeof props.scale === "number" ? props.scale : undefined
}

function fitMode(props: LcdScreenProps): "both" | "width" | null {
  if (isAutoSize(props)) return null
  if (props.scale === "fit") return "both"
  if (props.scale === "fit-width") return "width"
  return null
}

function resolveGrid(grid: "auto" | "on" | "off", pixelSize: number | undefined): "on" | "off" {
  if (grid !== "auto") return grid
  if (pixelSize === undefined) return "on"
  return pixelSize >= MIN_GRID_PIXEL_SIZE ? "on" : "off"
}

function screenStyle(props: LcdScreenProps, pixelSize: number | undefined): CSSProperties {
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
 * inside it are drawn in its pixels (they read --lcd-px).
 */
export function LcdScreen(props: LcdScreenProps): ReactElement {
  const inherited = useLcd()
  const [screenElement, setScreenElement] = useState<HTMLDivElement | null>(null)
  const measured = useElementResolution(props.grid === "auto" || props.grid === undefined ? screenElement : null)

  const themeId = props.colors ? null : (props.theme ?? inherited.theme)
  const mode = props.mode ?? inherited.mode
  const pixelSize = knownPixelSize(props)
  const fit = fitMode(props)
  const size = props.size ?? "fixed"
  const grid = resolveGrid(props.grid ?? "auto", pixelSize ?? measured?.pixelSize)
  useInstantThemeSwitch(screenElement, themeKeyOf(themeId, props.colors), mode)

  const contextValue = useMemo<LcdContextValue>(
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
      data-lcd-grid={grid}
      data-lcd-response={responseAttribute}
      {...themeAttributes(themeId, mode)}
      style={screenStyle(props, pixelSize)}
    >
      <LcdContext.Provider value={contextValue}>
        <div className={cn("lcd-screen__content", props.contentClassName)}>{props.children}</div>
      </LcdContext.Provider>
    </div>
  )

  if (fit === null) return screen
  return (
    <div className="lcd-screen-fit" data-lcd-fit={fit}>
      {screen}
    </div>
  )
}
