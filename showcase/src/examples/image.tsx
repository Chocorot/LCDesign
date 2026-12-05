import { useState } from "react"
import type { ReactElement } from "react"
import { Button, ButtonGroup, Field, LCDImage, Slider } from "@chocorot/lcdesign"
import type { LCDDither } from "@chocorot/lcdesign"
import landscapeUrl from "./assets/landscape.svg"

const dithers: readonly LCDDither[] = ["atkinson", "bayer", "none"]

export default function ImageExample(): ReactElement {
  const [dither, setDither] = useState<LCDDither>("atkinson")
  const [threshold, setThreshold] = useState<number>(50)
  return (
    <div className="demo-stack">
      <div className="demo-row">
        <figure className="demo-figure">
          <LCDImage src={landscapeUrl} alt="Sunset over a lake" width={96} height={64} mode="direct" />
          <figcaption>direct</figcaption>
        </figure>
        <figure className="demo-figure">
          <LCDImage src={landscapeUrl} alt="Sunset over a lake" width={96} height={64} mode="color" />
          <figcaption>color</figcaption>
        </figure>
        <figure className="demo-figure">
          <LCDImage src={landscapeUrl} alt="Sunset over a lake" width={96} height={64} mode="mono" dither={dither} threshold={threshold / 100} />
          <figcaption>mono</figcaption>
        </figure>
      </div>
      <ButtonGroup label="Dither">
        {dithers.map((method) => (
          <Button key={method} square size="sm" aria-pressed={method === dither} onClick={() => setDither(method)}>
            {method}
          </Button>
        ))}
      </ButtonGroup>
      <Field label={`Threshold ${threshold}%`}>
        <Slider min={10} max={90} value={threshold} onChange={(event) => setThreshold(Number(event.target.value))} />
      </Field>
      <LCDImage src={landscapeUrl} alt="" width="fill" aspectRatio={3} mode="mono" dither={dither} threshold={threshold / 100} />
    </div>
  )
}
