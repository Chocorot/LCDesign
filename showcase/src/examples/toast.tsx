import type { ReactElement } from "react"
import { Button, toast } from "@chocorot/lcdesign"

// <Toaster /> is mounted once in the app (see App.tsx); toast() works anywhere.
export default function ToastExample(): ReactElement {
  return (
    <div className="demo-row">
      <Button onClick={() => toast("Saved.")}>Show toast</Button>
      <Button onClick={() => toast("Stays until dismissed.", 0)}>Sticky toast</Button>
    </div>
  )
}
