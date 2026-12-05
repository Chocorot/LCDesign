import type { ReactElement } from "react"
import { Field, Input, Select, Textarea } from "@chocorot/lcdesign"

export default function InputsExample(): ReactElement {
  return (
    <div className="demo-stack">
      <Field label="Name" hint="Shown to other players.">
        <Input placeholder="type here_" />
      </Field>
      <Field label="Server">
        <Select defaultValue="survival">
          <option value="survival">mc-01 · survival</option>
          <option value="creative">mc-02 · creative</option>
        </Select>
      </Field>
      <Field label="Message">
        <Textarea rows={3} placeholder="say hi_" />
      </Field>
      <Field label="Email" error="Not a valid address.">
        <Input type="email" defaultValue="steve@" aria-invalid />
      </Field>
      <Field label="Locked">
        <Input disabled defaultValue="read only" />
      </Field>
    </div>
  )
}
