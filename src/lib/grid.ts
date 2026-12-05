/** Below this many real px per LCD pixel the dot grid only greys the colours. */
export const MIN_GRID_PIXEL_SIZE = 3

/** grid="auto": on when one LCD pixel is 3+ real px (on while unknown, e.g. during SSR). */
export function resolveGrid(grid: "auto" | "on" | "off", pixelSize: number | undefined): "on" | "off" {
  if (grid !== "auto") return grid
  if (pixelSize === undefined) return "on"
  return pixelSize >= MIN_GRID_PIXEL_SIZE ? "on" : "off"
}
