"use client"

import { useSyncExternalStore } from "react"
import type { ReactElement, ReactNode } from "react"

export type ToastPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"

const toastPositions: readonly ToastPosition[] = ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"]

export interface ToastOptions {
  /** ms before it closes. 0 = stays until dismissed. Default 4000. */
  duration?: number
  /** Override the Toaster's position for this toast. */
  position?: ToastPosition
}

interface ToastItem {
  id: number
  message: ReactNode
  position?: ToastPosition
}

/* A tiny module store: toast() can be called from anywhere, every mounted
 * Toaster shows the same list. Mount one Toaster per app (or per screen). */
let toastItems: readonly ToastItem[] = []
let nextToastId = 1
const listeners = new Set<() => void>()
const emptyToasts: readonly ToastItem[] = []

function emit(): void {
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function dismissToast(id: number): void {
  toastItems = toastItems.filter((item) => item.id !== id)
  emit()
}

/** Show a short message. Returns its id. */
export function toast(message: ReactNode, { duration = 4000, position }: ToastOptions = {}): number {
  const id = nextToastId++
  toastItems = [...toastItems, { id, message, position }]
  emit()
  if (duration > 0) setTimeout(() => dismissToast(id), duration)
  return id
}

export interface ToasterProps {
  /** Where toasts appear unless a toast sets its own. Default "bottom-right". */
  position?: ToastPosition
  label?: string
  closeLabel?: string
}

/**
 * Toast stacks at the edges. Newest is nearest the edge. Inside a fixed or
 * fill LCDScreen they stay in the panel. One live region for all positions.
 */
export function Toaster({ position = "bottom-right", label = "Notifications", closeLabel = "Dismiss" }: ToasterProps): ReactElement {
  const items = useSyncExternalStore(subscribe, () => toastItems, () => emptyToasts)
  return (
    <div className="lcd-toaster" role="region" aria-label={label} aria-live="polite">
      {toastPositions.map((stackPosition) => {
        const stack = items.filter((item) => (item.position ?? position) === stackPosition)
        if (stack.length === 0) return null
        return (
          <div key={stackPosition} className="lcd-toaster__stack" data-position={stackPosition}>
            {stack.map((item) => (
              <div key={item.id} className="lcd-card lcd-toast">
                <span>{item.message}</span>
                <button type="button" className="lcd-closebox" aria-label={closeLabel} onClick={() => dismissToast(item.id)}>
                  <span className="lcd-sr-only">{closeLabel}</span>
                </button>
              </div>
            ))}
          </div>
        )
      })}
    </div>
  )
}

