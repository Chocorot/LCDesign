"use client"

import type { ComponentProps, ReactElement, ReactNode } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { cn } from "../lib/cn"
import { useLCD } from "../lib/context"

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogClose = DialogPrimitive.Close

export interface DialogContentProps extends Omit<ComponentProps<typeof DialogPrimitive.Content>, "title"> {
  title: ReactNode
  /** Screen-reader description. Shown as the first line of the body when set. */
  description?: ReactNode
  closeLabel?: string
}

/**
 * A modal Mac window over a dithered scrim. Inside a fixed or fill
 * LCDScreen it stays inside the panel; elsewhere it covers the viewport.
 */
export function DialogContent({ title, description, closeLabel = "Close", className, children, ...props }: DialogContentProps): ReactElement {
  const { portalContainer } = useLCD()
  return (
    <DialogPrimitive.Portal container={portalContainer}>
      <DialogPrimitive.Overlay className="lcd-dialog-overlay">
        <DialogPrimitive.Content
          className={cn("lcd-card lcd-window lcd-dialog", className)}
          {...(description ? {} : { "aria-describedby": undefined })}
          {...props}
        >
          <div className="lcd-titlebar">
            <DialogPrimitive.Close className="lcd-closebox" aria-label={closeLabel} />
            <DialogPrimitive.Title className="lcd-titlebar__title">{title}</DialogPrimitive.Title>
            <span className="lcd-titlebar__spacer" />
          </div>
          <div className="lcd-window__body">
            {description && <DialogPrimitive.Description className="lcd-text">{description}</DialogPrimitive.Description>}
            {children}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Overlay>
    </DialogPrimitive.Portal>
  )
}

/** Right-aligned row of dialog buttons. */
export function DialogActions({ className, ...props }: ComponentProps<"div">): ReactElement {
  return <div className={cn("lcd-dialog__actions", className)} {...props} />
}
