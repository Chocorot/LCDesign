import type { ComponentProps, ReactElement } from "react"
import { Slot } from "radix-ui"
import { cn } from "../lib/cn"

export type ButtonVariant = "default" | "primary" | "ghost"
export type ButtonSize = "sm" | "md" | "lg"

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant
  size?: ButtonSize
  /** The default action of a group: drawn with a second ring (classic Mac OK). */
  isDefault?: boolean
  /** Render the child element (e.g. a link) with button styling. */
  asChild?: boolean
  /** Square corners instead of the one-pixel rounded corners. */
  square?: boolean
}

export function Button({
  variant = "default",
  size = "md",
  isDefault = false,
  asChild = false,
  square = false,
  className,
  type,
  ...props
}: ButtonProps): ReactElement {
  const Component = asChild ? Slot.Root : "button"
  // clip-path would cut the default ring off, so the default button stays square.
  const hasCorners = !square && !isDefault
  return (
    <Component
      type={asChild ? undefined : (type ?? "button")}
      className={cn("lcd-btn", hasCorners && "lcd-corners", className)}
      data-variant={variant}
      data-size={size}
      data-default={isDefault || undefined}
      {...props}
    />
  )
}

export interface IconButtonProps extends Omit<ButtonProps, "aria-label"> {
  /** Required: an icon-only button has no visible text. */
  label: string
}

export function IconButton({ label, ...props }: IconButtonProps): ReactElement {
  return <Button aria-label={label} title={label} data-icon="true" {...props} />
}

export interface ButtonGroupProps extends ComponentProps<"div"> {
  label?: string
}

/** Buttons joined edge to edge (segmented control, pagination, stepper). */
export function ButtonGroup({ label, className, ...props }: ButtonGroupProps): ReactElement {
  return <div role="group" aria-label={label} className={cn("lcd-btn-group", className)} {...props} />
}
