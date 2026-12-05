import { useState } from "react"
import type { CSSProperties, ReactElement } from "react"
import { Field, NumberStepper, Slider } from "@chocorot/lcdesign"
import type { SliderThumb } from "@chocorot/lcdesign"

const thumbs: readonly SliderThumb[] = ["fader", "block", "bar", "round"]

export default function SliderExample(): ReactElement {
  const [volume, setVolume] = useState<number>(60)
  return (
    <div className="demo-stack">
      <Field label={`variant="fader" ${volume}`}>
        <Slider min={0} max={100} value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
      </Field>
      <Field label={'variant="fill"'}>
        <Slider variant="fill" min={0} max={10} defaultValue={7} />
      </Field>
      <Field label={'variant="segments"'}>
        <Slider variant="segments" min={0} max={16} defaultValue={10} />
      </Field>
      <div className="demo-grid demo-grid-small">
        {thumbs.map((thumb) => (
          <Field key={thumb} label={`thumb="${thumb}"`}>
            <Slider variant="fill" thumb={thumb} defaultValue={40} />
          </Field>
        ))}
        <Field label="--lcd-slider-thumb-w / -h">
          <Slider thumb="block" defaultValue={60} style={{ "--lcd-slider-thumb-w": 5, "--lcd-slider-thumb-h": 5 } as CSSProperties} />
        </Field>
      </div>
      <div className="demo-row">
        <span>Players</span>
        <NumberStepper label="Players" defaultValue={3} min={0} max={20} />
      </div>
    </div>
  )
}
