import type { ReactElement } from "react"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger, toast } from "@chocorot/lcdesign"

export default function MenubarExample(): ReactElement {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem shortcut="^N" onSelect={() => toast("New world")}>
            New world
          </MenubarItem>
          <MenubarItem shortcut="^O">Open...</MenubarItem>
          <MenubarSeparator />
          <MenubarItem shortcut="^Q">Quit</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem shortcut="^Z">Undo</MenubarItem>
          <MenubarItem shortcut="^C">Copy</MenubarItem>
          <MenubarItem shortcut="^V">Paste</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Dot grid</MenubarItem>
          <MenubarItem>Swap colours</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
