// Turns an image into LCD pixels for LCDImage: one small canvas per image,
// computed once (when the image is near the viewport) and cached.
import { ditherToInk, luminance } from "./dither"
import type { LCDDither } from "./dither"

export type LCDImageFit = "cover" | "contain"

export interface LCDImageJob {
  src: string
  cols: number
  rows: number
  mode: "color" | "mono"
  fit: LCDImageFit
  dither: LCDDither
  threshold: number
}

/** color: colour pixels for a canvas. mono: a 1-bit alpha mask (PNG data URL) for CSS mask-image. */
export type LCDImageResult = { kind: "pixels"; pixels: ImageData } | { kind: "mask"; maskUrl: string }

/** Larger screens are processed at this size and scaled (rare; keeps work bounded). */
const MAX_COLS = 640
const MAX_ROWS = 480
const CACHE_LIMIT = 32

// Data URLs, not blob URLs: an evicted entry may still be on screen, and a
// data URL needs no revoking.
const cache = new Map<string, Promise<LCDImageResult>>()

function jobKey(job: LCDImageJob): string {
  const ditherKey = job.mode === "mono" ? `${job.dither}|${job.threshold}` : ""
  return `${job.src}|${job.cols}x${job.rows}|${job.mode}|${job.fit}|${ditherKey}`
}

function loadImage(src: string): Promise<HTMLImageElement> {
  const image = new Image()
  // Needed to read pixels of a cross-origin image (the server must send CORS headers).
  image.crossOrigin = "anonymous"
  image.src = src
  return image.decode().then(() => image)
}

/** Draw `image` into cols x rows like object-fit. contain leaves the margins transparent (panel). */
function drawFitted(context: CanvasRenderingContext2D, image: HTMLImageElement, cols: number, rows: number, fit: LCDImageFit): void {
  const imageWidth = image.naturalWidth
  const imageHeight = image.naturalHeight
  context.imageSmoothingEnabled = true
  context.imageSmoothingQuality = "high"
  if (fit === "contain") {
    const scale = Math.min(cols / imageWidth, rows / imageHeight)
    const width = imageWidth * scale
    const height = imageHeight * scale
    context.drawImage(image, (cols - width) / 2, (rows - height) / 2, width, height)
    return
  }
  const scale = Math.max(cols / imageWidth, rows / imageHeight)
  const sourceWidth = cols / scale
  const sourceHeight = rows / scale
  context.drawImage(image, (imageWidth - sourceWidth) / 2, (imageHeight - sourceHeight) / 2, sourceWidth, sourceHeight, 0, 0, cols, rows)
}

function createContext(cols: number, rows: number): CanvasRenderingContext2D {
  const canvas = document.createElement("canvas")
  canvas.width = cols
  canvas.height = rows
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) throw new Error("LCDImage: 2D canvas is not available")
  return context
}

/** Ink pixels opaque, panel pixels transparent: the CSS paints ink through it. */
function maskDataUrl(ink: Uint8Array, cols: number, rows: number): string {
  const context = createContext(cols, rows)
  const mask = context.createImageData(cols, rows)
  for (let index = 0; index < ink.length; index++) mask.data[index * 4 + 3] = ink[index] ? 255 : 0
  context.putImageData(mask, 0, 0)
  return context.canvas.toDataURL("image/png")
}

async function runJob(job: LCDImageJob): Promise<LCDImageResult> {
  const image = await loadImage(job.src)
  const cols = Math.min(job.cols, MAX_COLS)
  const rows = Math.min(job.rows, MAX_ROWS)
  const context = createContext(cols, rows)
  drawFitted(context, image, cols, rows, job.fit)
  const pixels = context.getImageData(0, 0, cols, rows)
  if (job.mode === "color") return { kind: "pixels", pixels }
  const ink = ditherToInk(luminance(pixels.data, cols * rows), cols, rows, job.dither, job.threshold)
  return { kind: "mask", maskUrl: maskDataUrl(ink, cols, rows) }
}

/** The processed image, from the cache when the same job ran before. Rejects if it cannot load or read the image. */
export function processLCDImage(job: LCDImageJob): Promise<LCDImageResult> {
  const key = jobKey(job)
  const cached = cache.get(key)
  if (cached) {
    // Most recently used goes last.
    cache.delete(key)
    cache.set(key, cached)
    return cached
  }
  const result = runJob(job)
  cache.set(key, result)
  result.catch(() => cache.delete(key))
  if (cache.size > CACHE_LIMIT) {
    const oldest = cache.keys().next().value
    if (oldest !== undefined) cache.delete(oldest)
  }
  return result
}
