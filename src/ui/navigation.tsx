import type { ComponentProps, ReactElement, ReactNode } from "react"
import { cn } from "../lib/cn"
import { Button, ButtonGroup } from "./button"
import { PixelIcon } from "../icons/pixel-icon"

export interface BreadcrumbItem {
  label: ReactNode
  href?: string
}

export interface BreadcrumbProps extends Omit<ComponentProps<"nav">, "children"> {
  items: readonly BreadcrumbItem[]
  label?: string
}

/** The last item is the current page. */
export function Breadcrumb({ items, label = "Breadcrumb", className, ...props }: BreadcrumbProps): ReactElement {
  return (
    <nav aria-label={label} className={className} {...props}>
      <ol className="lcd-breadcrumb">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1
          return (
            <li key={index} style={{ display: "contents" }}>
              {index > 0 && <PixelIcon name="caret-right" />}
              {isCurrent || !item.href ? (
                <span aria-current={isCurrent ? "page" : undefined}>{item.label}</span>
              ) : (
                <a href={item.href}>{item.label}</a>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export interface PaginationProps {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  /** Page buttons shown around the current one. Default 1. */
  siblings?: number
  label?: string
  className?: string
}

function visiblePages(page: number, pageCount: number, siblings: number): number[] {
  const first = Math.max(1, Math.min(page - siblings, pageCount - siblings * 2))
  const last = Math.min(pageCount, first + siblings * 2)
  return Array.from({ length: last - first + 1 }, (_, index) => first + index)
}

export function Pagination({ page, pageCount, onPageChange, siblings = 1, label = "Pagination", className }: PaginationProps): ReactElement {
  return (
    <nav aria-label={label} className={className}>
      <ButtonGroup>
        <Button square aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          <PixelIcon name="arrow-left" />
        </Button>
        {visiblePages(page, pageCount, siblings).map((pageNumber) => (
          <Button
            key={pageNumber}
            square
            aria-current={pageNumber === page ? "page" : undefined}
            aria-pressed={pageNumber === page}
            onClick={() => onPageChange(pageNumber)}
          >
            {pageNumber}
          </Button>
        ))}
        <Button square aria-label="Next page" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)}>
          <PixelIcon name="arrow-right" />
        </Button>
      </ButtonGroup>
    </nav>
  )
}

/** A vertical list of choices; the current one is inverted with a ">" cursor. */
export function List({ className, ...props }: ComponentProps<"ul">): ReactElement {
  return <ul className={cn("lcd-list", className)} {...props} />
}

export interface ListItemProps extends ComponentProps<"button"> {
  isCurrent?: boolean
}

export function ListItem({ isCurrent = false, className, ...props }: ListItemProps): ReactElement {
  return (
    <li>
      <button type="button" className={cn("lcd-list__item", className)} aria-current={isCurrent || undefined} {...props} />
    </li>
  )
}
