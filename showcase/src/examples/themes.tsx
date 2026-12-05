import type { ReactElement } from "react"
import { Badge, Button, LCDScreen, lcdThemes } from "@chocorot/lcdesign"

// Every theme is two colours; dark mode swaps them. A custom theme is just
// colors={{ panel, ink }}.
export default function ThemesExample(): ReactElement {
  return (
    <div className="demo-grid demo-grid-small">
      {lcdThemes.flatMap((theme) =>
        (["light", "dark"] as const).map((mode) => (
          <LCDScreen key={`${theme.id}-${mode}`} width={64} height={28} scale={3} theme={theme.id} mode={mode}>
            <div className="demo-screen-pad demo-stack-tight">
              <span>
                {theme.label} <Badge>{mode}</Badge>
              </span>
            </div>
          </LCDScreen>
        )),
      )}
      <LCDScreen width={64} height={28} scale={3} colors={{ panel: "#f2d7ee", ink: "#5b1048" }}>
        <div className="demo-screen-pad">
          <Button size="sm">Custom</Button>
        </div>
      </LCDScreen>
    </div>
  )
}
