import type { ComponentProps, ReactElement, ReactNode } from "react"
import { cn } from "../lib/cn"

export interface CollapseProps extends Omit<ComponentProps<"details">, "title"> {
  title: ReactNode
}

/** Native details/summary: works without JS. Stack several for an accordion. */
export function Collapse({ title, className, children, ...props }: CollapseProps): ReactElement {
  return (
    <details className={cn("lcd-collapse", className)} {...props}>
      <summary>{title}</summary>
      <div className="lcd-collapse__body">{children}</div>
    </details>
  )
}
