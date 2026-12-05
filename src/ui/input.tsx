import type { ComponentProps, ReactElement } from "react"
import { cn } from "../lib/cn"
import { PixelIcon } from "../icons/pixel-icon"

export function Input({ className, ...props }: ComponentProps<"input">): ReactElement {
  return <input className={cn("lcd-input", className)} {...props} />
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">): ReactElement {
  return <textarea className={cn("lcd-input", className)} {...props} />
}

/** Native select (keyboard and screen readers for free) with a pixel arrow. */
export function Select({ className, ...props }: ComponentProps<"select">): ReactElement {
  return (
    <span className={cn("lcd-select", className)}>
      <select className="lcd-input" {...props} />
      <PixelIcon name="caret-down" />
    </span>
  )
}
