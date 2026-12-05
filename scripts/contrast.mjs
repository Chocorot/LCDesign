// WCAG contrast of every theme. Both modes use the same two colours, so one
// pair per theme covers light and dark. Mixed shades are checked too.
import { midInkShare, themesFromCss } from "./theme-data.mjs"

const TEXT_MIN = 4.5 // body text: ink on panel
const MUTED_MIN = 3 // --lcd-mid on the background: muted and disabled text
const MID_INK_SHARE = midInkShare()

function toRgb(hex) {
  const value = parseInt(hex.slice(1), 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}

function mix(foreground, background, share) {
  return foreground.map((channel, index) => channel * share + background[index] * (1 - share))
}

function luminance(rgb) {
  const [r, g, b] = rgb.map((channel) => {
    const c = channel / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

let failures = 0
for (const [id, { panel, ink }] of Object.entries(themesFromCss())) {
  const panelRgb = toRgb(panel)
  const inkRgb = toRgb(ink)
  const text = contrast(panelRgb, inkRgb)
  const mutedLight = contrast(mix(inkRgb, panelRgb, MID_INK_SHARE), panelRgb)
  const mutedDark = contrast(mix(panelRgb, inkRgb, MID_INK_SHARE), inkRgb)
  const ok = text >= TEXT_MIN && mutedLight >= MUTED_MIN && mutedDark >= MUTED_MIN
  if (!ok) failures++
  console.log(`${ok ? "ok  " : "FAIL"} ${id.padEnd(6)} text ${text.toFixed(2)}  muted light ${mutedLight.toFixed(2)}  muted dark ${mutedDark.toFixed(2)}`)
}
if (failures) {
  console.error(`${failures} theme(s) below contrast minimums (text ${TEXT_MIN}, muted ${MUTED_MIN}).`)
  process.exit(1)
}
