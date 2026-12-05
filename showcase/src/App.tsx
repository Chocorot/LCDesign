import { Suspense, lazy, useEffect, useState } from "react"
import type { ReactElement } from "react"
import { LcdProvider, LcdScreen, Toaster } from "@chocorot/lcdesign"
import { findDocPage } from "./catalog"
import { parseRoute } from "./routes"
import { loadSettings, saveSettings } from "./settings"
import type { SiteSettings, StoredSettings } from "./settings"
import { HomePage } from "./site/HomePage"
import { SiteNav } from "./site/SiteNav"
import { useHashRoute } from "./use-hash-route"
import { useMediaQuery } from "./use-media-query"

/** The docs page and its 23 examples are a separate chunk: Home doesn't need them. */
const loadDocsPage = (): Promise<typeof import("./site/DocsPage")> => import("./site/DocsPage")
const DocsPage = lazy(() => loadDocsPage().then((docsModule) => ({ default: docsModule.DocsPage })))

/** Fetch the docs chunk once the browser is idle, so opening Docs is instant. */
function prefetchDocsPage(): void {
  // Safari has no requestIdleCallback.
  if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(() => void loadDocsPage())
  else setTimeout(() => void loadDocsPage(), 1500)
}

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

  useEffect(prefetchDocsPage, [])

  useEffect(() => {
    saveSettings(stored)
    // Same attributes index.html sets before first paint.
    document.documentElement.setAttribute("data-lcd-theme", stored.theme)
    document.documentElement.setAttribute("data-lcd-mode", stored.mode)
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
      {route.page === "home" ? <HomePage settings={settings} /> : (
        <Suspense fallback={null}>
          <DocsPage page={findDocPage(route.id)} siteLook={stored.look} />
        </Suspense>
      )}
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
