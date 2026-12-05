import type { ReactElement } from "react"
import { Badge, Button, Card, CardBody, Tag, Window } from "@chocorot/lcdesign"

export default function CardsExample(): ReactElement {
  return (
    <div className="demo-stack">
      <div className="demo-grid">
        <Card interactive asChild>
          <a href="#/docs/cards">
            <CardBody>
              <div className="demo-spread">
                mc-01 <Badge>ON</Badge>
              </div>
              <span className="lcd-muted">12/20 · 38ms</span>
            </CardBody>
          </a>
        </Card>
        <Card interactive asChild>
          <a href="#/docs/cards">
            <CardBody>
              <div className="demo-spread">
                mc-02 <Tag>OFF</Tag>
              </div>
              <span className="lcd-muted">0/10 · --</span>
            </CardBody>
          </a>
        </Card>
        <Card flat>
          <CardBody>A flat card has no shadow.</CardBody>
        </Card>
      </div>
      <Window title="Settings" onClose={() => undefined}>
        <span>A window is a card with a title bar.</span>
        <div className="demo-row demo-end">
          <Button>Back</Button>
          <Button isDefault>Save</Button>
        </div>
      </Window>
    </div>
  )
}
