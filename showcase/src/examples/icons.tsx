import type { ReactElement } from "react"
import { PixelIcon, pixelIconNames } from "@chocorot/lcdesign"

export default function IconsExample(): ReactElement {
  return (
    <div className="demo-grid demo-grid-small">
      {pixelIconNames.map((name) => (
        <div key={name} className="demo-row">
          <PixelIcon name={name} />
          <span>{name}</span>
        </div>
      ))}
    </div>
  )
}
