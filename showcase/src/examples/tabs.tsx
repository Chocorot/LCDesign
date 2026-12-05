import type { ReactElement } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@chocorot/lcdesign"

export default function TabsExample(): ReactElement {
  return (
    <Tabs defaultValue="status">
      <TabsList aria-label="Server">
        <TabsTrigger value="status">Status</TabsTrigger>
        <TabsTrigger value="backup">Backup</TabsTrigger>
        <TabsTrigger value="log">Log</TabsTrigger>
        <TabsTrigger value="admin" disabled>
          Admin
        </TabsTrigger>
      </TabsList>
      <TabsContent value="status">12/20 players online. TPS 19.9.</TabsContent>
      <TabsContent value="backup">Last backup 04:00. Next 10:00.</TabsContent>
      <TabsContent value="log">[INFO] Steve joined the game</TabsContent>
    </Tabs>
  )
}
