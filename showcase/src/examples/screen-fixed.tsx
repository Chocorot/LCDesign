import type { ReactElement } from "react"
import { Button, Checkbox, LcdScreen, List, ListItem, Slider, Window } from "@chocorot/lcdesign"

// A 160x144 handheld screen. scale="fit-width" picks the largest whole
// scale that fits the parent's width, with CSS only.
export default function FixedScreenExample(): ReactElement {
  return (
    <div className="demo-handheld">
      <LcdScreen width={160} height={144} scale="fit-width" label="Handheld screen">
        <div className="demo-screen-pad">
          <Window title="Settings">
            <List aria-label="Menu">
              <ListItem isCurrent>Display</ListItem>
              <ListItem>Sound</ListItem>
            </List>
            <Checkbox label="Dot grid" defaultChecked />
            <Slider aria-label="Contrast" defaultValue={7} max={10} />
            <div className="demo-row demo-end">
              <Button isDefault>Save</Button>
            </div>
          </Window>
        </div>
      </LcdScreen>
    </div>
  )
}
