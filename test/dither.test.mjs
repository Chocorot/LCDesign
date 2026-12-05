import { test } from "node:test"
import assert from "node:assert/strict"
import { ditherToInk, luminance } from "../src/lib/dither.ts"

const methods = ["atkinson", "bayer", "none"]
const flat = (value, count) => new Float32Array(count).fill(value)
const inkShare = (ink) => ink.reduce((sum, bit) => sum + bit, 0) / ink.length

test("black is all ink, white is no ink, output is one value per pixel", () => {
  for (const method of methods) {
    const black = ditherToInk(flat(0, 64), 8, 8, method, 0.5)
    const white = ditherToInk(flat(1, 64), 8, 8, method, 0.5)
    assert.equal(black.length, 64, method)
    assert.equal(inkShare(black), 1, `${method} black`)
    assert.equal(inkShare(white), 0, `${method} white`)
  }
})

test("mid grey dithers to about half ink", () => {
  for (const method of ["atkinson", "bayer"]) {
    const share = inkShare(ditherToInk(flat(0.5, 32 * 32), 32, 32, method, 0.5))
    assert.ok(share > 0.4 && share < 0.6, `${method}: ${share}`)
  }
})

test("a higher threshold gives more ink", () => {
  for (const method of methods) {
    const low = inkShare(ditherToInk(flat(0.45, 256), 16, 16, method, 0.3))
    const high = inkShare(ditherToInk(flat(0.45, 256), 16, 16, method, 0.7))
    assert.ok(high > low, `${method}: ${low} -> ${high}`)
  }
})

test("luminance: black, white, and transparent counts as white", () => {
  const rgba = new Uint8ClampedArray([0, 0, 0, 255, 255, 255, 255, 255, 0, 0, 0, 0])
  assert.deepEqual([...luminance(rgba, 3)], [0, 1, 1])
})
