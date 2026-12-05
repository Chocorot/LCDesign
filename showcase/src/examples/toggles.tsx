import type { ReactElement } from "react"
import { Checkbox, Radio, RadioGroup, Switch } from "@chocorot/lcdesign"

export default function TogglesExample(): ReactElement {
  return (
    <div className="demo-stack">
      <div className="demo-row">
        <Checkbox label="Sound" defaultChecked />
        <Checkbox label="Music" />
        <Checkbox label="Some" indeterminate />
        <Checkbox label="Off" disabled />
      </div>
      <div className="demo-row">
        <Checkbox label="fill" mark="fill" defaultChecked />
        <Checkbox label="check" mark="check" defaultChecked />
        <Checkbox label="cross (Mac)" mark="cross" defaultChecked />
        <Checkbox label="check off" mark="check" disabled defaultChecked />
      </div>
      <RadioGroup legend="Difficulty">
        <Radio name="difficulty" label="Peaceful" />
        <Radio name="difficulty" label="Normal" defaultChecked />
        <Radio name="difficulty" label="Hard" />
      </RadioGroup>
      <div className="demo-row">
        <Switch label="Backlight" defaultChecked />
        <Switch label="Dot grid" />
      </div>
    </div>
  )
}
