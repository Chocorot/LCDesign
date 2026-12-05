import type { ComponentProps, ReactElement } from "react"
import { cn } from "../lib/cn"

/** Native range input with a pixel track and thumb. */
export function Slider({ className, ...props }: Omit<ComponentProps<"input">, "type">): ReactElement {
  return <input type="range" className={cn("lcd-slider", className)} {...props} />
}
