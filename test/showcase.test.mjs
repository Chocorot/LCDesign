import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { root, themesFromTs } from "../scripts/theme-data.mjs"

const read = (path) => readFileSync(join(root, path), "utf8")

test("index.html pre-paint script knows every theme and the default settings", () => {
  const html = read("showcase/index.html")
  const settings = read("showcase/src/settings.ts")
  const themeList = html.match(/\[("[a-z]+"(?:,\s*"[a-z]+")*)\]\.indexOf\(saved\.theme\)/)
  assert.ok(themeList, "theme list not found in index.html")
  assert.deepEqual(JSON.parse(`[${themeList[1]}]`).sort(), Object.keys(themesFromTs()).sort())

  const defaults = settings.match(/defaultSettings: StoredSettings = \{ theme: "([a-z]+)", mode: "([a-z]+)"/)
  assert.ok(defaults, "defaultSettings not found in settings.ts")
  assert.match(html, new RegExp(`var theme = "${defaults[1]}", mode = "${defaults[2]}"`))
  assert.match(html, /localStorage\.getItem\("lcdesign-showcase:settings"\)/)
  assert.match(settings, /STORAGE_KEY = "lcdesign-showcase:settings"/)
})
