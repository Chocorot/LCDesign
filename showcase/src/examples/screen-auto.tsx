import type { ReactElement } from "react"
import { Badge, Card, CardBody, LCDScreen, useLCDResolution } from "@chocorot/lcdesign"

function ResolutionReadout(): ReactElement {
  const resolution = useLCDResolution()
  if (!resolution) return <Badge>measuring</Badge>
  return (
    <Badge>
      {resolution.cols}x{resolution.rows} @ {resolution.pixelSize}px
    </Badge>
  )
}

// size="fill": the pixel size is fixed, the resolution is whatever fits.
// Drag the corner of the box to resize it.
export default function AutoScreenExample(): ReactElement {
  return (
    <div className="demo-resizable">
      <LCDScreen size="fill" pixelSize={3} label="Auto screen">
        <div className="demo-screen-pad demo-stack">
          <div className="demo-spread">
            Auto screen <ResolutionReadout />
          </div>
          <div className="demo-grid">
            <Card>
              <CardBody>mc-01</CardBody>
            </Card>
            <Card>
              <CardBody>mc-02</CardBody>
            </Card>
            <Card>
              <CardBody>proxy</CardBody>
            </Card>
          </div>
        </div>
      </LCDScreen>
    </div>
  )
}
