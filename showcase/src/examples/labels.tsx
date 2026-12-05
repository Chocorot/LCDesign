import type { ReactElement } from "react"
import { Badge, Kbd, Tag } from "@chocorot/lcdesign"

export default function LabelsExample(): ReactElement {
  return (
    <div className="demo-stack">
      <div className="demo-row">
        <Badge>NEW</Badge>
        <Badge>12</Badge>
        <Tag>beta</Tag>
        <Tag>v0.1</Tag>
      </div>
      <div className="demo-row">
        Press <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd> to search
      </div>
    </div>
  )
}
