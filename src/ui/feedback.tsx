import type { ComponentProps, ReactElement, ReactNode } from "react"
import { cn } from "../lib/cn"
import { PixelIcon } from "../icons/pixel-icon"
import type { PixelIconName } from "../icons/pixel-icon"

export interface ProgressProps extends Omit<ComponentProps<"div">, "children"> {
  value: number
  max?: number
  /** Number of LCD segments. Default 10. */
  segments?: number
  label: string
}

/** Segmented bar: a segment is lit when the value reaches it. */
export function Progress({ value, max = 100, segments = 10, label, className, ...props }: ProgressProps): ReactElement {
  const litSegments = Math.round((Math.min(Math.max(value, 0), max) / max) * segments)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn("lcd-progress", className)}
      {...props}
    >
      {Array.from({ length: segments }, (_, index) => (
        <span key={index} className="lcd-progress__seg" data-on={index < litSegments} />
      ))}
    </div>
  )
}

export interface SpinnerProps {
  label?: string
  className?: string
}

/** Three blinking pixels. */
export function Spinner({ label = "Loading", className }: SpinnerProps): ReactElement {
  return (
    <span role="status" aria-label={label} className={cn("lcd-spinner", className)}>
      <span />
      <span />
      <span />
    </span>
  )
}

/** Placeholder block in ghost pixels. Size it with style or className. */
export function Skeleton({ className, ...props }: ComponentProps<"div">): ReactElement {
  return <div aria-hidden="true" className={cn("lcd-skeleton", className)} {...props} />
}

export type AlertVariant = "info" | "warning" | "error"

const alertIcons: Record<AlertVariant, PixelIconName> = { info: "info", warning: "alert", error: "close" }

export interface AlertProps extends Omit<ComponentProps<"div">, "title"> {
  variant?: AlertVariant
  title?: ReactNode
}

/** Inline message. Variants differ by border and icon, not by colour. */
export function Alert({ variant = "info", title, className, children, ...props }: AlertProps): ReactElement {
  return (
    <div role={variant === "error" ? "alert" : "status"} data-variant={variant} className={cn("lcd-alert", className)} {...props}>
      <span className="lcd-alert__icon">
        <PixelIcon name={alertIcons[variant]} />
      </span>
      <div>
        {title && <div className="lcd-alert__title">{title}</div>}
        {children}
      </div>
    </div>
  )
}
