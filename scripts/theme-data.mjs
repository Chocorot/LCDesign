// Read the two theme sources (tokens.css and themes.ts) without a TS build.
import { readFileSync } from "node:fs"
import { join, dirname } from "node:path"
import { fileURLToPath } from "node:url"

export const root = join(dirname(fileURLToPath(import.meta.url)), "..")

/** { id: { panel, ink } } from tokens.css. */
export function themesFromCss() {
  const css = readFileSync(join(root, "src/styles/tokens.css"), "utf8")
  const pattern = /\[data-lcd-theme="([a-z]+)"\]\s*\{\s*--lcd-panel:\s*(#[0-9a-f]{6});\s*--lcd-ink:\s*(#[0-9a-f]{6});\s*\}/gi
  return Object.fromEntries([...css.matchAll(pattern)].map(([, id, panel, ink]) => [id, { panel: panel.toLowerCase(), ink: ink.toLowerCase() }]))
}

/** { id: { panel, ink } } from themes.ts. */
export function themesFromTs() {
  const ts = readFileSync(join(root, "src/lib/themes.ts"), "utf8")
  const pattern = /\{\s*id:\s*"([a-z]+)",\s*label:\s*"[^"]+",\s*panel:\s*"(#[0-9a-f]{6})",\s*ink:\s*"(#[0-9a-f]{6})"\s*\}/gi
  return Object.fromEntries([...ts.matchAll(pattern)].map(([, id, panel, ink]) => [id, { panel: panel.toLowerCase(), ink: ink.toLowerCase() }]))
}

/** Ink share (0-1) of --lcd-mid, read from tokens.css. */
export function midInkShare() {
  const css = readFileSync(join(root, "src/styles/tokens.css"), "utf8")
  const match = css.match(/--lcd-mid:\s*color-mix\(in srgb, var\(--lcd-on\) (\d+)%/)
  if (!match) throw new Error("--lcd-mid not found in tokens.css")
  return Number(match[1]) / 100
}
