"use client"

import { useState } from "react"
import type { ReactElement } from "react"
import { Button, ButtonGroup } from "./button"
import { PixelIcon } from "../icons/pixel-icon"

export interface NumberStepperProps {
  /** Controlled value. */
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  /** Zero-pad the shown value to this many digits (LCD counter look). */
  digits?: number
  label: string
  className?: string
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function NumberStepper({
  value,
  defaultValue = 0,
  onValueChange,
  min = Number.MIN_SAFE_INTEGER,
  max = Number.MAX_SAFE_INTEGER,
  step = 1,
  digits = 2,
  label,
  className,
}: NumberStepperProps): ReactElement {
  const [internalValue, setInternalValue] = useState<number>(defaultValue)
  const currentValue = value ?? internalValue

  const change = (delta: number): void => {
    const next = clamp(currentValue + delta, min, max)
    if (value === undefined) setInternalValue(next)
    onValueChange?.(next)
  }

  return (
    <ButtonGroup label={label} className={className}>
      <Button square aria-label={`Decrease ${label}`} disabled={currentValue <= min} onClick={() => change(-step)}>
        <PixelIcon name="minus" />
      </Button>
      <output className="lcd-stepper__value" aria-live="polite">
        {String(currentValue).padStart(digits, "0")}
      </output>
      <Button square aria-label={`Increase ${label}`} disabled={currentValue >= max} onClick={() => change(step)}>
        <PixelIcon name="plus" />
      </Button>
    </ButtonGroup>
  )
}
