import { test } from "node:test"
import assert from "node:assert/strict"
import { themesFromCss, themesFromTs } from "../scripts/theme-data.mjs"

test("tokens.css and themes.ts define the same themes and colours", () => {
  const fromCss = themesFromCss()
  const fromTs = themesFromTs()
  assert.ok(Object.keys(fromTs).length > 0, "no themes parsed from themes.ts (did its format change?)")
  assert.deepEqual(fromCss, fromTs)
})
