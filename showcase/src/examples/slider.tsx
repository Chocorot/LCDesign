import { useState } from "react"
import type { ReactElement } from "react"
import { Field, NumberStepper, Slider } from "@chocorot/lcdesign"

export default function SliderExample(): ReactElement {
  const [volume, setVolume] = useState<number>(60)
  return (
    <div className="demo-stack">
      <Field label={`Volume ${volume}`}>
        <Slider min={0} max={100} value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
      </Field>
      <Field label="Brightness (uncontrolled)">
        <Slider min={0} max={10} defaultValue={7} />
      </Field>
      <div className="demo-row">
        <span>Players</span>
        <NumberStepper label="Players" defaultValue={3} min={0} max={20} />
      </div>
    </div>
  )
}
