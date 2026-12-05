import { useState } from "react"
import type { ReactElement } from "react"
import { Breadcrumb, List, ListItem, Pagination } from "@chocorot/lcdesign"

const menuItems = ["Display", "Sound", "Controls", "About"]

export default function NavigationExample(): ReactElement {
  const [page, setPage] = useState<number>(2)
  const [current, setCurrent] = useState<string>("Display")
  return (
    <div className="demo-stack">
      <Breadcrumb items={[{ label: "Home", href: "#/docs/navigation" }, { label: "Servers", href: "#/docs/navigation" }, { label: "mc-01" }]} />
      <Pagination page={page} pageCount={9} onPageChange={setPage} />
      <List aria-label="Settings">
        {menuItems.map((item) => (
          <ListItem key={item} isCurrent={item === current} onClick={() => setCurrent(item)}>
            {item}
          </ListItem>
        ))}
      </List>
    </div>
  )
}
