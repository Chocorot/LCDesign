import { useEffect, useState } from "react"
import { parseRoute, routeHref } from "./routes"
import type { Route } from "./routes"

const NAVIGATE_EVENT = "lcd:navigate"

function readCurrentRoute(): Route {
  if (window.location.hash.startsWith("#/")) return parseRoute(window.location.hash)
  return parseRoute(window.location.pathname)
}

/** Client-side navigation via History API (falls back cleanly for right-click / crawlers). */
export function navigate(href: string): void {
  if (window.location.pathname === href && !window.location.hash) return
  window.history.pushState(null, "", href)
  window.dispatchEvent(new Event(NAVIGATE_EVENT))
}

/** The active route from pathname (or legacy #/docs/... hash), synced with back/forward. */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(readCurrentRoute)

  useEffect(() => {
    const syncFromHash = (): void => {
      if (window.location.hash.startsWith("#/")) {
        const target = routeHref(parseRoute(window.location.hash))
        window.history.replaceState(null, "", target)
      }
    }

    syncFromHash()

    const update = (): void => {
      syncFromHash()
      setRoute(readCurrentRoute())
    }
    window.addEventListener("popstate", update)
    window.addEventListener("hashchange", update)
    window.addEventListener(NAVIGATE_EVENT, update)
    return () => {
      window.removeEventListener("popstate", update)
      window.removeEventListener("hashchange", update)
      window.removeEventListener(NAVIGATE_EVENT, update)
    }
  }, [])

  return route
}
