import { useSyncExternalStore } from "react"
import type { ReactElement, ReactNode } from "react"

interface ToastItem {
  id: number
  message: ReactNode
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

/** Show a short message. Returns its id. durationMs 0 = stays until dismissed. */
export function toast(message: ReactNode, durationMs = 4000): number {
  const id = nextToastId++
  toastItems = [...toastItems, { id, message }]
  emit()
  if (durationMs > 0) setTimeout(() => dismissToast(id), durationMs)
  return id
}

export interface ToasterProps {
  label?: string
  closeLabel?: string
}

/** Bottom-right stack. Inside a fixed or fill LCDScreen it stays in the panel. */
export function Toaster({ label = "Notifications", closeLabel = "Dismiss" }: ToasterProps): ReactElement {
  const items = useSyncExternalStore(subscribe, () => toastItems, () => emptyToasts)
  return (
    <div className="lcd-toaster" role="region" aria-label={label} aria-live="polite">
      {items.map((item) => (
        <div key={item.id} className="lcd-card lcd-toast">
          <span>{item.message}</span>
          <button type="button" className="lcd-closebox" aria-label={closeLabel} onClick={() => dismissToast(item.id)}>
            <span className="lcd-sr-only">{closeLabel}</span>
          </button>
        </div>
      ))}
    </div>
  )
}

