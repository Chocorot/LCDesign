import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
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

test("index.html includes canonical, Open Graph, Twitter, manifest and JSON-LD tags", () => {
  const html = read("showcase/index.html")
  assert.match(html, /<meta\s+name="description"/)
  assert.match(html, /<link\s+rel="canonical"\s+href="https:\/\/lcdesign\.chocorot\.net\/"/)
  assert.match(html, /<link\s+rel="manifest"\s+href="\/manifest\.webmanifest"/)
  assert.match(html, /<meta\s+property="og:image"\s+content="https:\/\/lcdesign\.chocorot\.net\/og-image\.png"/)
  assert.match(html, /<meta\s+name="twitter:card"\s+content="summary_large_image"/)
  assert.match(html, /<script\s+id="lcd-jsonld"\s+type="application\/ld\+json">/)
})

test("OG image is a 1200x630 PNG and manifest icons exist", () => {
  const og = readFileSync(join(root, "showcase/public/og-image.png"))
  assert.equal(og.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", "og-image.png is not a PNG")
  assert.equal(og.readUInt32BE(16), 1200, "og-image.png width must be 1200")
  assert.equal(og.readUInt32BE(20), 630, "og-image.png height must be 630")

  const manifest = JSON.parse(read("showcase/public/manifest.webmanifest"))
  assert.equal(manifest.name, "LCDesign")
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0)
  for (const icon of manifest.icons) {
    assert.ok(existsSync(join(root, "showcase/public", icon.src.replace(/^\//, ""))), `missing icon ${icon.src}`)
  }
})
