export type Route = { page: "home" } | { page: "docs"; id: string | undefined }

/** "/" = home, "/docs/<id>/" (or legacy "#/docs/<id>") = a docs page. */
export function parseRoute(pathOrHash: string): Route {
  const clean = pathOrHash.replace(/^#/, "")
  const match = clean.match(/(?:^|\/)docs(?:\/([\w-]+))?\/?$/)
  if (!match) return { page: "home" }
  return { page: "docs", id: match[1] }
}

export const homeHref = "/"

export function docsHref(id: string): string {
  return `/docs/${id}/`
}

export function routeHref(route: Route): string {
  if (route.page === "home") return homeHref
  return route.id ? docsHref(route.id) : "/docs/install/"
}

export const githubHref = "https://github.com/Chocorot/LCDesign"

export const npmHref = "https://www.npmjs.com/package/@chocorot/lcdesign"

export const packageVersion: string = __LCDESIGN_VERSION__
