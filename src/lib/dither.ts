// 1-bit conversion for LCDImage mono mode. Pure functions, no DOM and no
// imports, so test/dither.test.mjs can import this file directly in Node.

/** atkinson = classic 1-bit Mac, bayer = ordered 4x4 crosshatch, none = plain threshold. */
export type LCDDither = "atkinson" | "bayer" | "none"

/** Rec. 709 luma of sRGB pixels, 0 (black) to 1 (white). Transparent pixels count as white (panel). */
export function luminance(rgba: Uint8ClampedArray, pixelCount: number): Float32Array {
  const values = new Float32Array(pixelCount)
  for (let index = 0; index < pixelCount; index++) {
    const offset = index * 4
    const luma = (0.2126 * rgba[offset] + 0.7152 * rgba[offset + 1] + 0.0722 * rgba[offset + 2]) / 255
    const alpha = rgba[offset + 3] / 255
    values[index] = luma * alpha + (1 - alpha)
  }
  return values
}

// Atkinson spreads 6/8 of the error (the lost 2/8 gives its contrast).
const ATKINSON_NEIGHBOURS: readonly (readonly [number, number])[] = [
  [1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2],
]

function atkinson(values: Float32Array, cols: number, rows: number, threshold: number): Uint8Array {
  const work = Float32Array.from(values)
  const ink = new Uint8Array(cols * rows)
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const index = y * cols + x
      const isInk = work[index] < threshold
      ink[index] = isInk ? 1 : 0
      const error = (work[index] - (isInk ? 0 : 1)) / 8
      for (const [dx, dy] of ATKINSON_NEIGHBOURS) {
        const nx = x + dx
        const ny = y + dy
        if (nx < 0 || nx >= cols || ny >= rows) continue
        work[ny * cols + nx] += error
      }
    }
  }
  return ink
}

const BAYER_4X4: readonly number[] = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]

function bayer(values: Float32Array, cols: number, rows: number, threshold: number): Uint8Array {
  const ink = new Uint8Array(cols * rows)
  const shift = threshold - 0.5
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const index = y * cols + x
      const cell = (BAYER_4X4[(y % 4) * 4 + (x % 4)] + 0.5) / 16
      ink[index] = values[index] < cell + shift ? 1 : 0
    }
  }
  return ink
}

function plainThreshold(values: Float32Array, threshold: number): Uint8Array {
  return Uint8Array.from(values, (value) => (value < threshold ? 1 : 0))
}

/**
 * 1 where the LCD pixel is ink (dark part of the image), 0 where it is panel.
 * `threshold` (0-1) is the brightness split: higher = more ink.
 */
export function ditherToInk(values: Float32Array, cols: number, rows: number, method: LCDDither, threshold: number): Uint8Array {
  if (method === "atkinson") return atkinson(values, cols, rows, threshold)
  if (method === "bayer") return bayer(values, cols, rows, threshold)
  return plainThreshold(values, threshold)
}
