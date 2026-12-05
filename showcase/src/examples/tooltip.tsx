import type { ReactElement } from "react"
import { Button, IconButton, PixelIcon, Tooltip } from "@chocorot/lcdesign"

export default function TooltipExample(): ReactElement {
  return (
    <div className="demo-row">
      <Tooltip content="Ping in milliseconds">
        <Button>38ms</Button>
      </Tooltip>
      <Tooltip content="Search" side="bottom">
        <IconButton label="Search">
          <PixelIcon name="search" />
        </IconButton>
      </Tooltip>
    </div>
  )
}
