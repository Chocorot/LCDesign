import { useMemo, useState } from "react"
import type { ComponentPropsWithoutRef, ReactElement } from "react"
import { Tooltip as TooltipPrimitive } from "radix-ui"
import { cn } from "../lib/cn"
import { LcdContext } from "../lib/context"
import type { LcdContextValue } from "../lib/context"
import { themeAttributes, themeStyle } from "../lib/theme-attributes"
import { themeKeyOf, useInstantThemeSwitch } from "../lib/use-instant-switch"
import { defaultLcdTheme } from "../lib/themes"
import type { LcdMode, LcdThemeColors, LcdThemeId } from "../lib/themes"

export interface LcdProviderProps extends ComponentPropsWithoutRef<"div"> {
  /** Built-in theme. Ignored when `colors` is set. */
  theme?: LcdThemeId
  /** Custom two-colour theme. */
  colors?: LcdThemeColors
  /** light = ink on panel, dark = swapped, system = follow the OS. */
  mode?: LcdMode
  /** One LCD pixel in real px outside any LcdScreen. Default 2. */
  pixelSize?: number
  /** Slow pixel response (stepped colour transitions). Default true. */
  response?: boolean
}

/**
 * Root of every LCD UI: sets theme, mode and pixel size, and is the portal
 * target for overlays outside a screen. Components used directly inside it
 * are the "standalone" LCD look.
 */
export function LcdProvider({
  theme = defaultLcdTheme,
  colors,
  mode = "system",
  pixelSize = 2,
  response = true,
  className,
  style,
  children,
  ...props
}: LcdProviderProps): ReactElement {
  const [rootElement, setRootElement] = useState<HTMLDivElement | null>(null)
  const themeId = colors ? null : theme
  useInstantThemeSwitch(rootElement, themeKeyOf(themeId, colors), mode)

  const contextValue = useMemo<LcdContextValue>(
    () => ({ theme: themeId, mode, portalContainer: rootElement, screen: null }),
    [themeId, mode, rootElement],
  )

  return (
    <LcdContext.Provider value={contextValue}>
      <TooltipPrimitive.Provider delayDuration={300}>
        <div
          ref={setRootElement}
          className={cn("lcd-root", className)}
          data-lcd-response={response ? undefined : "off"}
          {...themeAttributes(themeId, mode)}
          style={{ ...themeStyle(colors, pixelSize), ...style }}
          {...props}
        >
          {children}
        </div>
      </TooltipPrimitive.Provider>
    </LcdContext.Provider>
  )
}
