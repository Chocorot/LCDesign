import { useEffect, useState } from "react"
import type { ReactElement } from "react"
import { LcdProvider, LcdScreen, Toaster } from "@chocorot/lcdesign"
import { findDocPage } from "./catalog"
import { parseRoute } from "./routes"
import { loadSettings, saveSettings } from "./settings"
import type { SiteSettings, StoredSettings } from "./settings"
import { DocsPage } from "./site/DocsPage"
import { HomePage } from "./site/HomePage"
import { SiteNav } from "./site/SiteNav"
import { useHashRoute } from "./use-hash-route"
import { useMediaQuery } from "./use-media-query"

/** Big pixels on wide screens, small on phones. */
const WIDE_SCREEN_QUERY = "(min-width: 900px)"

export function App(): ReactElement {
  const [stored, setStored] = useState<StoredSettings>(loadSettings)
  const isWideScreen = useMediaQuery(WIDE_SCREEN_QUERY)
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)")
  const route = parseRoute(useHashRoute())
  const routeKey = route.page === "docs" ? `docs/${route.id ?? ""}` : "home"

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [routeKey])

  useEffect(() => {
    saveSettings(stored)
  }, [stored])

  const update = (change: Partial<StoredSettings>): void => setStored((previous) => ({ ...previous, ...change }))
  const settings: SiteSettings = {
    ...stored,
    isDark: stored.mode === "dark" || (stored.mode === "system" && prefersDark),
    setTheme: (theme) => update({ theme }),
    setMode: (mode) => update({ mode }),
    setPixelSize: (pixelSize) => update({ pixelSize }),
    setLook: (look) => update({ look }),
  }
  const resolvedPixelSize = stored.pixelSize === "auto" ? (isWideScreen ? 3 : 2) : stored.pixelSize

  const site = (
    <>
      <SiteNav route={route} settings={settings} />
      {route.page === "home" ? <HomePage settings={settings} /> : <DocsPage page={findDocPage(route.id)} siteLook={stored.look} />}
      <Toaster />
    </>
  )

  return (
    <LcdProvider theme={stored.theme} mode={stored.mode} pixelSize={resolvedPixelSize} className="site-root">
      {stored.look === "screen" ? (
        <LcdScreen size="flow" pixelSize={resolvedPixelSize} label="LCDesign">
          {site}
        </LcdScreen>
      ) : (
        <div className="site-plain">{site}</div>
      )}
    </LcdProvider>
  )
}
