import type { ReactElement } from "react"
import { Button, ButtonGroup, IconButton, PixelIcon } from "@chocorot/lcdesign"

export default function ButtonsExample(): ReactElement {
  return (
    <div className="demo-stack">
      <div className="demo-row">
        <Button isDefault>OK</Button>
        <Button>Cancel</Button>
        <Button variant="primary">Primary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button disabled>Disabled</Button>
      </div>
      <div className="demo-row">
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
        <Button>
          <PixelIcon name="heart" /> With icon
        </Button>
        <IconButton label="Settings">
          <PixelIcon name="gear" />
        </IconButton>
      </div>
      <ButtonGroup label="Range">
        <Button square aria-pressed>
          Day
        </Button>
        <Button square>Week</Button>
        <Button square>Month</Button>
      </ButtonGroup>
      <Button asChild>
        <a href="#/docs/buttons">A link styled as a button</a>
      </Button>
    </div>
  )
}
