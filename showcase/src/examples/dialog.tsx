import type { ReactElement } from "react"
import { Button, Dialog, DialogActions, DialogClose, DialogContent, DialogTrigger, toast } from "@chocorot/lcdesign"

export default function DialogExample(): ReactElement {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button isDefault>Open modal</Button>
      </DialogTrigger>
      <DialogContent title="Confirm" description="Stop server mc-01? Players will be kicked.">
        <DialogActions>
          <DialogClose asChild>
            <Button>Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button isDefault onClick={() => toast("Stopped mc-01")}>
              Stop
            </Button>
          </DialogClose>
        </DialogActions>
      </DialogContent>
    </Dialog>
  )
}
