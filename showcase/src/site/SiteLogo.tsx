import type { ReactElement } from "react"

/**
 * The LCDesign mark: a 9x9 screen (corner pixels cut) with a smiling face lit
 * on it. The screen glass behind the face is the ghost-cell shade. Keep in step
 * with showcase/public/favicon.svg and docs/logo.svg.
 */
const litBitmap: readonly string[] = [
  ".#######.",
  "#.......#",
  "#.##.##.#",
  "#.##.##.#",
  "#.......#",
  "#.#...#.#",
  "#..###..#",
  "#.......#",
  ".#######.",
]

function bitmapToPath(rows: readonly string[]): string {
  return rows
    .flatMap((row, y) => [...row].map((cell, x) => (cell === "#" ? `M${x} ${y}h1v1h-1z` : "")))
    .join("")
}

const litPath: string = bitmapToPath(litBitmap)

/** The site's logo mark, 9 LCD pixels square, in the current theme. */
export function SiteLogo(): ReactElement {
  return (
    <svg viewBox="0 0 9 9" className="site-logo" shapeRendering="crispEdges" aria-hidden="true">
      <rect className="site-logo__glass" x="1" y="1" width="7" height="7" />
      <path className="site-logo__lit" d={litPath} />
    </svg>
  )
}
