import type { ReactElement } from "react"
import { Avatar, Code, Heading, Separator, Text } from "@chocorot/lcdesign"

export default function TypographyExample(): ReactElement {
  return (
    <div className="demo-stack">
      <Heading level={1}>Heading 1</Heading>
      <Heading level={2}>Heading 2</Heading>
      <Heading level={3}>Heading 3</Heading>
      <Text>
        Body text in Monocraft, 8 LCD pixels on a 10 pixel line. Inline <Code>code</Code> too.
      </Text>
      <Separator />
      <Separator variant="dotted" />
      <Separator variant="dither" />
      <div className="demo-row">
        <Avatar alt="Chocorot" initials="CR" />
        <Avatar alt="Steve" size={24} />
        <span>
          Chocorot
          <br />
          <span className="lcd-muted">admin</span>
        </span>
      </div>
    </div>
  )
}
