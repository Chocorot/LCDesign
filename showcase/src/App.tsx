import { useEffect, useState } from "react"
import type { ReactElement } from "react"
import { LcdProvider, LcdScreen, Toaster } from "@chocorot/lcdesign"
import type { LcdMode, LcdThemeId } from "@chocorot/lcdesign"
import { findDocPage } from "./catalog"
import { parseRoute } from "./routes"
import type { PixelSizeChoice, SiteSettings } from "./settings"
import { DocsPage } from "./site/DocsPage"
import { HomePage } from "./site/HomePage"
import { SiteNav } from "./site/SiteNav"
import { useHashRoute } from "./use-hash-route"
import { useMediaQuery } from "./use-media-query"

/** Big pixels on wide screens, small on phones. */
const WIDE_SCREEN_QUERY = "(min-width: 900px)"

export function App(): ReactElement {
  const [theme, setTheme] = useState<LcdThemeId>("green")
  const [mode, setMode] = useState<LcdMode>("system")
  const [pixelSize, setPixelSize] = useState<PixelSizeChoice>("auto")
  const isWideScreen = useMediaQuery(WIDE_SCREEN_QUERY)
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)")
  const route = parseRoute(useHashRoute())
  const routeKey = route.page === "docs" ? `docs/${route.id ?? ""}` : "home"

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [routeKey])

  const settings: SiteSettings = {
    theme,
    mode,
    isDark: mode === "dark" || (mode === "system" && prefersDark),
    pixelSize,
    setTheme,
    setMode,
    setPixelSize,
  }
  const resolvedPixelSize = pixelSize === "auto" ? (isWideScreen ? 3 : 2) : pixelSize

  return (
    <LcdProvider theme={theme} mode={mode} className="site-root">
      <LcdScreen size="flow" pixelSize={resolvedPixelSize} label="LCDesign">
        <SiteNav route={route} settings={settings} />
        {route.page === "home" ? <HomePage settings={settings} /> : <DocsPage page={findDocPage(route.id)} />}
        <Toaster />
      </LcdScreen>
    </LcdProvider>
  )
}
