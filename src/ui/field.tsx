import type { ComponentProps, ReactElement, ReactNode } from "react"
import { cn } from "../lib/cn"

export interface FieldProps extends Omit<ComponentProps<"label">, "children"> {
  label: ReactNode
  hint?: ReactNode
  error?: ReactNode
  children: ReactNode
}

/** A label wrapping its control, with optional hint and error text. */
export function Field({ label, hint, error, children, className, ...props }: FieldProps): ReactElement {
  return (
    <label className={cn("lcd-field", className)} {...props}>
      <span>{label}</span>
      {children}
      {hint && <span className="lcd-field__hint">{hint}</span>}
      {error && <span className="lcd-field__error" role="alert">{error}</span>}
    </label>
  )
}
