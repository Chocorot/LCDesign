import type { ReactElement, ReactNode } from "react"
import {
  Badge,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  NavBar,
  NavBrand,
  NavLink,
  PixelIcon,
  lcdThemes,
  useLcdResolution,
} from "@chocorot/lcdesign"
import { docPages, groupOrder } from "../catalog"
import { docsHref, githubHref, homeHref } from "../routes"
import type { Route } from "../routes"
import { lookChoices, modeChoices, pixelSizeChoices } from "../settings"
import type { SiteSettings } from "../settings"
import { SiteLogo } from "./SiteLogo"

function go(href: string): void {
  window.location.hash = href.slice(1)
}

/** Menu item with a ">" cursor on the current choice. */
function ChoiceItem({ isCurrent, onSelect, children }: { isCurrent: boolean; onSelect: () => void; children: ReactNode }): ReactElement {
  return (
    <DropdownMenuItem onSelect={onSelect}>
      <span>
        <span className="site-cursor" aria-hidden="true">
          {isCurrent ? ">" : ""}
        </span>
        {children}
      </span>
    </DropdownMenuItem>
  )
}

function ResolutionBadge(): ReactElement | null {
  const resolution = useLcdResolution()
  if (!resolution) return null
  return (
    <Badge>
      {resolution.cols}x{resolution.rows}
    </Badge>
  )
}

function LookItems({ settings }: { settings: SiteSettings }): ReactElement {
  return (
    <>
      {lookChoices.map((choice) => (
        <ChoiceItem key={choice.id} isCurrent={choice.id === settings.look} onSelect={() => settings.setLook(choice.id)}>
          {choice.label}
        </ChoiceItem>
      ))}
    </>
  )
}

function DisplayMenu({ settings }: { settings: SiteSettings }): ReactElement {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="lcd-menubar__trigger">
        Display <PixelIcon name="caret-down" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Look</DropdownMenuLabel>
        <LookItems settings={settings} />
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Theme</DropdownMenuLabel>
        {lcdThemes.map((theme) => (
          <ChoiceItem key={theme.id} isCurrent={theme.id === settings.theme} onSelect={() => settings.setTheme(theme.id)}>
            {theme.label}
          </ChoiceItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Mode</DropdownMenuLabel>
        {modeChoices.map((mode) => (
          <ChoiceItem key={mode} isCurrent={mode === settings.mode} onSelect={() => settings.setMode(mode)}>
            {mode}
          </ChoiceItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Pixel size</DropdownMenuLabel>
        {pixelSizeChoices.map((size) => (
          <ChoiceItem key={size} isCurrent={size === settings.pixelSize} onSelect={() => settings.setPixelSize(size)}>
            {size === "auto" ? "auto" : `${size}px`}
          </ChoiceItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Phones: the links and every docs page in one menu. */
function PhoneMenu({ route, settings }: SiteNavProps): ReactElement {
  const currentId = route.page === "docs" ? route.id : undefined
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="lcd-menubar__trigger site-phone-only">
        Menu <PixelIcon name="menu" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="site-phone-menu">
        <ChoiceItem isCurrent={route.page === "home"} onSelect={() => go(homeHref)}>
          Home
        </ChoiceItem>
        <DropdownMenuItem onSelect={() => window.open(githubHref, "_blank", "noopener")}>
          <span>
            <span className="site-cursor" aria-hidden="true" />
            GitHub
          </span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Look</DropdownMenuLabel>
        <LookItems settings={settings} />
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Theme</DropdownMenuLabel>
        {lcdThemes.map((theme) => (
          <ChoiceItem key={theme.id} isCurrent={theme.id === settings.theme} onSelect={() => settings.setTheme(theme.id)}>
            {theme.label}
          </ChoiceItem>
        ))}
        {groupOrder.map((group) => (
          <div key={group}>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>{group}</DropdownMenuLabel>
            {docPages
              .filter((page) => page.group === group)
              .map((page) => (
                <ChoiceItem key={page.id} isCurrent={page.id === currentId} onSelect={() => go(docsHref(page.id))}>
                  {page.title}
                </ChoiceItem>
              ))}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export interface SiteNavProps {
  route: Route
  settings: SiteSettings
}

/**
 * One nav bar for every page: brand | Home Docs GitHub | Display, swap,
 * resolution. Phones keep brand and swap; links move into Menu.
 */
export function SiteNav({ route, settings }: SiteNavProps): ReactElement {
  return (
    <NavBar
      className="site-nav"
      brand={
        <NavBrand href={homeHref}>
          <SiteLogo />
          LCDesign
        </NavBrand>
      }
      end={
        <>
          <span className="site-desktop-only">
            <DisplayMenu settings={settings} />
          </span>
          <button type="button" className="lcd-menubar__trigger" onClick={() => settings.setMode(settings.isDark ? "light" : "dark")}>
            <PixelIcon name={settings.isDark ? "sun" : "moon"} /> {settings.isDark ? "Light" : "Dark"}
          </button>
          <span className="site-desktop-only site-resolution">
            <ResolutionBadge />
          </span>
          <PhoneMenu route={route} settings={settings} />
        </>
      }
    >
      <NavLink href={homeHref} isCurrent={route.page === "home"}>
        Home
      </NavLink>
      <NavLink href={docsHref(docPages[0].id)} isCurrent={route.page === "docs"}>
        Docs
      </NavLink>
      <NavLink href={githubHref} target="_blank" rel="noopener">
        GitHub
      </NavLink>
    </NavBar>
  )
}
