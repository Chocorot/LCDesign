import type { ReactElement } from "react"
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  PixelIcon,
  toast,
} from "@chocorot/lcdesign"

export default function DropdownExample(): ReactElement {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>
          Actions <PixelIcon name="caret-down" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>mc-01</DropdownMenuLabel>
        <DropdownMenuItem shortcut="S" onSelect={() => toast("Starting mc-01")}>
          Start
        </DropdownMenuItem>
        <DropdownMenuItem shortcut="R" onSelect={() => toast("Restarting mc-01")}>
          Restart
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => toast("Stopped mc-01")}>Stop</DropdownMenuItem>
        <DropdownMenuItem disabled>Delete (locked)</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
