import type { ComponentProps, ReactElement } from "react"
import { cn } from "../lib/cn"

/**
 * 7x7 pixel icons drawn as bitmaps ("#" = lit). Smooth icon sets (lucide)
 * break the pixel grid, so LCD UIs use these. Add an icon by adding a bitmap.
 */
const bitmaps = {
  "caret-down": [".......", ".......", "#######", ".#####.", "..###..", "...#...", "......."],
  "caret-right": ["..#....", "..##...", "..###..", "..####.", "..###..", "..##...", "..#...."],
  check: [".......", "......#", ".....#.", "#...#..", ".#.#...", "..#....", "......."],
  close: ["#.....#", ".#...#.", "..#.#..", "...#...", "..#.#..", ".#...#.", "#.....#"],
  plus: ["...#...", "...#...", "...#...", "#######", "...#...", "...#...", "...#..."],
  minus: [".......", ".......", ".......", "#######", ".......", ".......", "......."],
  gear: ["...#...", ".#.#.#.", "..###..", "###.###", "..###..", ".#.#.#.", "...#..."],
  alert: ["...#...", "..#.#..", "..#.#..", ".#.#.#.", ".#...#.", "#..#..#", "#######"],
  info: [".#####.", "#..#..#", "#.....#", "#..#..#", "#..#..#", "#..#..#", ".#####."],
  copy: ["####...", "#..#...", "#.####.", "#.#..#.", "###..#.", "..#..#.", "..####."],
  menu: ["#######", ".......", ".......", "#######", ".......", ".......", "#######"],
  search: [".###...", "#...#..", "#...#..", "#...#..", ".###...", "....##.", ".....##"],
  "arrow-left": ["...#...", "..#....", ".#.....", "#######", ".#.....", "..#....", "...#..."],
  "arrow-right": ["...#...", "....#..", ".....#.", "#######", ".....#.", "....#..", "...#..."],
  user: ["..###..", ".#...#.", ".#...#.", "..###..", ".......", ".#####.", "#.....#"],
  heart: [".......", ".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."],
  sun: ["#..#..#", ".#...#.", "..###..", "#.###.#", "..###..", ".#...#.", "#..#..#"],
  moon: ["..###..", ".##....", "##.....", "##.....", "##.....", ".##....", "..###.."],
  home: ["...#...", "..###..", ".#####.", "#######", ".#...#.", ".#.#.#.", ".#.#.#."],
  external: ["....###", ".....##", "###.#.#", "#..#...", "#.....#", "#.....#", "#######"],
  refresh: ["..###.#", ".#...##", "#...###", "#......", "#.....#", ".#...#.", "..###.."],
  globe: [".#####.", "#..#..#", "#######", "#..#..#", "#######", "#..#..#", ".#####."],
  star: ["...#...", "...#...", "#######", ".#####.", "..###..", ".##.##.", "#.....#"],
  play: [".#.....", ".##....", ".###...", ".####..", ".###...", ".##....", ".#....."],
  trash: ["..###..", "#######", ".#...#.", ".#.#.#.", ".#.#.#.", ".#.#.#.", "..###.."],
  sound: ["...#...", "..##.#.", "####..#", "####..#", "####..#", "..##.#.", "...#..."],
  download: ["...#...", "...#...", ".#.#.#.", "..###..", "...#...", "#.....#", "#######"],
  upload: ["...#...", "..###..", ".#.#.#.", "...#...", "...#...", "#.....#", "#######"],
  code: [".......", "..#.#..", ".#...#.", "#.....#", ".#...#.", "..#.#..", "......."],
} as const satisfies Record<string, readonly string[]>

export type PixelIconName = keyof typeof bitmaps

export const pixelIconNames: readonly PixelIconName[] = Object.keys(bitmaps) as PixelIconName[]

function bitmapToPath(rows: readonly string[]): string {
  return rows
    .flatMap((row, y) => [...row].map((cell, x) => (cell === "#" ? `M${x} ${y}h1v1h-1z` : "")))
    .join("")
}

const paths: Record<PixelIconName, string> = Object.fromEntries(
  pixelIconNames.map((name) => [name, bitmapToPath(bitmaps[name])]),
) as Record<PixelIconName, string>

export interface PixelIconProps extends Omit<ComponentProps<"svg">, "children"> {
  name: PixelIconName
  /** Accessible name. Without it the icon is decorative (aria-hidden). */
  label?: string
}

/** A 7x7 pixel icon, 7 LCD pixels square, in the current text colour. */
export function PixelIcon({ name, label, className, style, ...props }: PixelIconProps): ReactElement {
  return (
    <svg
      viewBox="0 0 7 7"
      className={cn("lcd-pixel-icon", className)}
      style={{ width: "calc(var(--lcd-px) * 7)", height: "calc(var(--lcd-px) * 7)", ...style }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...props}
    >
      <path d={paths[name]} />
    </svg>
  )
}
