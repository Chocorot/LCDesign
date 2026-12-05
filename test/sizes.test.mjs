import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { root } from "../scripts/theme-data.mjs"

// Component sizes must be whole LCD pixels (calc(var(--lcd-px) * n)). A raw
// px length breaks the grid. 0 and 1px (the dot-grid hairline) are allowed.
test("components.css uses no raw px sizes", () => {
  const css = readFileSync(join(root, "src/styles/components.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "")
  const rawPx = [...css.matchAll(/(?<![\w-])(\d*\.?\d+)px\b/g)].filter(([, value]) => Number(value) > 1)
  assert.deepEqual(rawPx.map(([match]) => match), [])
})
