import type { ReactElement } from "react"
import { Collapse } from "@chocorot/lcdesign"

export default function CollapseExample(): ReactElement {
  return (
    <div>
      <Collapse title="What is this?" open>
        A UI kit that looks like an STN LCD.
      </Collapse>
      <Collapse title="Can I theme it?">Two colours per theme. Dark mode swaps them.</Collapse>
      <Collapse title="Does it work without JavaScript?">Yes, this one is a native details element.</Collapse>
    </div>
  )
}
