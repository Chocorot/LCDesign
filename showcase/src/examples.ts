// Example components, props tables and sources. Imported only by the docs
// page, so the home page never downloads them.
import type { ComponentType } from "react"
import { apiByPage } from "./api"
import type { ComponentApi } from "./api"

const modules = import.meta.glob<{ default: ComponentType }>("./examples/*.tsx", { eager: true })
// Not eager: each source is its own small chunk, fetched when its Code tab opens.
const sources = import.meta.glob<string>("./examples/*.tsx", { query: "?raw", import: "default" })

function examplePath(id: string): string {
  return `./examples/${id}.tsx`
}

export function exampleComponent(id: string): ComponentType {
  const exampleModule = modules[examplePath(id)]
  if (!exampleModule) throw new Error(`Missing example file ${examplePath(id)}`)
  return exampleModule.default
}

export function exampleApi(id: string): readonly ComponentApi[] {
  return apiByPage[id] ?? []
}

/** The example file's own source. */
export function loadExampleSource(id: string): Promise<string> {
  const load = sources[examplePath(id)]
  if (!load) return Promise.reject(new Error(`Missing example file ${examplePath(id)}`))
  return load()
}
