import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { root } from "../scripts/theme-data.mjs"

const normalise = (range) => range.replace(/\s+/g, "")

test("the core font subsets match the unicode-range in tokens.css", () => {
  const css = readFileSync(join(root, "src/styles/tokens.css"), "utf8")
  const script = readFileSync(join(root, "scripts/subset-fonts.sh"), "utf8")
  const subset = script.match(/UNICODES="([^"]+)"/)
  assert.ok(subset, "UNICODES not found in scripts/subset-fonts.sh")

  const coreFaces = [...css.matchAll(/url\("\.\.\/fonts\/(Monocraft[\w-]*-core\.woff2)"\)[\s\S]*?unicode-range:\s*([^;]+);/g)]
  assert.equal(coreFaces.length, 2, "expected a core face for 400 and 700")
  for (const [, file, range] of coreFaces) {
    assert.equal(normalise(range), normalise(subset[1]), `${file} unicode-range`)
    assert.ok(existsSync(join(root, "src/fonts", file)), `${file} is missing; run scripts/subset-fonts.sh`)
  }
})
