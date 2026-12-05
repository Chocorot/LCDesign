import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync, existsSync } from "node:fs"
import { join } from "node:path"
import { root } from "../scripts/theme-data.mjs"

const { exports: exportMap } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"))

test("every export resolves to a real file (a typo only shows up in an app build)", () => {
  for (const [key, target] of Object.entries(exportMap)) {
    assert.ok(existsSync(join(root, target)), `${key} -> ${target} is missing`)
  }
})

test("every file the CSS imports or loads exists", () => {
  const cssFiles = ["src/styles/lcd.css", "src/styles/tokens.css"]
  for (const file of cssFiles) {
    const css = readFileSync(join(root, file), "utf8")
    const references = [...css.matchAll(/(?:@import\s+|url\()"([^"]+)"/g)].map(([, path]) => path)
    for (const reference of references) {
      assert.ok(existsSync(join(root, file, "..", reference)), `${file} references missing ${reference}`)
    }
  }
})

test("every ui, screen and icon module is exported from the barrel", () => {
  const barrel = readFileSync(join(root, "src/index.ts"), "utf8")
  const modules = ["ui/button", "ui/field", "ui/input", "ui/choice", "ui/slider", "ui/number-stepper", "ui/feedback", "ui/card", "ui/tabs", "ui/menu", "ui/collapse", "ui/dialog", "ui/tooltip", "ui/toast", "ui/display", "ui/navigation", "ui/code-block", "screen/lcd-provider", "screen/lcd-screen", "icons/pixel-icon"]
  for (const modulePath of modules) {
    assert.ok(barrel.includes(`"./${modulePath}"`), `src/${modulePath} is not exported from src/index.ts`)
  }
})
