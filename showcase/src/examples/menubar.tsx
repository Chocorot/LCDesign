import type { ReactElement } from "react"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger, toast } from "@chocorot/lcdesign"
import type { MenubarLookProps, MenubarOpenOn } from "@chocorot/lcdesign"

interface DemoMenubarProps extends MenubarLookProps {
  openOn?: MenubarOpenOn
  /** Clicking "File" itself (hover mode: the menu opened on hover). */
  onFileClick?: () => void
}

function DemoMenubar({ onFileClick, ...props }: DemoMenubarProps): ReactElement {
  return (
    <Menubar {...props}>
      <MenubarMenu>
        <MenubarTrigger onClick={onFileClick}>File</MenubarTrigger>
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

const looks: readonly { caption: string; props: DemoMenubarProps }[] = [
  { caption: 'openOn="hover" (click File to run its action)', props: { openOn: "hover", onFileClick: () => toast("File page") } },
  { caption: 'size="sm"', props: { size: "sm" } },
  { caption: 'size="lg"', props: { size: "lg" } },
  { caption: 'variant="box"', props: { variant: "box" } },
  { caption: 'variant="inverted"', props: { variant: "inverted" } },
]

export default function MenubarExample(): ReactElement {
  return (
    <div className="demo-stack">
      <DemoMenubar />
      {looks.map((look) => (
        <figure key={look.caption} className="demo-figure">
          <DemoMenubar {...look.props} />
          <figcaption>{look.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}
