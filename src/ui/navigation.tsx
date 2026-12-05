"use client"

import type { ComponentProps, KeyboardEvent, MouseEvent, ReactElement, ReactNode } from "react"
import { Slot } from "radix-ui"
import { cn } from "../lib/cn"
import { Button, ButtonGroup } from "./button"
import { PixelIcon } from "../icons/pixel-icon"
import type { MenubarLookProps } from "./menu"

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

/** auto = fold the links into a Menu button when the bar is narrow; never = always show them. */
export type NavBarCollapse = "auto" | "never"

export interface NavBarProps extends Omit<ComponentProps<"nav">, "children">, MenubarLookProps {
  /** Left: logo / site name (usually a NavBrand). */
  brand?: ReactNode
  /** Middle: NavLinks. Folded into the Menu button when the bar is narrow. */
  children?: ReactNode
  /** Right: actions (theme switch, account, a menu button). Stays in the bar. */
  end?: ReactNode
  /** Stick to the top while the page scrolls. Default true. */
  sticky?: boolean
  /**
   * Default "auto": under 32em of bar width (256 LCD px at the default text
   * size, about a 512 CSS px window at 2 px per LCD pixel) the links move
   * into a Menu button. Follows the bar's own width, not the window's.
   */
  collapse?: NavBarCollapse
  /** Text of the Menu button. Default "Menu". */
  menuLabel?: string
  label?: string
}

function closeMenu(details: HTMLDetailsElement): void {
  details.open = false
  details.querySelector("summary")?.focus()
}

/**
 * Site navigation in the menubar look. Same three slots on every page
 * (brand, links, end), so the bar never shifts between pages. When narrow,
 * the links move into a Menu button (native details: works without JS).
 */
export function NavBar({
  brand,
  children,
  end,
  sticky = true,
  collapse = "auto",
  menuLabel = "Menu",
  size = "md",
  variant = "line",
  label = "Main",
  className,
  ...props
}: NavBarProps): ReactElement {
  const hasMenu = collapse === "auto" && Boolean(children)
  // A picked link closes the menu (client-side routers do not reload the page).
  const closeOnLink = (event: MouseEvent<HTMLDetailsElement>): void => {
    if (event.target instanceof Element && event.target.closest("a")) event.currentTarget.open = false
  }
  const closeOnEscape = (event: KeyboardEvent<HTMLDetailsElement>): void => {
    if (event.key === "Escape" && event.currentTarget.open) closeMenu(event.currentTarget)
  }
  return (
    <nav aria-label={label} className={cn("lcd-navbar", className)} data-sticky={sticky || undefined} data-collapse={collapse} {...props}>
      <div className="lcd-menubar" data-size={size} data-variant={variant}>
        {brand}
        {children && <div className="lcd-menubar__links">{children}</div>}
        {end && <div className="lcd-menubar__end">{end}</div>}
        {hasMenu && (
          <details className="lcd-navbar__menu" onClick={closeOnLink} onKeyDown={closeOnEscape}>
            <summary className="lcd-menubar__trigger">
              {menuLabel} <PixelIcon name="menu" />
            </summary>
            <div className="lcd-navbar__panel">{children}</div>
          </details>
        )}
      </div>
    </nav>
  )
}

export interface NavBrandProps extends ComponentProps<"a"> {
  /** Render the child (a router link) instead of an `<a>`. */
  asChild?: boolean
}

export function NavBrand({ asChild = false, className, ...props }: NavBrandProps): ReactElement {
  const Component = asChild ? Slot.Root : "a"
  return <Component className={cn("lcd-menubar__brand", className)} {...props} />
}

export interface NavLinkProps extends ComponentProps<"a"> {
  /** The current page: drawn inverted, aria-current="page". */
  isCurrent?: boolean
  /** Render the child (a router link) instead of an `<a>`. */
  asChild?: boolean
}

export function NavLink({ isCurrent = false, asChild = false, className, ...props }: NavLinkProps): ReactElement {
  const Component = asChild ? Slot.Root : "a"
  return <Component className={cn("lcd-menubar__trigger", className)} aria-current={isCurrent ? "page" : undefined} {...props} />
}
