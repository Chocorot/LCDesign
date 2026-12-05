// Renders the 9x9 LCDesign mark from showcase/public/favicon.svg (light
// colours) to crisp PNGs for browsers without SVG favicons and for iOS:
//   showcase/public/favicon.png           36x36, transparent cut corners
//   showcase/public/apple-touch-icon.png  180x180, opaque (iOS paints alpha black)
// Run after changing favicon.svg: node scripts/favicon-png.mjs
import { readFileSync, writeFileSync } from "node:fs"
import { crc32, deflateSync } from "node:zlib"

const publicDir = new URL("../showcase/public/", import.meta.url)
const svg = readFileSync(new URL("favicon.svg", publicDir), "utf8")

const litPath = svg.match(/class="lit" d="([^"]+)"/)?.[1]
if (!litPath) throw new Error("favicon.svg: no .lit path")
const litCells = new Set([...litPath.matchAll(/M(\d+) (\d+)/g)].map(([, x, y]) => `${x},${y}`))

const lit = [0x0f, 0x26, 0x16, 255]
const glass = [0x8b, 0xab, 0x8a, 255]
const panel = [0xa3, 0xc4, 0xa0, 255] // Green light --lcd-panel, behind the touch icon
const clear = [0, 0, 0, 0]

function cellColour(x, y) {
  if (litCells.has(`${x},${y}`)) return lit
  if (x >= 1 && x <= 7 && y >= 1 && y <= 7) return glass
  return clear
}

function chunk(type, data) {
  const typeAndData = Buffer.concat([Buffer.from(type, "ascii"), data])
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const checksum = Buffer.alloc(4)
  checksum.writeUInt32BE(crc32(typeAndData))
  return Buffer.concat([length, typeAndData, checksum])
}

function renderPng(scale, padding, isOpaque) {
  const size = 9 * scale + 2 * padding
  const rows = []
  for (let py = 0; py < size; py++) {
    const row = [0] // filter: none
    for (let px = 0; px < size; px++) {
      const gx = Math.floor((px - padding) / scale)
      const gy = Math.floor((py - padding) / scale)
      const isInside = gx >= 0 && gx < 9 && gy >= 0 && gy < 9 && px >= padding && py >= padding
      const colour = isInside ? cellColour(gx, gy) : clear
      row.push(...(isOpaque && colour === clear ? panel : colour))
    }
    rows.push(Buffer.from(row))
  }
  const header = Buffer.alloc(13)
  header.writeUInt32BE(size, 0)
  header.writeUInt32BE(size, 4)
  header.set([8, 6, 0, 0, 0], 8) // 8-bit RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(Buffer.concat(rows), { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ])
}

writeFileSync(new URL("favicon.png", publicDir), renderPng(4, 0, false))
writeFileSync(new URL("apple-touch-icon.png", publicDir), renderPng(18, 9, true))
console.log("wrote favicon.png (36), apple-touch-icon.png (180)")
