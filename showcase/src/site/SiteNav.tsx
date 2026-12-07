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
  useLCDResolution,
} from "@chocorot/lcdesign"
import { docPages } from "../catalog"
import { docsHref, githubHref, homeHref, npmHref } from "../routes"
import type { Route } from "../routes"
import { lookChoices, modeChoices, pixelSizeChoices } from "../settings"
import type { SiteSettings } from "../settings"
import { SiteLogo } from "./SiteLogo"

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
  const resolution = useLCDResolution()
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

function ThemeItems({ settings }: { settings: SiteSettings }): ReactElement {
  return (
    <>
      {lcdThemes.map((theme) => (
        <ChoiceItem key={theme.id} isCurrent={theme.id === settings.theme} onSelect={() => settings.setTheme(theme.id)}>
          {theme.label}
        </ChoiceItem>
      ))}
    </>
  )
}

function ModeItems({ settings }: { settings: SiteSettings }): ReactElement {
  return (
    <>
      {modeChoices.map((mode) => (
        <ChoiceItem key={mode} isCurrent={mode === settings.mode} onSelect={() => settings.setMode(mode)}>
          {mode}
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
        <ThemeItems settings={settings} />
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Mode</DropdownMenuLabel>
        <ModeItems settings={settings} />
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

export interface SiteNavProps {
  route: Route
  settings: SiteSettings
}

/**
 * One nav bar for every page: brand | Home Docs GitHub npm | Display,
 * resolution. Narrow: NavBar folds the links into its own Menu button.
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
          <DisplayMenu settings={settings} />
          <span className="site-desktop-only site-resolution">
            <ResolutionBadge />
          </span>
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
        GitHub <PixelIcon name="external" label="(opens in a new tab)" />
      </NavLink>
      <NavLink href={npmHref} target="_blank" rel="noopener">
        npm <PixelIcon name="external" label="(opens in a new tab)" />
      </NavLink>
    </NavBar>
  )
}
