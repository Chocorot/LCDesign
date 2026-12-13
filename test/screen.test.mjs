import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { root } from "../scripts/theme-data.mjs"

const baseCss = readFileSync(join(root, "src/styles/base.css"), "utf8")
const componentsCss = readFileSync(join(root, "src/styles/components.css"), "utf8")

test("flow screen sets min-width: 0 and max-width: 100% alongside overflow: clip", () => {
  const match = baseCss.match(/\.lcd-screen\[data-lcd-size="flow"\]\s*\{([^}]+)\}/)
  assert.ok(match, "flow screen rule not found in base.css")
  assert.match(match[1], /\boverflow:\s*clip\b/)
  assert.match(match[1], /\bmin-width:\s*0\b/)
  assert.match(match[1], /\bmax-width:\s*100%;/)
})

test("flow screen content sets min-width: 0", () => {
  const match = baseCss.match(/\.lcd-screen\[data-lcd-size="flow"\]\s*>\s*\.lcd-screen__content\s*\{([^}]+)\}/)
  assert.ok(match, "flow screen content rule not found in base.css")
  assert.match(match[1], /\bmin-width:\s*0\b/)
})

test("mixed %/length round() width rules are guarded by @supports", () => {
  assert.match(baseCss, /@supports\s*\(width:\s*round\(down,\s*100%,\s*1px\)\)/)
  assert.match(componentsCss, /@supports\s*\(width:\s*round\(down,\s*100%,\s*1px\)\)/)
})

test("NavBar sets explicit width: 100% and min-width: 0 on its size container", () => {
  const match = componentsCss.match(/\.lcd-navbar\s*\{([^}]+)\}/)
  assert.ok(match, "NavBar rule not found in components.css")
  assert.match(match[1], /\bwidth:\s*100%;/)
  assert.match(match[1], /\bmin-width:\s*0\b/)
})
