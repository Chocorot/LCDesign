import type { ReactElement } from "react"
import { Alert, Progress, Skeleton, Spinner } from "@chocorot/lcdesign"

export default function FeedbackExample(): ReactElement {
  return (
    <div className="demo-stack">
      <Alert title="Heads up">Backup runs at 04:00.</Alert>
      <Alert variant="warning" title="Disk 91% full">Clean old worlds on mc-01.</Alert>
      <Alert variant="error" title="Crashed">mc-02 stopped with exit code 1.</Alert>
      <Progress label="Upload" value={60} />
      <Progress label="Chunks" value={3} max={5} segments={5} />
      <div className="demo-row">
        <Spinner label="Loading chunks" /> Loading chunks
      </div>
      <div className="demo-stack-tight">
        <Skeleton style={{ width: "70%" }} />
        <Skeleton style={{ width: "90%" }} />
        <Skeleton style={{ width: "50%" }} />
      </div>
    </div>
  )
}
