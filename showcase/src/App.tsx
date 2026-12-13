import { Suspense, lazy, useEffect, useState } from "react"
import type { MouseEvent, ReactElement } from "react"
import { LCDProvider, LCDScreen, Toaster } from "@chocorot/lcdesign"
import { findDocPage } from "./catalog"
import { packageVersion } from "./routes"
import { applyDocumentSeo, docPageSeo, homeSeo } from "./seo"
import { loadSettings, saveSettings } from "./settings"
import type { SiteSettings, StoredSettings } from "./settings"
import { HomePage } from "./site/HomePage"
import { SiteNav } from "./site/SiteNav"
import { navigate, useRoute } from "./use-route"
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

/** Intercept plain left-clicks on internal links for instant SPA navigation. */
function handleInternalLinkClick(event: MouseEvent<HTMLDivElement>): void {
  if (event.defaultPrevented || event.button !== 0) return
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  if (!(event.target instanceof Element)) return
  const anchor = event.target.closest<HTMLAnchorElement>("a[href]")
  if (!anchor || anchor.target || anchor.hasAttribute("download")) return
  const rawHref = anchor.getAttribute("href") ?? ""
  if (rawHref.startsWith("#")) return
  const url = new URL(anchor.href, window.location.href)
  if (url.origin !== window.location.origin) return
  if (url.pathname !== "/" && !url.pathname.startsWith("/docs")) return
  event.preventDefault()
  navigate(url.pathname)
}

export function App(): ReactElement {
  const [stored, setStored] = useState<StoredSettings>(loadSettings)
  const isWideScreen = useMediaQuery(WIDE_SCREEN_QUERY)
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)")
  const route = useRoute()
  const activeDocPage = route.page === "docs" ? findDocPage(route.id) : null
  const routeKey = activeDocPage ? `docs/${activeDocPage.id}` : "home"

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [routeKey])

  useEffect(() => {
    applyDocumentSeo(activeDocPage ? docPageSeo(activeDocPage) : homeSeo(packageVersion))
  }, [activeDocPage])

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
      {activeDocPage === null ? <HomePage settings={settings} /> : (
        <Suspense fallback={null}>
          <DocsPage page={activeDocPage} siteLook={stored.look} />
        </Suspense>
      )}
      <Toaster />
    </>
  )

  return (
    <LCDProvider theme={stored.theme} mode={stored.mode} pixelSize={resolvedPixelSize} className="site-root" onClick={handleInternalLinkClick}>
      {stored.look === "screen" ? (
        <LCDScreen size="flow" pixelSize={resolvedPixelSize} label="LCDesign">
          {site}
        </LCDScreen>
      ) : (
        <div className="site-plain">{site}</div>
      )}
    </LCDProvider>
  )
}
