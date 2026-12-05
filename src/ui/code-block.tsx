"use client"

import { useState } from "react"
import type { ComponentProps, ReactElement } from "react"
import { cn } from "../lib/cn"

export interface CodeBlockProps extends Omit<ComponentProps<"figure">, "children"> {
  code: string
  /** Shown in the header bar. */
  language?: string
  title?: string
  showLineNumbers?: boolean
  /** 1-based line numbers drawn inverted. */
  highlightLines?: readonly number[]
  /** Scroll after this many LCD pixels of height. */
  maxHeight?: number
  copyable?: boolean
  copyLabel?: string
  copiedLabel?: string
}

const COPIED_RESET_MS = 1500

/**
 * Multi-line code. Two colours leave no room for syntax colours, so emphasis
 * is by inverted lines only.
 */
export function CodeBlock({
  code,
  language,
  title,
  showLineNumbers = true,
  highlightLines = [],
  maxHeight,
  copyable = true,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  className,
  style,
  ...props
}: CodeBlockProps): ReactElement {
  const [isCopied, setIsCopied] = useState<boolean>(false)
  const lines = code.replace(/\n$/, "").split("\n")
  const caption = title ?? language
  const hasHeader = caption !== undefined || copyable

  const copy = async (): Promise<void> => {
    await navigator.clipboard.writeText(code)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), COPIED_RESET_MS)
  }

  const maxHeightStyle = maxHeight ? { "--lcd-code-max-height": `calc(var(--lcd-px) * ${maxHeight})` } : {}

  return (
    <figure className={cn("lcd-code", className)} style={{ margin: 0, ...maxHeightStyle, ...style }} {...props}>
      {hasHeader && (
        <figcaption className="lcd-code__header">
          <span>{caption}</span>
          {copyable && (
            <button type="button" className="lcd-code__copy" onClick={() => void copy()} aria-live="polite">
              {isCopied ? copiedLabel : copyLabel}
            </button>
          )}
        </figcaption>
      )}
      <pre className="lcd-code__pre" tabIndex={0}>
        <code>
          {lines.map((line, index) => (
            <span key={index} className="lcd-code__line" data-highlight={highlightLines.includes(index + 1) || undefined}>
              {showLineNumbers && <span className="lcd-code__num">{index + 1}</span>}
              <span className="lcd-code__text">{line || " "}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}

/** Inline code inside text. */
export function Code({ className, ...props }: ComponentProps<"code">): ReactElement {
  return <code className={cn("lcd-code-inline", className)} {...props} />
}
