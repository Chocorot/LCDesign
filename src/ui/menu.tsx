"use client"

import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react"
import type { ComponentProps, PointerEvent, ReactElement, ReactNode } from "react"
import { DropdownMenu as DropdownPrimitive, Menubar as MenubarPrimitive } from "radix-ui"
import { cn } from "../lib/cn"
import { useLCD } from "../lib/context"

/* Overlays portal into the nearest LCDScreen / LCDProvider, so they keep its
 * theme and pixel size instead of falling back to document.body. */

const MENU_OFFSET = 2

function itemChildren(children: ReactNode, shortcut: ReactNode): ReactNode {
  if (!shortcut) return children
  return (
    <>
      <span>{children}</span>
      <span className="lcd-menu__shortcut">{shortcut}</span>
    </>
  )
}

/* ---- Dropdown menu ---- */
export const DropdownMenu = DropdownPrimitive.Root
export const DropdownMenuTrigger = DropdownPrimitive.Trigger

export function DropdownMenuContent({ className, sideOffset = MENU_OFFSET, align = "start", ...props }: ComponentProps<typeof DropdownPrimitive.Content>): ReactElement {
  const { portalContainer } = useLCD()
  return (
    <DropdownPrimitive.Portal container={portalContainer}>
      <DropdownPrimitive.Content className={cn("lcd-menu", className)} sideOffset={sideOffset} align={align} {...props} />
    </DropdownPrimitive.Portal>
  )
}

export interface DropdownMenuItemProps extends ComponentProps<typeof DropdownPrimitive.Item> {
  shortcut?: ReactNode
}

export function DropdownMenuItem({ className, shortcut, children, ...props }: DropdownMenuItemProps): ReactElement {
  return (
    <DropdownPrimitive.Item className={cn("lcd-menu__item", className)} {...props}>
      {itemChildren(children, shortcut)}
    </DropdownPrimitive.Item>
  )
}

export function DropdownMenuLabel({ className, ...props }: ComponentProps<typeof DropdownPrimitive.Label>): ReactElement {
  return <DropdownPrimitive.Label className={cn("lcd-menu__label", className)} {...props} />
}

export function DropdownMenuSeparator({ className, ...props }: ComponentProps<typeof DropdownPrimitive.Separator>): ReactElement {
  return <DropdownPrimitive.Separator className={cn("lcd-menu__sep", className)} {...props} />
}

/* ---- Menubar ---- */
/** Item spacing: sm = 10 px tall items, md = 16 (a md Button), lg = 20. */
export type MenubarSize = "sm" | "md" | "lg"

/** line = rule under the bar, box = framed with a drop shadow, inverted = ink bar. */
export type MenubarVariant = "line" | "box" | "inverted"

/** Shared by Menubar and NavBar. */
export interface MenubarLookProps {
  /** Default "md". Finer control: --lcd-menubar-pad-y / -x (LCD pixels). */
  size?: MenubarSize
  /** Default "line". */
  variant?: MenubarVariant
}

/** click = Radix default (press to open, then hover moves between menus); hover = menus open on mouse hover. */
export type MenubarOpenOn = "click" | "hover"

export interface MenubarProps extends ComponentProps<typeof MenubarPrimitive.Root>, MenubarLookProps {
  /**
   * Default "click". With "hover", a trigger's own onClick runs on click (a
   * link to a section page, say) and closes the menu; without one, clicking
   * keeps the menu open. Touch and keyboard work as with "click".
   */
  openOn?: MenubarOpenOn
}

/** Grace time to cross from a trigger to its menu (or back) before it closes. */
const HOVER_CLOSE_DELAY_MS = 150

interface MenubarHover {
  open: (menu: string) => void
  close: () => void
  scheduleClose: () => void
  cancelClose: () => void
}

/** null = openOn "click". */
const MenubarHoverContext = createContext<MenubarHover | null>(null)
/** The enclosing MenubarMenu's value, so its trigger can open it. */
const MenubarMenuValueContext = createContext<string>("")

function isMouse(event: PointerEvent): boolean {
  return event.pointerType === "mouse"
}

export function Menubar({
  size = "md",
  variant = "line",
  openOn = "click",
  value,
  defaultValue,
  onValueChange,
  className,
  ...props
}: MenubarProps): ReactElement {
  const [ownValue, setOwnValue] = useState<string>(defaultValue ?? "")
  const closeTimer = useRef<number | undefined>(undefined)
  const isControlled = value !== undefined
  const setValue = useCallback(
    (next: string): void => {
      if (!isControlled) setOwnValue(next)
      onValueChange?.(next)
    },
    [isControlled, onValueChange],
  )
  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  const hover = useMemo<MenubarHover | null>(() => {
    if (openOn !== "hover") return null
    const cancelClose = (): void => window.clearTimeout(closeTimer.current)
    return {
      open: (menu) => {
        cancelClose()
        setValue(menu)
      },
      close: () => {
        cancelClose()
        setValue("")
      },
      scheduleClose: () => {
        cancelClose()
        closeTimer.current = window.setTimeout(() => setValue(""), HOVER_CLOSE_DELAY_MS)
      },
      cancelClose,
    }
  }, [openOn, setValue])

  // Hover mode owns the open menu (unless the caller controls it); click mode passes everything through.
  const valueProps = hover
    ? { value: isControlled ? value : ownValue, onValueChange: setValue }
    : { value, defaultValue, onValueChange }

  return (
    <MenubarHoverContext.Provider value={hover}>
      <MenubarPrimitive.Root
        className={cn("lcd-menubar", className)}
        data-size={size}
        data-variant={variant}
        data-open-on={openOn}
        {...valueProps}
        {...props}
      />
    </MenubarHoverContext.Provider>
  )
}

/** A menu in the bar. Gets a value of its own if none is given (hover mode needs one). */
export function MenubarMenu({ value, ...props }: ComponentProps<typeof MenubarPrimitive.Menu>): ReactElement {
  const generatedValue = useId()
  const menuValue = value ?? generatedValue
  return (
    <MenubarMenuValueContext.Provider value={menuValue}>
      <MenubarPrimitive.Menu value={menuValue} {...props} />
    </MenubarMenuValueContext.Provider>
  )
}

export function MenubarTrigger({
  className,
  onPointerEnter,
  onPointerLeave,
  onPointerDown,
  onClick,
  ...props
}: ComponentProps<typeof MenubarPrimitive.Trigger>): ReactElement {
  const hover = useContext(MenubarHoverContext)
  const menuValue = useContext(MenubarMenuValueContext)
  if (!hover) {
    return (
      <MenubarPrimitive.Trigger
        className={cn("lcd-menubar__trigger", className)}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onPointerDown={onPointerDown}
        onClick={onClick}
        {...props}
      />
    )
  }
  return (
    <MenubarPrimitive.Trigger
      className={cn("lcd-menubar__trigger", className)}
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        if (isMouse(event)) hover.open(menuValue)
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        if (isMouse(event)) hover.scheduleClose()
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        // Hover already opened it: stop Radix toggling it on press.
        if (isMouse(event)) event.preventDefault()
      }}
      onClick={(event) => {
        if (!onClick) return
        onClick(event)
        hover.close()
      }}
      {...props}
    />
  )
}

export function MenubarContent({
  className,
  sideOffset = 0,
  align = "start",
  onPointerEnter,
  onPointerLeave,
  onPointerDownOutside,
  ...props
}: ComponentProps<typeof MenubarPrimitive.Content>): ReactElement {
  const { portalContainer } = useLCD()
  const hover = useContext(MenubarHoverContext)
  return (
    <MenubarPrimitive.Portal container={portalContainer}>
      <MenubarPrimitive.Content
        className={cn("lcd-menu", className)}
        sideOffset={sideOffset}
        align={align}
        onPointerEnter={(event) => {
          onPointerEnter?.(event)
          if (hover && isMouse(event)) hover.cancelClose()
        }}
        onPointerLeave={(event) => {
          onPointerLeave?.(event)
          if (hover && isMouse(event)) hover.scheduleClose()
        }}
        onPointerDownOutside={(event) => {
          onPointerDownOutside?.(event)
          // Hover mode: pressing a trigger is not "outside" (its onClick decides).
          const target = event.target instanceof Element ? event.target : null
          if (hover && target?.closest(".lcd-menubar__trigger")) event.preventDefault()
        }}
        {...props}
      />
    </MenubarPrimitive.Portal>
  )
}

export interface MenubarItemProps extends ComponentProps<typeof MenubarPrimitive.Item> {
  shortcut?: ReactNode
}

export function MenubarItem({ className, shortcut, children, ...props }: MenubarItemProps): ReactElement {
  return (
    <MenubarPrimitive.Item className={cn("lcd-menu__item", className)} {...props}>
      {itemChildren(children, shortcut)}
    </MenubarPrimitive.Item>
  )
}

export function MenubarSeparator({ className, ...props }: ComponentProps<typeof MenubarPrimitive.Separator>): ReactElement {
  return <MenubarPrimitive.Separator className={cn("lcd-menu__sep", className)} {...props} />
}
