import type { ReactElement } from "react"
import { Button, toast } from "@chocorot/lcdesign"
import type { ToastPosition } from "@chocorot/lcdesign"

const positions: readonly ToastPosition[] = ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"]

// <Toaster /> is mounted once in the app (see App.tsx); toast() works anywhere.
// Its position prop sets the default; a toast can pick its own.
export default function ToastExample(): ReactElement {
  return (
    <div className="demo-stack">
      <div className="demo-row">
        <Button onClick={() => toast("Saved.")}>Show toast</Button>
        <Button onClick={() => toast("Stays until dismissed.", { duration: 0 })}>Sticky toast</Button>
      </div>
      <div className="demo-grid demo-grid-small">
        {positions.map((position) => (
          <Button key={position} size="sm" onClick={() => toast(position, { position })}>
            {position}
          </Button>
        ))}
      </div>
    </div>
  )
}
