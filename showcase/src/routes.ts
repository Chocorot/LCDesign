export type Route = { page: "home" } | { page: "docs"; id: string | undefined }

/** "#/" = home, "#/docs/<id>" = a docs page. */
export function parseRoute(hash: string): Route {
  const match = hash.match(/^\/docs(?:\/([\w-]+))?/)
  if (!match) return { page: "home" }
  return { page: "docs", id: match[1] }
}

export const homeHref = "#/"

export function docsHref(id: string): string {
  return `#/docs/${id}`
}

export const githubHref = "https://github.com/Chocorot/LCDesign"

export const npmHref = "https://www.npmjs.com/package/@chocorot/lcdesign"

export const packageVersion: string = __LCDESIGN_VERSION__
