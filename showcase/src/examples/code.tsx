import type { ReactElement } from "react"
import { CodeBlock } from "@chocorot/lcdesign"

const snippet = `import { LCDProvider, LCDScreen, Button } from "@chocorot/lcdesign"
import "@chocorot/lcdesign/lcd.css"

export function App() {
  return (
    <LCDProvider theme="green" mode="system">
      <LCDScreen width={160} height={144} scale="fit-width">
        <Button isDefault>Start</Button>
      </LCDScreen>
    </LCDProvider>
  )
}`

export default function CodeExample(): ReactElement {
  return (
    <div className="demo-stack">
      <CodeBlock code={snippet} language="tsx" highlightLines={[7, 8, 9]} />
      <CodeBlock code="npm i @chocorot/lcdesign" title="terminal" showLineNumbers={false} />
    </div>
  )
}
