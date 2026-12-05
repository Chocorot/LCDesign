import type { ReactElement } from "react"
import { CodeBlock, Text } from "@chocorot/lcdesign"

const setup = `import { LCDProvider, LCDScreen, Button } from "@chocorot/lcdesign"
import "@chocorot/lcdesign/lcd.css"

export function App() {
  return (
    <LCDProvider theme="green" mode="system">
      <LCDScreen size="flow" pixelSize={3}>
        <Button isDefault>Start</Button>
      </LCDScreen>
    </LCDProvider>
  )
}`

export default function InstallExample(): ReactElement {
  return (
    <div className="demo-stack">
      <Text>1. Point the @chocorot scope at GitHub Packages, then install.</Text>
      <CodeBlock code={"@chocorot:registry=https://npm.pkg.github.com"} title=".npmrc" showLineNumbers={false} />
      <CodeBlock code="npm i @chocorot/lcdesign radix-ui" title="terminal" showLineNumbers={false} />
      <Text>2. Import the CSS once and wrap the app.</Text>
      <CodeBlock code={setup} title="app.tsx" highlightLines={[6, 7, 8, 9, 10]} />
      <Text>Next.js: add transpilePackages: ["@chocorot/lcdesign"] to next.config.ts.</Text>
    </div>
  )
}
