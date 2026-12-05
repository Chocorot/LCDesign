import type { ComponentProps, ReactElement } from "react"
import { cn } from "../lib/cn"

/** Solid inverted label (status, count). */
export function Badge({ className, ...props }: ComponentProps<"span">): ReactElement {
  return <span className={cn("lcd-badge", className)} {...props} />
}

/** Outlined label. */
export function Tag({ className, ...props }: ComponentProps<"span">): ReactElement {
  return <span className={cn("lcd-tag", className)} {...props} />
}

export function Kbd({ className, ...props }: ComponentProps<"kbd">): ReactElement {
  return <kbd className={cn("lcd-kbd", className)} {...props} />
}

export interface HeadingProps extends ComponentProps<"h1"> {
  /** 1 = double size, 2 = bold, 3 = muted. */
  level?: 1 | 2 | 3
}

export function Heading({ level = 1, className, ...props }: HeadingProps): ReactElement {
  const Tag = (["h1", "h2", "h3"] as const)[level - 1]
  return <Tag className={cn("lcd-heading", className)} data-level={level} {...props} />
}

export function Text({ className, ...props }: ComponentProps<"p">): ReactElement {
  return <p className={cn("lcd-text", className)} {...props} />
}

export interface SeparatorProps extends ComponentProps<"hr"> {
  orientation?: "horizontal" | "vertical"
  variant?: "solid" | "dotted" | "dither"
}

export function Separator({ orientation = "horizontal", variant = "solid", className, ...props }: SeparatorProps): ReactElement {
  return (
    <hr
      aria-orientation={orientation}
      className={cn("lcd-separator", className)}
      data-orientation={orientation}
      data-variant={variant}
      {...props}
    />
  )
}

/** A table with pixel borders and an inverted header; scrolls sideways when wide. */
export function Table({ className, ...props }: ComponentProps<"table">): ReactElement {
  return (
    <div className="lcd-table-wrap">
      <table className={cn("lcd-table", className)} {...props} />
    </div>
  )
}

export interface AvatarProps extends Omit<ComponentProps<"span">, "children"> {
  /** Image; shown pixelated and in the panel's two colours. */
  src?: string
  alt: string
  /** Shown when there is no image. */
  initials?: string
  /** Size in LCD pixels. Default 16. */
  size?: number
}

export function Avatar({ src, alt, initials, size = 16, className, style, ...props }: AvatarProps): ReactElement {
  const box = `calc(var(--lcd-px) * ${size})`
  return (
    <span className={cn("lcd-avatar", className)} style={{ width: box, height: box, ...style }} {...props}>
      {src ? <img src={src} alt={alt} /> : <span aria-label={alt} role="img">{initials ?? alt.slice(0, 2).toUpperCase()}</span>}
    </span>
  )
}
