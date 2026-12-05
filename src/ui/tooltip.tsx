"use client"

import type { ReactElement, ReactNode } from "react"
import { Tooltip as TooltipPrimitive } from "radix-ui"
import { useLCD } from "../lib/context"

export interface TooltipProps {
  content: ReactNode
  /** One focusable element (a button, link or a span with tabIndex). */
  children: ReactElement
  side?: "top" | "right" | "bottom" | "left"
}

/** Inverted pixel label on hover or focus. Needs LCDProvider (it adds the Radix provider). */
export function Tooltip({ content, children, side = "top" }: TooltipProps): ReactElement {
  const { portalContainer } = useLCD()
  return (
    <TooltipPrimitive.Root>
      <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal container={portalContainer}>
        <TooltipPrimitive.Content className="lcd-tooltip" side={side} sideOffset={4}>
          {content}
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  )
}
