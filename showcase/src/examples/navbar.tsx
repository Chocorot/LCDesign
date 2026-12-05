import type { ReactElement } from "react"
import { Button, NavBar, NavBrand, NavLink, PixelIcon } from "@chocorot/lcdesign"

export default function NavBarExample(): ReactElement {
  return (
    <div className="demo-stack">
      <NavBar
        sticky={false}
        brand={<NavBrand href="#/docs/navbar">MC Panel</NavBrand>}
        end={
          <Button size="sm">
            <PixelIcon name="user" /> Sign in
          </Button>
        }
      >
        <NavLink href="#/docs/navbar" isCurrent>
          Servers
        </NavLink>
        <NavLink href="#/docs/navbar">Players</NavLink>
        <NavLink href="#/docs/navbar">Backups</NavLink>
      </NavBar>
      <figure className="demo-figure">
        <NavBar sticky={false} collapse="never" variant="inverted" size="sm" brand={<NavBrand href="#/docs/navbar">MC Panel</NavBrand>}>
          <NavLink href="#/docs/navbar">Servers</NavLink>
          <NavLink href="#/docs/navbar">Players</NavLink>
        </NavBar>
        <figcaption>collapse="never" variant="inverted" size="sm"</figcaption>
      </figure>
    </div>
  )
}
