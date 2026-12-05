"use client"

import type { ComponentProps, ReactElement, ReactNode } from "react"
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

export interface MenubarProps extends ComponentProps<typeof MenubarPrimitive.Root>, MenubarLookProps {}

export function Menubar({ size = "md", variant = "line", className, ...props }: MenubarProps): ReactElement {
  return <MenubarPrimitive.Root className={cn("lcd-menubar", className)} data-size={size} data-variant={variant} {...props} />
}

export const MenubarMenu = MenubarPrimitive.Menu

export function MenubarTrigger({ className, ...props }: ComponentProps<typeof MenubarPrimitive.Trigger>): ReactElement {
  return <MenubarPrimitive.Trigger className={cn("lcd-menubar__trigger", className)} {...props} />
}

export function MenubarContent({ className, sideOffset = 0, align = "start", ...props }: ComponentProps<typeof MenubarPrimitive.Content>): ReactElement {
  const { portalContainer } = useLCD()
  return (
    <MenubarPrimitive.Portal container={portalContainer}>
      <MenubarPrimitive.Content className={cn("lcd-menu", className)} sideOffset={sideOffset} align={align} {...props} />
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
