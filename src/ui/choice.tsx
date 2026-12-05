import { useEffect, useRef } from "react"
import type { ComponentProps, ReactElement, ReactNode } from "react"
import { cn } from "../lib/cn"

interface ChoiceProps extends Omit<ComponentProps<"input">, "type"> {
  label?: ReactNode
}

function ChoiceLabel({ label, className, children }: { label?: ReactNode; className?: string; children: ReactNode }): ReactElement {
  return (
    <label className={cn("lcd-choice", className)}>
      {children}
      {label !== undefined && <span>{label}</span>}
    </label>
  )
}

export interface CheckboxProps extends ChoiceProps {
  indeterminate?: boolean
}

export function Checkbox({ label, className, indeterminate = false, ...props }: CheckboxProps): ReactElement {
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate
  }, [indeterminate])
  return (
    <ChoiceLabel label={label} className={className}>
      <input ref={inputRef} type="checkbox" className="lcd-check" {...props} />
    </ChoiceLabel>
  )
}

export function Radio({ label, className, ...props }: ChoiceProps): ReactElement {
  return (
    <ChoiceLabel label={label} className={className}>
      <input type="radio" className="lcd-radio" {...props} />
    </ChoiceLabel>
  )
}

export interface RadioGroupProps extends ComponentProps<"fieldset"> {
  legend: ReactNode
}

export function RadioGroup({ legend, className, children, style, ...props }: RadioGroupProps): ReactElement {
  return (
    <fieldset
      className={className}
      style={{ border: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: "calc(var(--lcd-px) * 6)", ...style }}
      {...props}
    >
      <legend style={{ padding: 0, marginBottom: "calc(var(--lcd-px) * 2)" }}>{legend}</legend>
      {children}
    </fieldset>
  )
}

export function Switch({ label, className, ...props }: ChoiceProps): ReactElement {
  return (
    <ChoiceLabel label={label} className={className}>
      <input type="checkbox" role="switch" className="lcd-switch" {...props} />
    </ChoiceLabel>
  )
}
