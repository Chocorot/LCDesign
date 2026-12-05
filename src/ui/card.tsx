import type { ComponentProps, ReactElement, ReactNode } from "react"
import { Slot } from "radix-ui"
import { cn } from "../lib/cn"

export interface CardProps extends ComponentProps<"div"> {
  /** Lifts on hover and presses in on click. Use with asChild + a link or button. */
  interactive?: boolean
  /** No hard pixel shadow. */
  flat?: boolean
  asChild?: boolean
}

export function Card({ interactive = false, flat = false, asChild = false, className, ...props }: CardProps): ReactElement {
  const Component = asChild ? Slot.Root : "div"
  return (
    <Component
      className={cn("lcd-card", className)}
      data-interactive={interactive || undefined}
      data-flat={flat || undefined}
      {...props}
    />
  )
}

export function CardBody({ className, ...props }: ComponentProps<"div">): ReactElement {
  return <div className={cn("lcd-card__body", className)} {...props} />
}

export interface TitleBarProps {
  title: ReactNode
  /** Shows a close box when set. */
  onClose?: () => void
  closeLabel?: string
}

/** Striped Mac-style title bar with an optional close box. */
export function TitleBar({ title, onClose, closeLabel = "Close" }: TitleBarProps): ReactElement {
  return (
    <div className="lcd-titlebar">
      {onClose ? (
        <button type="button" className="lcd-closebox" aria-label={closeLabel} onClick={onClose} />
      ) : (
        <span className="lcd-titlebar__spacer" />
      )}
      <span className="lcd-titlebar__title">{title}</span>
      <span className="lcd-titlebar__spacer" />
    </div>
  )
}

export interface WindowProps extends Omit<ComponentProps<"section">, "title">, TitleBarProps {
  flat?: boolean
  bodyClassName?: string
}

/** A card with a title bar: the classic Mac window. */
export function Window({ title, onClose, closeLabel, flat = false, className, bodyClassName, children, ...props }: WindowProps): ReactElement {
  return (
    <section
      aria-label={typeof title === "string" ? title : undefined}
      className={cn("lcd-card lcd-window", className)}
      data-flat={flat || undefined}
      {...props}
    >
      <TitleBar title={title} onClose={onClose} closeLabel={closeLabel} />
      <div className={cn("lcd-window__body", bodyClassName)}>{children}</div>
    </section>
  )
}
